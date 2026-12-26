/* ==========================================================================
   PTIT OJ Archive — Adaptive Sprint Countdown & Rollover Planner
   - Zero mutation of existing user_progress / localStorage progress keys
   - Separate storage keys: ptit_oj_sprint_config_v1, ptit_oj_sprint_done_dates_v1
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_SPRINT_CFG_KEY = "ptit_oj_sprint_config_v1";
  const STORAGE_DONE_DATES_KEY = "ptit_oj_sprint_done_dates_v1";

  const LEVEL_ORDER = ["Beginner", "Easy", "Medium", "Hard"];
  const LEVEL_RANK = { Beginner: 1, Easy: 2, Medium: 3, Hard: 4 };
  const EFFORT_WEIGHTS = { Beginner: 1.0, Easy: 1.5, Medium: 2.5, Hard: 4.0 };
  const MINUTES_BY_LEVEL = { Beginner: 5, Easy: 10, Medium: 20, Hard: 35 };

  const WEIGHT_OPTIONS = [
    { value: 0, label: "Nghỉ", cls: "w-0", title: "Nghỉ (0x) — dồn toàn bộ sang ngày khác" },
    { value: 0.5, label: "Bận", cls: "w-05", title: "Bận (0.5x) — làm ít, dồn phần dư sang ngày khác" },
    { value: 1, label: "Chuẩn", cls: "w-1", title: "Chuẩn (1x) — nhịp độ tiêu chuẩn" },
    { value: 1.5, label: "Căng", cls: "w-15", title: "Cày căng (1.5x) — gánh thêm tiến độ" },
    { value: 2, label: "Max", cls: "w-2", title: "Cực căng (2x) — all-in gánh bù tối đa" },
  ];

  const DAY_NAMES_VI = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
  const MAX_RENDERED_DAYS = 14;

  const $ = (id) => document.getElementById(id);

  // -------------------------------------------------------------------------
  // Date Helpers (Local timezone safe + SQLite UTC parsing)
  // -------------------------------------------------------------------------
  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function toLocalDateKey(date) {
    return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
  }

  function fromDateKey(key) {
    const [y, m, d] = String(key).split("-").map(Number);
    return new Date(y, (m || 1) - 1, d || 1, 0, 0, 0, 0);
  }

  function defaultDeadlineInputValue(now = new Date()) {
    const year = now.getFullYear();
    return `${year}-12-30T12:00`;
  }

  function parseDeadlineLocal(str) {
    if (!str || typeof str !== "string") return new Date(new Date().getFullYear(), 11, 30, 12, 0, 0, 0);
    const m = str.trim().match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
    if (!m) return new Date(new Date().getFullYear(), 11, 30, 12, 0, 0, 0);
    return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4]), Number(m[5]), 0, 0);
  }

  function formatDeadlineLabel(date) {
    return `${pad2(date.getHours())}:${pad2(date.getMinutes())} ngày ${pad2(date.getDate())}/${pad2(date.getMonth() + 1)}`;
  }

  function parseProgressTimestamp(ts) {
    if (!ts) return null;
    const s = String(ts).trim();
    if (!s) return null;
    // SQLite CURRENT_TIMESTAMP format: "YYYY-MM-DD HH:MM:SS" (UTC)
    if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(s)) {
      const d = new Date(s.replace(" ", "T") + "Z");
      return Number.isNaN(d.getTime()) ? null : d;
    }
    const d = new Date(s);
    return Number.isNaN(d.getTime()) ? null : d;
  }

  function formatDurationHours(minutes) {
    const h = minutes / 60;
    if (h < 1) return `${Math.max(5, Math.round(minutes))}p`;
    return `${h.toFixed(1)}g`;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // -------------------------------------------------------------------------
  // Persistent Sprint Config (Completely isolated from user_progress)
  // -------------------------------------------------------------------------
  function loadConfig() {
    const now = new Date();
    const defaults = {
      deadline: defaultDeadlineInputValue(now),
      startedAt: now.toISOString(),
      scope: "all", // "all" | "open" | "hidden"
      excludeDuplicates: false,
      weightMode: "effort", // "effort" | "count"
      dayWeights: {}, // { "YYYY-MM-DD": 0 | 0.5 | 1 | 1.5 | 2 }
      collapsed: false,
    };
    try {
      const raw = localStorage.getItem(STORAGE_SPRINT_CFG_KEY);
      if (!raw) {
        localStorage.setItem(STORAGE_SPRINT_CFG_KEY, JSON.stringify(defaults));
        return defaults;
      }
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return defaults;
      return {
        deadline: typeof parsed.deadline === "string" && parsed.deadline ? parsed.deadline : defaults.deadline,
        startedAt: typeof parsed.startedAt === "string" && parsed.startedAt ? parsed.startedAt : defaults.startedAt,
        scope: ["all", "open", "hidden"].includes(parsed.scope) ? parsed.scope : defaults.scope,
        excludeDuplicates: Boolean(parsed.excludeDuplicates),
        weightMode: parsed.weightMode === "count" ? "count" : "effort",
        dayWeights: parsed.dayWeights && typeof parsed.dayWeights === "object" ? { ...parsed.dayWeights } : {},
        collapsed: Boolean(parsed.collapsed),
      };
    } catch (_) {
      return defaults;
    }
  }

  function saveConfig(cfg) {
    try {
      localStorage.setItem(STORAGE_SPRINT_CFG_KEY, JSON.stringify(cfg));
    } catch (_) {}
  }

  function loadDoneDatesMap() {
    try {
      const raw = localStorage.getItem(STORAGE_DONE_DATES_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function saveDoneDatesMap(map) {
    try {
      localStorage.setItem(STORAGE_DONE_DATES_KEY, JSON.stringify(map));
    } catch (_) {}
  }

  // -------------------------------------------------------------------------
  // Core Effort & Adaptive Rollover Allocation Engine
  // -------------------------------------------------------------------------
  function itemEffort(item, weightMode) {
    if (weightMode === "count") return 1.0;
    return EFFORT_WEIGHTS[item.level] || 2.0;
  }

  function itemMinutes(item) {
    return MINUTES_BY_LEVEL[item.level] || 15;
  }

  function sortGrindOrder(items) {
    return [...items].sort((a, b) => {
      const ra = a.level_rank ?? LEVEL_RANK[a.level] ?? 99;
      const rb = b.level_rank ?? LEVEL_RANK[b.level] ?? 99;
      if (ra !== rb) return ra - rb;
      // Open OJ problems first within same difficulty
      const oa = a.oj_visible === false ? 1 : 0;
      const ob = b.oj_visible === false ? 1 : 0;
      if (oa !== ob) return oa - ob;
      // Original problems before duplicates
      const da = a.is_duplicate_of ? 1 : 0;
      const db = b.is_duplicate_of ? 1 : 0;
      if (da !== db) return da - db;
      const ta = String(a.main_topic || "zzz");
      const tb = String(b.main_topic || "zzz");
      const tc = ta.localeCompare(tb);
      if (tc !== 0) return tc;
      return String(a.display_id || "").localeCompare(String(b.display_id || ""));
    });
  }

  function buildDaySlots(now, deadline, dayWeightOverrides) {
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
    const deadlineDayStart = new Date(deadline.getFullYear(), deadline.getMonth(), deadline.getDate(), 0, 0, 0, 0);
    const todayKey = toLocalDateKey(todayStart);
    const deadlineKey = toLocalDateKey(deadlineDayStart);

    const slots = [];
    if (deadline.getTime() <= now.getTime()) {
      return slots;
    }

    const cursor = new Date(todayStart.getTime());
    let guard = 0;
    while (cursor.getTime() <= deadlineDayStart.getTime() && guard < 366) {
      guard += 1;
      const key = toLocalDateKey(cursor);
      const isToday = key === todayKey;
      const isFinal = key === deadlineKey;

      let availableHours = 24;
      if (isToday && isFinal) {
        availableHours = Math.max(0.5, (deadline.getTime() - now.getTime()) / 3600000);
      } else if (isToday) {
        const endOfDay = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() + 1, 0, 0, 0, 0);
        availableHours = Math.max(0.5, (endOfDay.getTime() - now.getTime()) / 3600000);
      } else if (isFinal) {
        availableHours = Math.max(0.5, deadline.getHours() + deadline.getMinutes() / 60);
      }

      // Smart default intensity based on available window
      let defaultWeight = 1.5;
      if (isToday && isFinal) {
        defaultWeight = 1.0;
      } else if (isFinal) {
        defaultWeight = availableHours <= 13 ? 0.5 : 1.0;
      } else if (isToday) {
        defaultWeight = availableHours < 7 ? 0.5 : availableHours < 16 ? 1.0 : 1.5;
      }

      const hasOverride = Object.prototype.hasOwnProperty.call(dayWeightOverrides, key);
      const rawOverride = hasOverride ? Number(dayWeightOverrides[key]) : defaultWeight;
      const weight = Number.isFinite(rawOverride) && rawOverride >= 0 ? rawOverride : defaultWeight;

      slots.push({
        key,
        date: new Date(cursor.getTime()),
        dayOfWeek: DAY_NAMES_VI[cursor.getDay()],
        shortDate: `${pad2(cursor.getDate())}/${pad2(cursor.getMonth() + 1)}`,
        isToday,
        isFinal,
        deadlineClock: isFinal ? `${pad2(deadline.getHours())}:${pad2(deadline.getMinutes())}` : null,
        availableHours,
        defaultWeight,
        weight,
        isCustom: hasOverride && Math.abs(weight - defaultWeight) > 1e-6,
      });

      cursor.setDate(cursor.getDate() + 1);
    }

    return slots;
  }

  function countLevels(list) {
    const counts = { Beginner: 0, Easy: 0, Medium: 0, Hard: 0 };
    for (const item of list) {
      if (counts[item.level] !== undefined) counts[item.level] += 1;
    }
    return counts;
  }

  function pickByEffort(queue, startIdx, targetEffort, takeAllRemaining, weightMode) {
    const picked = [];
    if (startIdx >= queue.length) return { picked, nextIdx: startIdx };
    if (takeAllRemaining) {
      return { picked: queue.slice(startIdx), nextIdx: queue.length };
    }
    if (targetEffort <= 0) return { picked, nextIdx: startIdx };

    let acc = 0;
    let idx = startIdx;
    while (idx < queue.length) {
      const w = itemEffort(queue[idx], weightMode);
      if (acc + w <= targetEffort || picked.length === 0) {
        picked.push(queue[idx]);
        acc += w;
        idx += 1;
        if (acc >= targetEffort) break;
      } else {
        // Take one more if it gets strictly closer to targetEffort
        const diffWithout = Math.abs(targetEffort - acc);
        const diffWith = Math.abs(targetEffort - (acc + w));
        if (diffWith < diffWithout) {
          picked.push(queue[idx]);
          acc += w;
          idx += 1;
        }
        break;
      }
    }
    return { picked, nextIdx: idx };
  }

  function allocatePlan(doneTodayList, unsolvedSorted, slots, weightMode, useDefaultWeights = false) {
    const getW = (s) => (useDefaultWeights ? s.defaultWeight : s.weight);
    const totalWeight = slots.reduce((acc, s) => acc + getW(s), 0);

    if (!slots.length || totalWeight <= 0) {
      return {
        zeroWeight: slots.length > 0 && totalWeight <= 0,
        dayPlans: slots.map((s) => ({
          ...s,
          effectiveWeight: getW(s),
          doneCount: s.isToday ? doneTodayList.length : 0,
          remainingItems: [],
          targetCount: s.isToday ? doneTodayList.length : 0,
          estMinutes: 0,
          levelMix: countLevels(s.isToday ? doneTodayList : []),
        })),
      };
    }

    const doneTodayEffort = doneTodayList.reduce((acc, p) => acc + itemEffort(p, weightMode), 0);
    const unsolvedEffort = unsolvedSorted.reduce((acc, p) => acc + itemEffort(p, weightMode), 0);
    const poolEffort = doneTodayEffort + unsolvedEffort;

    const todaySlot = slots[0]?.isToday ? slots[0] : null;
    const todayW = todaySlot ? getW(todaySlot) : 0;
    const futureSlots = todaySlot ? slots.slice(1) : slots;
    const futureActiveSlots = futureSlots.filter((s) => getW(s) > 0);
    const futureTotalWeight = futureActiveSlots.reduce((acc, s) => acc + getW(s), 0);

    const dayPlans = [];
    let cursorIdx = 0;

    if (todaySlot) {
      const todayEffortQuota = (todayW / totalWeight) * poolEffort;

      // Estimate stable quota count for today based on starting pool (doneToday + unsolved)
      let todayTargetCount = 0;
      let todayRemainingItems = [];

      if (todayW <= 0) {
        todayTargetCount = 0;
        todayRemainingItems = [];
      } else if (futureTotalWeight <= 0) {
        // Today is the ONLY active day — must finish all remaining
        todayRemainingItems = unsolvedSorted.slice(cursorIdx);
        cursorIdx = unsolvedSorted.length;
        todayTargetCount = doneTodayList.length + todayRemainingItems.length;
      } else if (doneTodayEffort >= todayEffortQuota) {
        // User already hit or beat today's effort quota!
        // Compute what today's quota count was from [doneTodayList + unsolvedSorted]
        const combined = [...doneTodayList, ...unsolvedSorted];
        const refPick = pickByEffort(combined, 0, todayEffortQuota, false, weightMode);
        todayTargetCount = Math.max(1, refPick.picked.length);
        todayRemainingItems = [];
      } else {
        const needEffort = Math.max(0, todayEffortQuota - doneTodayEffort);
        const res = pickByEffort(unsolvedSorted, cursorIdx, needEffort, false, weightMode);
        todayRemainingItems = res.picked;
        cursorIdx = res.nextIdx;
        todayTargetCount = doneTodayList.length + todayRemainingItems.length;
      }

      const todayCombined = [...doneTodayList, ...todayRemainingItems];
      dayPlans.push({
        ...todaySlot,
        effectiveWeight: todayW,
        doneCount: doneTodayList.length,
        remainingItems: todayRemainingItems,
        targetCount: todayTargetCount,
        estMinutes: todayRemainingItems.reduce((acc, p) => acc + itemMinutes(p), 0),
        totalEstMinutes: todayCombined.reduce((acc, p) => acc + itemMinutes(p), 0),
        levelMix: countLevels(todayRemainingItems.length ? todayRemainingItems : doneTodayList),
      });
    }

    // Allocate remaining unsolved problems across future days proportionally to weight
    let remainingWeightLeft = futureTotalWeight;
    const lastActiveFutureKey = futureActiveSlots.length
      ? futureActiveSlots[futureActiveSlots.length - 1].key
      : null;

    for (const slot of futureSlots) {
      const w = getW(slot);
      let picked = [];
      if (w > 0 && cursorIdx < unsolvedSorted.length) {
        const remEffortLeft = unsolvedSorted
          .slice(cursorIdx)
          .reduce((acc, p) => acc + itemEffort(p, weightMode), 0);
        const isLastActive = slot.key === lastActiveFutureKey;
        const shareEffort = remainingWeightLeft > 0 ? (w / remainingWeightLeft) * remEffortLeft : remEffortLeft;
        const res = pickByEffort(unsolvedSorted, cursorIdx, shareEffort, isLastActive, weightMode);
        picked = res.picked;
        cursorIdx = res.nextIdx;
        remainingWeightLeft -= w;
      }

      const estMins = picked.reduce((acc, p) => acc + itemMinutes(p), 0);
      dayPlans.push({
        ...slot,
        effectiveWeight: w,
        doneCount: 0,
        remainingItems: picked,
        targetCount: picked.length,
        estMinutes: estMins,
        totalEstMinutes: estMins,
        levelMix: countLevels(picked),
      });
    }

    return { zeroWeight: false, dayPlans };
  }

  // -------------------------------------------------------------------------
  // Sprint Controller & UI Renderer
  // -------------------------------------------------------------------------
  const sprintState = {
    config: loadConfig(),
    doneDates: loadDoneDatesMap(),
    allItems: [],
    callbacks: {},
    timerId: null,
    lastPlan: null,
    initialized: false,
  };

  function getDoneDateKey(item) {
    if (!item || item.status !== "done") return null;
    const recorded = sprintState.doneDates[item.display_id];
    const dt = parseProgressTimestamp(recorded) || parseProgressTimestamp(item.updated_at);
    return dt ? toLocalDateKey(dt) : null;
  }

  function getScopedItems(allItems, scope, excludeDuplicates) {
    let list = allItems;
    if (scope === "open") list = list.filter((p) => p.oj_visible !== false);
    else if (scope === "hidden") list = list.filter((p) => p.oj_visible === false);
    if (excludeDuplicates) list = list.filter((p) => !p.is_duplicate_of);
    return list;
  }

  function computeFullPlan(now = new Date()) {
    const cfg = sprintState.config;
    const deadline = parseDeadlineLocal(cfg.deadline);
    const msLeft = deadline.getTime() - now.getTime();
    const isOverdue = msLeft <= 0;
    const hoursLeft = Math.max(0, msLeft / 3600000);

    const allCount = sprintState.allItems.length;
    const openCount = sprintState.allItems.filter((p) => p.oj_visible !== false).length;
    const hiddenCount = allCount - openCount;

    const scoped = getScopedItems(sprintState.allItems, cfg.scope, cfg.excludeDuplicates);
    const total = scoped.length;
    const doneList = scoped.filter((p) => p.status === "done");
    const reviewList = scoped.filter((p) => p.status === "review");
    const unsolvedSorted = sortGrindOrder(scoped.filter((p) => p.status !== "done"));
    const doneCount = doneList.length;
    const remainingCount = unsolvedSorted.length;

    const todayKey = toLocalDateKey(now);
    const doneTodayList = doneList.filter((p) => getDoneDateKey(p) === todayKey);

    const slots = buildDaySlots(now, deadline, cfg.dayWeights || {});
    const activeAlloc = allocatePlan(doneTodayList, unsolvedSorted, slots, cfg.weightMode, false);
    const baselineAlloc = allocatePlan(doneTodayList, unsolvedSorted, slots, cfg.weightMode, true);

    const baselineByKey = new Map(baselineAlloc.dayPlans.map((d) => [d.key, d]));
    const dayPlans = activeAlloc.dayPlans.map((d) => {
      const base = baselineByKey.get(d.key);
      const deltaVsBaseline = base ? d.targetCount - base.targetCount : 0;
      return {
        ...d,
        baselineTarget: base ? base.targetCount : d.targetCount,
        deltaVsBaseline,
      };
    });

    // Level breakdown for scoped items
    const levelStats = LEVEL_ORDER.map((lvl) => {
      const ofLvl = scoped.filter((p) => p.level === lvl);
      const doneLvl = ofLvl.filter((p) => p.status === "done").length;
      return {
        level: lvl,
        total: ofLvl.length,
        done: doneLvl,
        remaining: ofLvl.length - doneLvl,
      };
    });

    // Pace marker (% of elapsed sprint time from startedAt to deadline)
    const startDt = parseProgressTimestamp(cfg.startedAt) || now;
    const totalSpanMs = Math.max(60000, deadline.getTime() - startDt.getTime());
    const elapsedMs = Math.max(0, Math.min(totalSpanMs, now.getTime() - startDt.getTime()));
    const expectedPct = total > 0 ? Math.min(100, Math.round((elapsedMs / totalSpanMs) * 100)) : 0;
    const actualPct = total > 0 ? Math.round((doneCount / total) * 100) : 0;

    const totalRemMinutes = unsolvedSorted.reduce((acc, p) => acc + itemMinutes(p), 0);
    const activeDaysCount = dayPlans.filter((d) => d.effectiveWeight > 0).length;
    const todayPlan = dayPlans[0]?.isToday ? dayPlans[0] : null;
    const nextProblem = unsolvedSorted[0] || null;

    // Count how many duplicates exist in current scope (for helpful advisory)
    const scopeWithDups = getScopedItems(sprintState.allItems, cfg.scope, false);
    const dupInScope = scopeWithDups.filter((p) => p.is_duplicate_of && p.status !== "done").length;

    return {
      now,
      deadline,
      msLeft,
      hoursLeft,
      isOverdue,
      counts: { all: allCount, open: openCount, hidden: hiddenCount },
      total,
      doneCount,
      remainingCount,
      reviewCount: reviewList.length,
      doneTodayCount: doneTodayList.length,
      actualPct,
      expectedPct,
      totalRemMinutes,
      activeDaysCount,
      zeroWeight: activeAlloc.zeroWeight,
      dayPlans,
      todayPlan,
      levelStats,
      nextProblem,
      dupInScope,
    };
  }

  function formatCountdownParts(msLeft) {
    if (msLeft <= 0) {
      return {
        longText: "Đã hết thời gian",
        shortText: "Hết giờ",
      };
    }
    const totalSec = Math.floor(msLeft / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;

    const longText =
      days > 0
        ? `Còn ${days} ngày · ${pad2(hours)} giờ · ${pad2(mins)} phút`
        : `Còn ${pad2(hours)} giờ · ${pad2(mins)} phút · ${pad2(secs)} giây`;
    const shortText =
      days > 0 ? `${days}n ${pad2(hours)}g ${pad2(mins)}p` : `${pad2(hours)}g ${pad2(mins)}p`;
    return { longText, shortText };
  }

  function renderCountdownOnly() {
    const plan = sprintState.lastPlan;
    if (!plan) return;
    const msLeft = plan.deadline.getTime() - Date.now();
    const { longText, shortText } = formatCountdownParts(msLeft);

    const clockEl = $("sprint-countdown-clock");
    const pillCd = $("sprint-pill-countdown");
    if (clockEl) {
      clockEl.textContent = plan.remainingCount === 0 && plan.total > 0 ? "Đã hoàn thành mục tiêu!" : longText;
    }
    if (pillCd) {
      pillCd.textContent = plan.remainingCount === 0 && plan.total > 0 ? "100% Xong!" : shortText;
    }
    // If calendar date rolled over past midnight, recompute full plan!
    if (toLocalDateKey(new Date()) !== toLocalDateKey(plan.now)) {
      renderAll();
    }
  }

  function renderAll() {
    const panel = $("sprint-panel");
    if (!panel) return;

    const cfg = sprintState.config;
    const plan = computeFullPlan(new Date());
    sprintState.lastPlan = plan;

    // 1. Status Tone
    let tone = "normal";
    let statusLabel = "Đang chạy nước rút";
    if (plan.total > 0 && plan.remainingCount === 0) {
      tone = "done";
      statusLabel = "Hoàn thành 100%!";
    } else if (plan.isOverdue) {
      tone = "urgent";
      statusLabel = "Đã quá mốc đích";
    } else if (plan.zeroWeight) {
      tone = "urgent";
      statusLabel = "Chưa có ngày bật sức cày";
    } else if (plan.todayPlan && plan.doneTodayCount >= plan.todayPlan.targetCount && plan.todayPlan.targetCount > 0) {
      tone = "ahead";
      const extra = plan.doneTodayCount - plan.todayPlan.targetCount;
      statusLabel = extra > 0 ? `Vượt KPI hôm nay +${extra}` : "Đạt KPI hôm nay";
    } else if (plan.hoursLeft <= 12) {
      tone = "urgent";
      statusLabel = "Chặng nước rút cuối";
    } else if (plan.actualPct + 5 < plan.expectedPct) {
      tone = "warn";
      statusLabel = "Cần tăng tốc";
    } else if (plan.actualPct > plan.expectedPct + 3 && plan.doneCount > 0) {
      tone = "ahead";
      statusLabel = "Vượt tiến độ";
    }

    panel.className = `sprint-panel st-${tone}`;
    const topbarPill = $("sprint-topbar-pill");
    if (topbarPill) topbarPill.className = `sprint-topbar-pill st-${tone}`;

    const badgeEl = $("sprint-status-badge");
    if (badgeEl) {
      badgeEl.className = `sprint-status-badge st-${tone}`;
      badgeEl.textContent = statusLabel;
    }

    // 2. Title & Countdown
    const titleEl = $("sprint-title");
    if (titleEl) {
      titleEl.textContent = `Tiến trình nước rút → ${formatDeadlineLabel(plan.deadline)}`;
    }
    const { longText, shortText } = formatCountdownParts(plan.msLeft);
    const clockEl = $("sprint-countdown-clock");
    if (clockEl) {
      clockEl.textContent = plan.remainingCount === 0 && plan.total > 0 ? "Hoàn thành toàn bộ bài!" : longText;
    }
    const metaEl = $("sprint-countdown-meta");
    if (metaEl) {
      const totalH = Math.round(plan.hoursLeft * 10) / 10;
      metaEl.textContent = plan.isOverdue
        ? `Còn ${plan.remainingCount} bài chưa AC`
        : `(~${totalH} giờ đồng hồ · ${plan.activeDaysCount} ngày có lịch cày)`;
    }

    const pillCd = $("sprint-pill-countdown");
    const pillToday = $("sprint-pill-today");
    if (pillCd) pillCd.textContent = plan.remainingCount === 0 && plan.total > 0 ? "100% Xong!" : shortText;
    if (pillToday) {
      if (plan.todayPlan) {
        pillToday.textContent =
          plan.todayPlan.effectiveWeight === 0
            ? `Hôm nay nghỉ (${plan.doneTodayCount} AC)`
            : `Hôm nay ${plan.doneTodayCount}/${plan.todayPlan.targetCount}`;
      } else {
        pillToday.textContent = `Còn ${plan.remainingCount} bài`;
      }
    }

    // 3. Collapsed state & Next Problem button
    const bodyEl = $("sprint-body");
    const toggleBtn = $("btn-sprint-toggle");
    const toggleLabel = $("sprint-toggle-label");
    if (bodyEl) bodyEl.classList.toggle("hidden", Boolean(cfg.collapsed));
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", cfg.collapsed ? "false" : "true");
    if (toggleLabel) toggleLabel.textContent = cfg.collapsed ? "Mở phân bổ ngày" : "Thu gọn";

    const nextBtn = $("btn-sprint-next");
    if (nextBtn) {
      nextBtn.disabled = !plan.nextProblem;
      nextBtn.innerHTML = plan.nextProblem
        ? `<span>Làm ngay ${escapeHtml(plan.nextProblem.display_id)} →</span>`
        : `<span>Đã xong tất cả!</span>`;
    }

    // 4. Overall Progress Bar
    const overallText = $("sprint-overall-text");
    if (overallText) {
      overallText.innerHTML = `<strong>${plan.doneCount} / ${plan.total}</strong> bài đã AC (${plan.actualPct}%) · Còn <strong>${plan.remainingCount}</strong> bài`;
    }
    const todayInline = $("sprint-today-inline");
    if (todayInline) {
      if (plan.todayPlan) {
        todayInline.innerHTML =
          plan.todayPlan.effectiveWeight === 0
            ? `Hôm nay: <strong>Nghỉ (0×)</strong> · Đã cộng dồn sang ngày khác`
            : `Hôm nay: <strong>${plan.doneTodayCount} / ${plan.todayPlan.targetCount}</strong> bài`;
      } else {
        todayInline.innerHTML = `Hôm nay: <strong>${plan.doneTodayCount}</strong> AC`;
      }
    }
    const overallFill = $("sprint-overall-fill");
    const paceMarker = $("sprint-pace-marker");
    if (overallFill) overallFill.style.width = `${plan.actualPct}%`;
    if (paceMarker) {
      paceMarker.style.left = `${plan.expectedPct}%`;
      paceMarker.title = `Thời gian đã trôi qua: ${plan.expectedPct}%`;
    }

    // 5. Controls Sync
    const cntAll = $("sprint-cnt-all");
    const cntOpen = $("sprint-cnt-open");
    const cntHidden = $("sprint-cnt-hidden");
    if (cntAll) cntAll.textContent = String(plan.counts.all);
    if (cntOpen) cntOpen.textContent = String(plan.counts.open);
    if (cntHidden) cntHidden.textContent = String(plan.counts.hidden);

    const scopeSeg = $("sprint-scope-seg");
    if (scopeSeg) {
      scopeSeg.querySelectorAll(".sprint-seg-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.scope === cfg.scope);
      });
    }
    const exclDups = $("sprint-exclude-dups");
    if (exclDups) exclDups.checked = Boolean(cfg.excludeDuplicates);
    const weightSel = $("sprint-weight-mode");
    if (weightSel) weightSel.value = cfg.weightMode;
    const dtInput = $("sprint-deadline-input");
    if (dtInput && dtInput.value !== cfg.deadline) dtInput.value = cfg.deadline;

    // 6. KPI Cards
    const kpiToday = $("sprint-kpi-today");
    const kpiTodaySub = $("sprint-kpi-today-sub");
    const todayFill = $("sprint-today-fill");
    if (plan.todayPlan) {
      const tTarget = plan.todayPlan.targetCount;
      const tRem = plan.todayPlan.remainingItems.length;
      if (plan.todayPlan.effectiveWeight === 0) {
        if (kpiToday) kpiToday.textContent = `${plan.doneTodayCount} AC (Nghỉ)`;
        if (todayFill) todayFill.style.width = "100%";
        if (kpiTodaySub) kpiTodaySub.textContent = "Hôm nay đang tắt (0×) — toàn bộ bài đã cộng dồn sang ngày khác";
      } else {
        const pct = tTarget > 0 ? Math.min(100, Math.round((plan.doneTodayCount / tTarget) * 100)) : 100;
        if (kpiToday) kpiToday.textContent = `${plan.doneTodayCount} / ${tTarget} bài`;
        if (todayFill) todayFill.style.width = `${pct}%`;
        if (kpiTodaySub) {
          if (tRem === 0 && plan.doneTodayCount >= tTarget) {
            const extra = plan.doneTodayCount - tTarget;
            kpiTodaySub.textContent =
              extra > 0
                ? `Đã vượt KPI +${extra} bài — các ngày sau đã được tự động giảm tải!`
                : "Hoàn thành KPI hôm nay! Làm thêm sẽ giảm tải cho ngày mai.";
          } else {
            kpiTodaySub.textContent = `Còn ${tRem} bài hôm nay (~${formatDurationHours(plan.todayPlan.estMinutes)})`;
          }
        }
      }
    } else {
      if (kpiToday) kpiToday.textContent = `${plan.doneTodayCount} AC`;
      if (todayFill) todayFill.style.width = "0%";
      if (kpiTodaySub) kpiTodaySub.textContent = "Đã qua ngày đích";
    }

    const kpiRem = $("sprint-kpi-remaining");
    const kpiEffortSub = $("sprint-kpi-effort-sub");
    if (kpiRem) kpiRem.textContent = `${plan.remainingCount} bài`;
    if (kpiEffortSub) {
      const hTotal = (plan.totalRemMinutes / 60).toFixed(1);
      const hPerActiveDay = plan.activeDaysCount > 0 ? (plan.totalRemMinutes / 60 / plan.activeDaysCount).toFixed(1) : "--";
      kpiEffortSub.textContent =
        plan.remainingCount === 0
          ? "Không còn bài tồn đọng!"
          : `Ước tính ~${hTotal} giờ (~${hPerActiveDay}g/ngày cày)`;
    }

    const kpiPace = $("sprint-kpi-pace");
    const kpiPaceSub = $("sprint-kpi-pace-sub");
    if (plan.remainingCount === 0) {
      if (kpiPace) kpiPace.textContent = "0 bài/ngày";
      if (kpiPaceSub) kpiPaceSub.textContent = "Bạn đã cán đích!";
    } else if (plan.isOverdue || plan.hoursLeft <= 0) {
      if (kpiPace) kpiPace.textContent = "Quá hạn";
      if (kpiPaceSub) kpiPaceSub.textContent = `Còn ${plan.remainingCount} bài cần hoàn tất`;
    } else {
      const perActiveDay = plan.activeDaysCount > 0 ? Math.ceil(plan.remainingCount / plan.activeDaysCount) : plan.remainingCount;
      const perClockHour = (plan.remainingCount / Math.max(1, plan.hoursLeft)).toFixed(1);
      if (kpiPace) kpiPace.textContent = `~${perActiveDay} bài/ngày`;
      if (kpiPaceSub) kpiPaceSub.textContent = `Trung bình ~${perClockHour} bài / giờ đồng hồ`;
    }

    const kpiForecast = $("sprint-kpi-forecast");
    const kpiForecastSub = $("sprint-kpi-forecast-sub");
    const restOrBusyDays = plan.dayPlans.filter((d) => d.effectiveWeight === 0 || (d.effectiveWeight === 0.5 && !d.isFinal));
    const heavyDays = plan.dayPlans.filter((d) => d.effectiveWeight >= 1.5);
    if (plan.remainingCount === 0) {
      if (kpiForecast) kpiForecast.textContent = "Đã cán đích";
      if (kpiForecastSub) kpiForecastSub.textContent = "Toàn bộ bài trong mục tiêu đã AC";
    } else if (plan.zeroWeight) {
      if (kpiForecast) kpiForecast.textContent = "Chưa phân bổ";
      if (kpiForecastSub) kpiForecastSub.textContent = "Bật ít nhất 1 ngày để chia bài";
    } else {
      const lastAssignedDay = [...plan.dayPlans].reverse().find((d) => d.remainingItems.length > 0 || d.targetCount > 0);
      if (kpiForecast) {
        kpiForecast.textContent = lastAssignedDay
          ? `Xong ${lastAssignedDay.dayOfWeek} ${lastAssignedDay.shortDate}`
          : "Sẵn sàng";
      }
      if (kpiForecastSub) {
        if (restOrBusyDays.length > 0) {
          const names = restOrBusyDays.slice(0, 2).map((d) => d.shortDate).join(", ");
          kpiForecastSub.textContent = `Đã cộng dồn từ ngày ${names} sang ${heavyDays.length || plan.activeDaysCount} ngày còn lại`;
        } else {
          kpiForecastSub.textContent = "Bấm Nghỉ/Bận ở ngày bất kỳ để cộng dồn sang ngày khác";
        }
      }
    }

    // 7. Remaining by Level Quick Chips
    const lvlRow = $("sprint-levels-row");
    if (lvlRow) {
      lvlRow.innerHTML = "";
      for (const ls of plan.levelStats) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `sprint-lvl-chip lvl-${ls.level}`;
        btn.title = `Lọc các bài ${ls.level} chưa AC`;
        btn.innerHTML = `
          <span class="lvl-dot"></span>
          <span>${ls.level}</span>
          <span class="mono">${ls.done}/${ls.total}</span>
          <span class="rem">(còn ${ls.remaining})</span>
        `;
        btn.addEventListener("click", () => {
          sprintState.callbacks.applyQuickFilter?.({
            visibility: cfg.scope,
            level: ls.level,
            status: ls.remaining > 0 ? "todo" : "",
            hideDuplicates: cfg.excludeDuplicates,
            sort: "level_asc",
          });
        });
        lvlRow.appendChild(btn);
      }
    }

    // 8. Smart Advisory Banner
    const advEl = $("sprint-advisory");
    if (advEl) {
      let advHtml = "";
      let advClass = "sprint-advisory";
      if (plan.total > 0 && plan.remainingCount === 0) {
        advClass += " is-success";
        advHtml = `<strong>Chúc mừng!</strong> Bạn đã AC toàn bộ <strong>${plan.total}</strong> bài trong mục tiêu trước mốc ${escapeHtml(formatDeadlineLabel(plan.deadline))}.`;
      } else if (plan.zeroWeight) {
        advClass += " is-danger";
        advHtml = `<strong>Chưa có ngày cày nào đang bật:</strong> Tất cả các ngày đều ở chế độ Nghỉ (0×). Hãy chọn ít nhất 1 ngày (Chuẩn / Căng / Max) hoặc bấm <em>Cân bằng tự động</em>.`;
      } else if (plan.isOverdue) {
        advClass += " is-danger";
        advHtml = `<strong>Đã quá mốc ${escapeHtml(formatDeadlineLabel(plan.deadline))}:</strong> Hiện còn <strong>${plan.remainingCount}</strong> bài chưa AC. Bạn vẫn có thể tiếp tục hoàn thành hoặc chỉnh lại mốc Đích ở trên.`;
      } else {
        const avgHoursPerActiveDay = plan.activeDaysCount > 0 ? plan.totalRemMinutes / 60 / plan.activeDaysCount : 0;
        const notes = [];
        if (restOrBusyDays.length > 0) {
          const restNames = restOrBusyDays.map((d) => `${d.dayOfWeek} ${d.shortDate} (${d.effectiveWeight}×)`).join(", ");
          const peakDay = [...plan.dayPlans].sort((a, b) => b.estMinutes - a.estMinutes)[0];
          notes.push(
            `<strong>Cộng dồn đang kích hoạt:</strong> Đã giảm tải cho ${escapeHtml(restNames)} và dồn sang các ngày còn lại${
              peakDay ? ` (ngày cao điểm: <strong>${peakDay.dayOfWeek} ${peakDay.shortDate}</strong> — ${peakDay.targetCount} bài, ~${formatDurationHours(peakDay.totalEstMinutes)})` : ""
            }.`
          );
        }
        if (avgHoursPerActiveDay > 13.5 && cfg.scope === "all") {
          const dupHint =
            !cfg.excludeDuplicates && plan.dupInScope > 0
              ? ` Bật <strong>"Chỉ tính bài độc lập"</strong> sẽ bỏ ngay <strong>${plan.dupInScope}</strong> bài trùng đề!`
              : "";
          notes.push(
            `<strong>Cảnh báo cường độ cực cao (~${avgHoursPerActiveDay.toFixed(1)}g/ngày):</strong>${dupHint} Nên cày theo <strong>chế độ Lộ trình</strong> (gộp cùng Dạng tư duy để copy/tái sử dụng khung thuật toán nhanh gấp 2–3×) hoặc dọn sạch <strong>178 bài Đang mở OJ</strong> trước.`
          );
        }
        if (notes.length) {
          advClass += avgHoursPerActiveDay > 13.5 ? "" : " is-info";
          advHtml = notes.join(" ");
        }
      }

      if (advHtml) {
        advEl.className = advClass;
        advEl.innerHTML = advHtml;
        advEl.classList.remove("hidden");
      } else {
        advEl.classList.add("hidden");
        advEl.innerHTML = "";
      }
    }

    // 9. Daily Distribution Cards Grid
    renderDailyCards(plan);

    // 10. Footer Strategy Strip
    const stratEl = $("sprint-strategy-text");
    if (stratEl) {
      if (plan.remainingCount === 0) {
        stratEl.innerHTML = `Mọi bài tập trong phạm vi đã hoàn tất. Bạn có thể chuyển phạm vi hoặc mở tab <strong>Bài cần ôn lại</strong> để tổng duyệt.`;
      } else if (plan.todayPlan && plan.todayPlan.remainingItems.length > 0) {
        const mix = plan.todayPlan.levelMix;
        const parts = LEVEL_ORDER.filter((l) => mix[l] > 0).map((l) => `<strong>${mix[l]} ${l}</strong>`);
        stratEl.innerHTML = `<strong>Trọng tâm hôm nay:</strong> Hoàn tất ${parts.join(" + ")} (từ dễ đến khó để giữ nhịp AC liên tục).`;
      } else if (plan.nextProblem) {
        stratEl.innerHTML = `<strong>Đề xuất tiếp theo:</strong> Mở ngay <strong>${escapeHtml(plan.nextProblem.display_id)}</strong> (${escapeHtml(plan.nextProblem.level || "Chưa phân loại")}) để vượt tiến độ sớm hơn kế hoạch.`;
      } else {
        stratEl.innerHTML = "";
      }
    }

    const reviewBtn = $("btn-sprint-filter-review");
    const reviewCnt = $("sprint-review-cnt");
    if (reviewCnt) reviewCnt.textContent = String(plan.reviewCount);
    if (reviewBtn) reviewBtn.classList.toggle("hidden", plan.reviewCount <= 0);
  }

  function renderDailyCards(plan) {
    const grid = $("sprint-days-grid");
    if (!grid) return;
    grid.innerHTML = "";

    if (!plan.dayPlans.length) {
      grid.innerHTML = `<div class="sprint-metric-sub">Không có ngày nào trong khoảng thời gian đích hiện tại.</div>`;
      return;
    }

    const visibleDays = plan.dayPlans.slice(0, MAX_RENDERED_DAYS);
    const frag = document.createDocumentFragment();

    for (const d of visibleDays) {
      const card = document.createElement("div");
      const isRest = d.effectiveWeight === 0;
      const isTodayDone = d.isToday && !isRest && d.targetCount > 0 && d.doneCount >= d.targetCount;
      card.className = `sprint-day-card${d.isToday ? " is-today" : ""}${isRest ? " is-rest" : ""}${isTodayDone ? " is-complete" : ""}`;

      const tagHtml = d.isToday
        ? `<span class="sprint-day-tag">Hôm nay</span>`
        : d.isFinal
        ? `<span class="sprint-day-tag is-final">Chốt ${escapeHtml(d.deadlineClock || "12:00")}</span>`
        : isRest
        ? `<span class="sprint-day-tag is-rest">Nghỉ · Dồn</span>`
        : "";

      const subLine = d.isToday && d.isFinal
        ? `Chốt lúc ${d.deadlineClock}`
        : d.isToday
        ? `Còn ~${Math.max(1, Math.round(d.availableHours))}g trong ngày`
        : d.isFinal
        ? `Sáng chốt sổ trước ${d.deadlineClock}`
        : `Cả ngày (24g)`;

      const kpiText = d.isToday
        ? isRest
          ? `${d.doneCount} AC`
          : `${d.doneCount} / ${d.targetCount} bài`
        : `${d.targetCount} bài`;

      const estMins = d.isToday ? d.estMinutes : d.totalEstMinutes;
      const hoursText = isRest
        ? "0g (dồn)"
        : d.isToday && d.remainingItems.length === 0 && d.doneCount > 0
        ? "Đạt KPI!"
        : `~${formatDurationHours(estMins)}`;

      let deltaHtml = "";
      if (d.deltaVsBaseline > 0) {
        deltaHtml = `<div class="sprint-day-delta plus">+${d.deltaVsBaseline} bài cộng dồn thêm</div>`;
      } else if (d.deltaVsBaseline < 0) {
        deltaHtml = `<div class="sprint-day-delta minus">${d.deltaVsBaseline} bài (đã chuyển sang ngày khác)</div>`;
      } else {
        deltaHtml = `<div class="sprint-day-delta neutral">Đúng mức cân bằng mặc định</div>`;
      }

      const mixPills = LEVEL_ORDER.filter((l) => (d.levelMix[l] || 0) > 0)
        .map((l) => `<span class="mix-pill lvl-${l}">${d.levelMix[l]} ${l === "Beginner" ? "Beg" : l === "Medium" ? "Med" : l}</span>`)
        .join("");

      const todayBarHtml =
        d.isToday && !isRest && d.targetCount > 0
          ? `<div class="sprint-mini-track"><div class="sprint-mini-fill" style="width:${Math.min(100, Math.round((d.doneCount / d.targetCount) * 100))}%"></div></div>`
          : "";

      card.innerHTML = `
        <div class="sprint-day-top">
          <div>
            <div class="sprint-day-date">${escapeHtml(d.dayOfWeek)} · ${escapeHtml(d.shortDate)}</div>
            <div class="sprint-day-sub">${escapeHtml(subLine)}</div>
          </div>
          ${tagHtml}
        </div>
        <div class="sprint-day-kpi">
          <span class="sprint-day-count">${escapeHtml(kpiText)}</span>
          <span class="sprint-day-hours">${escapeHtml(hoursText)}</span>
        </div>
        ${todayBarHtml}
        ${deltaHtml}
        <div class="sprint-day-mix">${mixPills || `<span class="sprint-day-sub">${isRest ? "Không giao bài ngày này" : "Đã hoàn tất"}</span>`}</div>
        <div class="sprint-weight-pills" role="group" aria-label="Sức cày ngày ${escapeHtml(d.shortDate)}"></div>
      `;

      const pillsWrap = card.querySelector(".sprint-weight-pills");
      for (const opt of WEIGHT_OPTIONS) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `w-pill ${opt.cls}${Math.abs(d.effectiveWeight - opt.value) < 1e-6 ? " active" : ""}`;
        btn.textContent = opt.label;
        btn.title = opt.title;
        btn.addEventListener("click", () => {
          sprintState.config.dayWeights[d.key] = opt.value;
          saveConfig(sprintState.config);
          renderAll();
        });
        pillsWrap.appendChild(btn);
      }

      frag.appendChild(card);
    }

    if (plan.dayPlans.length > MAX_RENDERED_DAYS) {
      const more = document.createElement("div");
      more.className = "sprint-day-card";
      more.innerHTML = `<div class="sprint-day-date">+${plan.dayPlans.length - MAX_RENDERED_DAYS} ngày sau</div><div class="sprint-day-sub">Vẫn đang được tính cộng dồn tự động trong tổng KPI.</div>`;
      frag.appendChild(more);
    }

    grid.appendChild(frag);
  }

  function bindEvents() {
    $("sprint-topbar-pill")?.addEventListener("click", () => {
      sprintState.callbacks.goToCatalog?.();
      if (sprintState.config.collapsed) {
        sprintState.config.collapsed = false;
        saveConfig(sprintState.config);
        renderAll();
      }
      $("sprint-panel")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    $("btn-sprint-toggle")?.addEventListener("click", () => {
      sprintState.config.collapsed = !sprintState.config.collapsed;
      saveConfig(sprintState.config);
      renderAll();
    });

    $("btn-sprint-next")?.addEventListener("click", () => {
      const next = sprintState.lastPlan?.nextProblem;
      if (next && sprintState.callbacks.openProblem) {
        sprintState.callbacks.openProblem(next.display_id);
      }
    });

    $("sprint-scope-seg")?.querySelectorAll(".sprint-seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextScope = btn.dataset.scope;
        if (!["all", "open", "hidden"].includes(nextScope)) return;
        sprintState.config.scope = nextScope;
        saveConfig(sprintState.config);
        renderAll();
      });
    });

    $("sprint-exclude-dups")?.addEventListener("change", (e) => {
      sprintState.config.excludeDuplicates = Boolean(e.target.checked);
      saveConfig(sprintState.config);
      renderAll();
    });

    $("sprint-weight-mode")?.addEventListener("change", (e) => {
      sprintState.config.weightMode = e.target.value === "count" ? "count" : "effort";
      saveConfig(sprintState.config);
      renderAll();
    });

    $("sprint-deadline-input")?.addEventListener("change", (e) => {
      const val = e.target.value;
      if (!val) return;
      sprintState.config.deadline = val;
      saveConfig(sprintState.config);
      renderAll();
    });

    $("btn-sprint-reset-deadline")?.addEventListener("click", () => {
      sprintState.config.deadline = defaultDeadlineInputValue(new Date());
      saveConfig(sprintState.config);
      renderAll();
    });

    // Presets
    $("btn-preset-balanced")?.addEventListener("click", () => {
      sprintState.config.dayWeights = {};
      saveConfig(sprintState.config);
      renderAll();
    });

    $("btn-preset-early")?.addEventListener("click", () => {
      const plan = sprintState.lastPlan;
      if (!plan || !plan.dayPlans.length) return;
      const nextWeights = {};
      plan.dayPlans.forEach((d, idx) => {
        if (d.isFinal && plan.dayPlans.length > 1) {
          nextWeights[d.key] = 0; // Keep deadline morning purely as buffer
        } else if (idx === 0) {
          nextWeights[d.key] = d.availableHours < 8 ? 1 : 1.5;
        } else {
          nextWeights[d.key] = 1.5;
        }
      });
      sprintState.config.dayWeights = nextWeights;
      saveConfig(sprintState.config);
      renderAll();
    });

    $("btn-preset-busy-today")?.addEventListener("click", () => {
      const plan = sprintState.lastPlan;
      if (!plan || !plan.dayPlans.length) return;
      const nextWeights = { ...(sprintState.config.dayWeights || {}) };
      const today = plan.dayPlans[0];
      if (today) nextWeights[today.key] = 0.5;
      if (plan.dayPlans.length > 1) {
        const tomorrow = plan.dayPlans[1];
        nextWeights[tomorrow.key] = tomorrow.isFinal ? 1.5 : 2;
      }
      sprintState.config.dayWeights = nextWeights;
      saveConfig(sprintState.config);
      renderAll();
    });

    $("btn-sprint-filter-todo")?.addEventListener("click", () => {
      sprintState.callbacks.applyQuickFilter?.({
        visibility: sprintState.config.scope,
        level: "",
        status: "todo",
        hideDuplicates: sprintState.config.excludeDuplicates,
        sort: "level_asc",
      });
    });

    $("btn-sprint-filter-review")?.addEventListener("click", () => {
      sprintState.callbacks.applyQuickFilter?.({
        visibility: sprintState.config.scope,
        level: "",
        status: "review",
        hideDuplicates: sprintState.config.excludeDuplicates,
        sort: "level_asc",
      });
    });
  }

  // -------------------------------------------------------------------------
  // Public API
  // -------------------------------------------------------------------------
  window.PTITSprint = {
    init(callbacks = {}) {
      sprintState.callbacks = callbacks;
      if (!sprintState.initialized) {
        sprintState.initialized = true;
        bindEvents();
        sprintState.timerId = setInterval(renderCountdownOnly, 15000);
      }
    },

    updateDataset(items) {
      sprintState.allItems = Array.isArray(items) ? items : [];
      renderAll();
    },

    recordDoneStatus(displayId, status) {
      if (!displayId) return;
      const map = { ...sprintState.doneDates };
      if (status === "done") {
        if (!map[displayId]) map[displayId] = new Date().toISOString();
      } else {
        delete map[displayId];
      }
      sprintState.doneDates = map;
      saveDoneDatesMap(map);
    },

    exportConfig() {
      return {
        config: { ...sprintState.config },
        done_dates: { ...sprintState.doneDates },
      };
    },

    importConfig(bundle) {
      if (!bundle || typeof bundle !== "object") return;
      if (bundle.config && typeof bundle.config === "object") {
        sprintState.config = { ...loadConfig(), ...bundle.config };
        saveConfig(sprintState.config);
      }
      if (bundle.done_dates && typeof bundle.done_dates === "object") {
        sprintState.doneDates = { ...sprintState.doneDates, ...bundle.done_dates };
        saveDoneDatesMap(sprintState.doneDates);
      }
      renderAll();
    },

    refresh() {
      renderAll();
    },
  };
})();
