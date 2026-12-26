/* ==========================================================================
   PTIT OJ Archive — Dual-Mode SPA (Local FastAPI + Static GitHub Pages)
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_PROGRESS_KEY = "ptit_oj_user_progress_v1";
  const STORAGE_DRAFTS_KEY = "ptit_oj_code_drafts_v1";
  const STORAGE_LANG_KEY = "ptit_oj_sandbox_lang";
  const DEFAULT_PTIT_BASE_URL = "http://laptrinh.ptit.edu.vn";
  const LEVEL_ORDER = ["Beginner", "Easy", "Medium", "Hard"];
  const LEVEL_RANK_MAP = { Beginner: 1, Easy: 2, Medium: 3, Hard: 4 };
  const VALID_STATUSES = new Set(["todo", "doing", "done", "review"]);

  // -------------------------------------------------------------------------
  // Application State
  // -------------------------------------------------------------------------
  const state = {
    mode: "api", // "api" | "static"
    ptitBaseUrl: DEFAULT_PTIT_BASE_URL,
    staticDataset: [],
    staticById: new Map(),
    staticProgress: {},

    page: "catalog", // "catalog" | "reader"
    catalogView: localStorage.getItem("ptit_catalog_view") || "table", // "table" | "roadmap"
    drawerOpen: false,
    drawerQuery: "",
    openRoadmapTopics: new Set(),

    meta: null,
    problems: [],
    activeId: null,
    activeDetail: null,
    filters: {
      q: "",
      level: "",
      topic: "",
      pattern: "",
      tag: "",
      status: "",
      bookmarked: null,
      hide_duplicates: false,
      visibility: "open", // "open" | "hidden" | "all"
      sort: "level_asc",
    },
    spoilerOpen: false,
    notesTimer: null,
    searchTimer: null,
    detailReqSeq: 0,

    // Sandbox & Judge state
    activeJudge: null,
    lastRunResult: null,
    sandboxLang: localStorage.getItem(STORAGE_LANG_KEY) || "cpp17",
    sandboxRunning: false,
    refCodeOpen: false,
    draftTimer: null,
  };

  // -------------------------------------------------------------------------
  // DOM Elements
  // -------------------------------------------------------------------------
  const $ = (id) => document.getElementById(id);

  const dom = {
    btnHome: $("btn-home"),
    tabReader: $("tab-reader"),
    navActiveId: $("nav-active-id"),
    progressAcText: $("progress-ac-text"),
    progressBarFill: $("progress-bar-fill"),
    btnBackup: $("btn-backup"),
    btnTheme: $("btn-theme"),
    iconSun: $("icon-sun"),
    iconMoon: $("icon-moon"),

    pageCatalog: $("page-catalog"),
    pageReader: $("page-reader"),
    catalogSub: $("catalog-sub"),
    visSegmented: $("vis-segmented"),
    viewTable: $("view-table"),
    viewRoadmap: $("view-roadmap"),
    searchInput: $("search-input"),
    btnClearSearch: $("btn-clear-search"),
    levelPills: $("level-pills"),
    topicStrip: $("topic-strip"),
    filterPattern: $("filter-pattern"),
    filterTag: $("filter-tag"),
    filterStatus: $("filter-status"),
    toggleHideDuplicates: $("toggle-hide-duplicates"),
    duplicateCountBadge: $("duplicate-count-badge"),
    resultCount: $("result-count"),
    btnResetFilters: $("btn-reset-filters"),
    filterSort: $("filter-sort"),
    catalogContent: $("catalog-content"),

    btnBackCatalog: $("btn-back-catalog"),
    btnToggleDrawer: $("btn-toggle-drawer"),
    btnPrevProblem: $("btn-prev-problem"),
    btnNextProblem: $("btn-next-problem"),
    navPosition: $("nav-position"),
    statusSegmented: $("status-segmented"),
    btnBookmark: $("btn-bookmark"),
    btnCopySubmitUrl: $("btn-copy-submit-url"),
    btnOpenSubmitUrl: $("btn-open-submit-url"),

    quickDrawer: $("quick-drawer"),
    drawerSearch: $("drawer-search"),
    drawerList: $("drawer-list"),

    detailScrollBody: $("detail-scroll-body"),
    detailEmpty: $("detail-empty"),
    btnEmptyBack: $("btn-empty-back"),
    detailContent: $("detail-content"),
    hiddenOjBanner: $("hidden-oj-banner"),
    duplicateBanner: $("duplicate-banner"),
    detailTopicPill: $("detail-topic-pill"),
    crumbSep: $("crumb-sep"),
    detailPatternPill: $("detail-pattern-pill"),
    detailTitle: $("detail-title"),
    btnCopyDisplayId: $("btn-copy-display-id"),
    detailDisplayId: $("detail-display-id"),
    detailLevelBadge: $("detail-level-badge"),
    detailTimeLimit: $("detail-time-limit"),
    detailMemoryLimit: $("detail-memory-limit"),
    detailAcStats: $("detail-ac-stats"),
    detailTags: $("detail-tags"),

    detailDescription: $("detail-description"),
    sectionInput: $("section-input"),
    detailInput: $("detail-input"),
    sectionOutput: $("section-output"),
    detailOutput: $("detail-output"),
    sectionSamples: $("section-samples"),
    detailSamples: $("detail-samples"),
    sectionHint: $("section-hint"),
    detailHint: $("detail-hint"),

    sectionSolution: $("section-solution"),
    spoilerToggle: $("spoiler-toggle"),
    spoilerHeading: $("spoiler-heading"),
    spoilerSubtitle: $("spoiler-subtitle"),
    spoilerBtnLabel: $("spoiler-btn-label"),
    spoilerBody: $("spoiler-body"),

    sectionSandbox: $("section-sandbox"),
    sandboxEngineBadge: $("sandbox-engine-badge"),
    sandboxLang: $("sandbox-lang"),
    btnSandboxTemplate: $("btn-sandbox-template"),
    btnSandboxClear: $("btn-sandbox-clear"),
    sandboxBestPill: $("sandbox-best-pill"),
    sandboxUnlockPill: $("sandbox-unlock-pill"),
    sandboxProgressFill: $("sandbox-progress-fill"),
    sandboxTierBasic: $("sandbox-tier-basic"),
    sandboxTierEdge: $("sandbox-tier-edge"),
    sandboxTierStress: $("sandbox-tier-stress"),
    sandboxCode: $("sandbox-code"),
    btnSandboxSample: $("btn-sandbox-sample"),
    btnSandboxRun: $("btn-sandbox-run"),
    sandboxRunStatus: $("sandbox-run-status"),
    sandboxResultArea: $("sandbox-result-area"),
    sandboxVerdictBanner: $("sandbox-verdict-banner"),
    sandboxCeBox: $("sandbox-ce-box"),
    sandboxDiagnosis: $("sandbox-diagnosis"),
    sandboxTestsList: $("sandbox-tests-list"),

    sectionRelated: $("section-related"),
    detailRelated: $("detail-related"),
    detailNotes: $("detail-notes"),
    notesSaveState: $("notes-save-state"),

    backupModal: $("backup-modal"),
    btnCloseBackup: $("btn-close-backup"),
    backupModeDesc: $("backup-mode-desc"),
    btnExportProgress: $("btn-export-progress"),
    btnImportProgress: $("btn-import-progress"),
    importProgressFile: $("import-progress-file"),
    toastContainer: $("toast-container"),
  };

  // -------------------------------------------------------------------------
  // Utilities
  // -------------------------------------------------------------------------
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function stripAccents(str) {
    if (!str) return "";
    return String(str)
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  async function apiFetch(url, options = {}) {
    const resp = await fetch(url, options);
    if (!resp.ok) {
      let detail = `HTTP ${resp.status}`;
      try {
        const body = await resp.json();
        if (body && body.detail) detail = body.detail;
      } catch (_) {}
      throw new Error(detail);
    }
    return resp.json();
  }

  function showToast(message, subtext = "", type = "info") {
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.innerHTML = `${escapeHtml(message)}${subtext ? `<span class="toast-sub">${escapeHtml(subtext)}</span>` : ""}`;
    dom.toastContainer.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(6px)";
      el.style.transition = "all 0.2s ease";
      setTimeout(() => el.remove(), 200);
    }, 2600);
  }

  async function copyToClipboard(text, label = "Đã copy", showSub = false) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      showToast(label, showSub ? text : "", "success");
    } catch (err) {
      showToast("Không thể copy tự động", String(err), "error");
    }
  }

  function renderMathIn(el) {
    if (!el || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false },
          { left: "\\[", right: "\\]", display: true },
        ],
        throwOnError: false,
        strict: false,
      });
    } catch (_) {}
  }

  function attachImageFallbacks(container) {
    if (!container) return;
    container.querySelectorAll("img").forEach((img) => {
      const direct = img.getAttribute("data-direct-src");
      if (state.mode === "static" && direct && img.getAttribute("src")?.startsWith("/api/image-proxy")) {
        img.src = direct;
        return;
      }
      if (direct) {
        img.addEventListener(
          "error",
          () => {
            if (img.src !== direct) img.src = direct;
          },
          { once: true }
        );
      }
    });
  }

  function statusSymbol(st) {
    if (st === "done") return "✓";
    if (st === "review") return "!";
    return "";
  }

  function statusTitle(st) {
    if (st === "done") return "Đã AC";
    if (st === "doing") return "Đang làm";
    if (st === "review") return "Cần ôn lại";
    return "Chưa làm";
  }

  // -------------------------------------------------------------------------
  // Dual-Mode Detection & Static Dataset Engine
  // -------------------------------------------------------------------------
  async function detectBackendMode() {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2000);
    try {
      const resp = await fetch("./api/health", {
        signal: controller.signal,
        headers: { Accept: "application/json" },
        cache: "no-store",
      });
      if (!resp.ok) return false;
      const ct = resp.headers.get("content-type") || "";
      if (!ct.includes("application/json")) return false;
      const data = await resp.json();
      if (data && data.status === "ok") {
        if (data.ptit_base_url) state.ptitBaseUrl = data.ptit_base_url.replace(/\/+$/, "");
        return true;
      }
      return false;
    } catch (_) {
      return false;
    } finally {
      clearTimeout(timer);
    }
  }

  function loadLocalProgressMap() {
    try {
      const raw = localStorage.getItem(STORAGE_PROGRESS_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function saveLocalProgressMap(map) {
    state.staticProgress = map;
    try {
      localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(map));
    } catch (err) {
      showToast("Không thể lưu vào trình duyệt", String(err), "error");
    }
  }

  function getStaticProgressFor(displayId) {
    const entry = state.staticProgress[displayId];
    const bestScore = Number(entry?.best_score || 0);
    return {
      status: entry && VALID_STATUSES.has(entry.status) ? entry.status : "todo",
      bookmarked: Boolean(entry && entry.bookmarked),
      notes: entry && typeof entry.notes === "string" ? entry.notes : "",
      best_score: Number.isFinite(bestScore) ? Math.max(0, Math.min(100, bestScore)) : 0,
      hint_unlocked: Boolean(entry?.hint_unlocked || bestScore >= 30),
      updated_at: entry ? entry.updated_at || null : null,
    };
  }

  function loadCodeDraftsMap() {
    try {
      const raw = localStorage.getItem(STORAGE_DRAFTS_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function getCodeDraft(displayId, lang) {
    const map = loadCodeDraftsMap();
    const key = `${displayId}::${lang}`;
    return typeof map[key] === "string" ? map[key] : "";
  }

  function saveCodeDraft(displayId, lang, code) {
    if (!displayId) return;
    try {
      const map = loadCodeDraftsMap();
      const key = `${displayId}::${lang}`;
      if (code && code.trim()) {
        map[key] = code;
      } else {
        delete map[key];
      }
      localStorage.setItem(STORAGE_DRAFTS_KEY, JSON.stringify(map));
    } catch (_) {}
  }

  function normalizeStaticProblem(raw, baseUrl) {
    const displayId = String(raw.display_id || "").trim();
    const analysis = raw.analysis && typeof raw.analysis === "object" ? raw.analysis : null;
    const level = raw.level ?? analysis?.level ?? null;
    const analyzed = Boolean(raw.analyzed ?? (level != null));
    const levelRank =
      raw.level_rank ??
      analysis?.level_rank ??
      (level && LEVEL_RANK_MAP[level] ? LEVEL_RANK_MAP[level] : 99);
    const mainTopic = (raw.main_topic ?? analysis?.main_topic ?? "").trim() || null;
    const corePattern = (raw.core_pattern ?? analysis?.core_pattern ?? "").trim() || null;
    const basicSolution = raw.basic_solution ?? analysis?.basic_solution ?? "";
    const complexity = (raw.complexity ?? analysis?.complexity ?? "").trim() || null;
    const pitfalls = raw.pitfalls ?? analysis?.pitfalls ?? "";
    const clusterKey = (raw.cluster_key ?? analysis?.cluster_key ?? "").trim() || null;
    const clusterName = (raw.cluster_name ?? analysis?.cluster_name ?? "").trim() || null;
    const isDupOf = (raw.is_duplicate_of ?? analysis?.is_duplicate_of ?? "").trim() || null;

    const oldTags = Array.isArray(raw.old_tags) ? raw.old_tags : [];
    const newTags = Array.isArray(raw.new_tags)
      ? raw.new_tags
      : Array.isArray(analysis?.tags)
      ? analysis.tags
      : [];
    const tags = Array.isArray(raw.tags) && raw.tags.length ? raw.tags : newTags.length ? newTags : oldTags;

    const accepted = Number(raw.accepted_number || 0);
    const totalSub = Number(raw.total_submission || 0);
    const acRate =
      typeof raw.ac_rate === "number"
        ? raw.ac_rate
        : totalSub > 0
        ? Math.round((accepted / totalSub) * 1000) / 10
        : 0;

    return {
      id: raw.id ?? null,
      display_id: displayId,
      title: raw.title || "",
      difficulty: raw.difficulty || "",
      time_limit: raw.time_limit ?? null,
      memory_limit: raw.memory_limit ?? null,
      total_submission: totalSub,
      accepted_number: accepted,
      ac_rate: acRate,
      tags,
      analyzed,
      level,
      level_rank: levelRank,
      main_topic: mainTopic,
      core_pattern: corePattern,
      basic_solution: basicSolution,
      complexity,
      pitfalls,
      cluster_key: clusterKey,
      cluster_name: clusterName,
      is_duplicate_of: isDupOf,
      oj_visible: raw.oj_visible === undefined ? true : Boolean(raw.oj_visible),
      oj_checked_at: raw.oj_checked_at || null,
      has_judge: Boolean(raw.has_judge),
      submit_url: raw.submit_url || `${baseUrl}/problem/${displayId}`,
      description: raw.description || "",
      input_description: raw.input_description || "",
      output_description: raw.output_description || "",
      hint: raw.hint || "",
      samples: Array.isArray(raw.samples) ? raw.samples : [],
      analysis: analyzed
        ? {
            level,
            level_rank: levelRank,
            main_topic: mainTopic,
            core_pattern: corePattern,
            tags,
            basic_solution: basicSolution,
            complexity,
            pitfalls,
            cluster_key: clusterKey,
            cluster_name: clusterName,
            is_duplicate_of: isDupOf,
          }
        : null,
      _searchHaystack: stripAccents(
        [displayId, raw.title || "", mainTopic || "", corePattern || "", basicSolution || "", ...tags].join(" ")
      ),
    };
  }

  async function loadStaticDataset() {
    const resp = await fetch("./data/problems.json", { cache: "no-store" });
    if (!resp.ok) throw new Error(`Không tải được ./data/problems.json (HTTP ${resp.status})`);
    const payload = await resp.json();
    const rawList = Array.isArray(payload) ? payload : Array.isArray(payload?.problems) ? payload.problems : [];
    const baseUrl = (payload && !Array.isArray(payload) && payload.ptit_base_url) || DEFAULT_PTIT_BASE_URL;
    state.ptitBaseUrl = String(baseUrl).replace(/\/+$/, "");

    state.staticDataset = rawList.map((r) => normalizeStaticProblem(r, state.ptitBaseUrl));
    state.staticById = new Map();
    for (const p of state.staticDataset) {
      state.staticById.set(p.display_id.toLowerCase(), p);
    }
    state.staticProgress = loadLocalProgressMap();
  }

  function filterByVisibility(list) {
    const vis = state.filters.visibility || "open";
    if (vis === "open") return list.filter((p) => p.oj_visible !== false);
    if (vis === "hidden") return list.filter((p) => p.oj_visible === false);
    return list;
  }

  function computeStaticMeta() {
    const totalAllDb = state.staticDataset.length;
    const openCount = state.staticDataset.filter((p) => p.oj_visible !== false).length;
    const hiddenCount = totalAllDb - openCount;
    const scoped = filterByVisibility(state.staticDataset);

    const totalProblems = scoped.length;
    let analyzedCount = 0;
    let duplicateCount = 0;
    const levelCounts = new Map();
    const topicCounts = new Map();
    const patternCounts = new Map();
    const tagCounts = new Map();
    const progressCounts = { todo: 0, doing: 0, done: 0, review: 0, bookmarked: 0 };

    for (const p of scoped) {
      if (p.analyzed) analyzedCount += 1;
      if (p.is_duplicate_of) duplicateCount += 1;
      if (p.level) levelCounts.set(p.level, (levelCounts.get(p.level) || 0) + 1);
      if (p.main_topic) topicCounts.set(p.main_topic, (topicCounts.get(p.main_topic) || 0) + 1);
      if (p.core_pattern) {
        const key = `${p.main_topic || ""}|||${p.core_pattern}`;
        patternCounts.set(key, (patternCounts.get(key) || 0) + 1);
      }
      for (const t of p.tags || []) {
        tagCounts.set(t, (tagCounts.get(t) || 0) + 1);
      }
      const prog = getStaticProgressFor(p.display_id);
      progressCounts[prog.status] = (progressCounts[prog.status] || 0) + 1;
      if (prog.bookmarked) progressCounts.bookmarked += 1;
    }

    const levels = LEVEL_ORDER.map((name) => ({
      name,
      rank: LEVEL_RANK_MAP[name],
      count: levelCounts.get(name) || 0,
    }));
    const topics = Array.from(topicCounts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([name, count]) => ({ name, count }));
    const patterns = Array.from(patternCounts.entries())
      .map(([k, count]) => {
        const [topic, name] = k.split("|||");
        return { name, topic: topic || null, count };
      })
      .sort((a, b) => b[1] - a[1] || a.name.localeCompare(b.name));
    const tags = Array.from(tagCounts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([name, count]) => ({ name, count }));

    return {
      total_problems: totalProblems,
      total_all_db: totalAllDb,
      open_count: openCount,
      hidden_count: hiddenCount,
      judge_count: scoped.filter((p) => p.has_judge).length,
      analyzed_problems: analyzedCount,
      duplicate_count: duplicateCount,
      unique_problems: totalProblems - duplicateCount,
      ptit_base_url: state.ptitBaseUrl,
      levels,
      topics,
      patterns,
      tags,
      progress: progressCounts,
    };
  }

  function queryStaticProblems() {
    const f = state.filters;
    const tokens = f.q.trim() ? stripAccents(f.q.trim()).split(/\s+/).filter(Boolean) : [];
    const selectedTagLower = f.tag ? f.tag.toLowerCase() : "";
    const scoped = filterByVisibility(state.staticDataset);

    let items = scoped.map((p) => {
      const prog = getStaticProgressFor(p.display_id);
      return {
        ...p,
        status: prog.status,
        bookmarked: prog.bookmarked,
        has_notes: Boolean(prog.notes && prog.notes.trim()),
        best_score: prog.best_score,
        hint_unlocked: prog.hint_unlocked,
      };
    });

    if (f.hide_duplicates) items = items.filter((p) => !p.is_duplicate_of);
    if (f.level) items = items.filter((p) => p.level === f.level);
    if (f.topic) items = items.filter((p) => p.main_topic === f.topic);
    if (f.pattern) items = items.filter((p) => p.core_pattern === f.pattern);
    if (selectedTagLower) items = items.filter((p) => (p.tags || []).some((t) => t.toLowerCase() === selectedTagLower));
    if (f.status) items = items.filter((p) => p.status === f.status);
    if (f.bookmarked === true) items = items.filter((p) => p.bookmarked);
    if (tokens.length) items = items.filter((p) => tokens.every((tok) => p._searchHaystack.includes(tok)));

    const sortKey = f.sort || "level_asc";
    if (sortKey === "level_desc") {
      items.sort((a, b) => {
        const ra = a.level_rank < 99 ? -a.level_rank : 99;
        const rb = b.level_rank < 99 ? -b.level_rank : 99;
        return ra - rb || a.display_id.localeCompare(b.display_id);
      });
    } else if (sortKey === "display_id") {
      items.sort((a, b) => a.display_id.localeCompare(b.display_id));
    } else if (sortKey === "ac_rate_desc") {
      items.sort((a, b) => b.ac_rate - a.ac_rate || b.accepted_number - a.accepted_number);
    } else if (sortKey === "accepted_desc") {
      items.sort((a, b) => b.accepted_number - a.accepted_number);
    } else if (sortKey === "topic") {
      items.sort(
        (a, b) =>
          (a.main_topic || "zzz").localeCompare(b.main_topic || "zzz") ||
          a.level_rank - b.level_rank ||
          a.display_id.localeCompare(b.display_id)
      );
    } else {
      items.sort(
        (a, b) =>
          a.level_rank - b.level_rank ||
          (a.main_topic || "zzz").localeCompare(b.main_topic || "zzz") ||
          a.display_id.localeCompare(b.display_id)
      );
    }

    return { total: items.length, total_all: scoped.length, items };
  }

  function getStaticProblemDetail(displayId) {
    const p = state.staticById.get(String(displayId).toLowerCase());
    if (!p) throw new Error(`Không tìm thấy bài '${displayId}'`);
    const prog = getStaticProgressFor(p.display_id);
    const related = [];
    const seen = new Set([p.display_id]);

    const addRel = (other, relation) => {
      if (!other || seen.has(other.display_id) || related.length >= 12) return;
      seen.add(other.display_id);
      const op = getStaticProgressFor(other.display_id);
      related.push({
        display_id: other.display_id,
        title: other.title,
        level: other.level,
        core_pattern: other.core_pattern,
        relation,
        status: op.status,
      });
    };

    if (p.is_duplicate_of) addRel(state.staticById.get(p.is_duplicate_of.toLowerCase()), "duplicate");
    for (const o of state.staticDataset) {
      if (o.is_duplicate_of === p.display_id) addRel(o, "duplicate");
    }
    if (p.cluster_key) {
      for (const o of state.staticDataset) {
        if (o.cluster_key === p.cluster_key) addRel(o, "cluster");
      }
    }
    if (p.core_pattern) {
      for (const o of state.staticDataset) {
        if (o.core_pattern === p.core_pattern) addRel(o, "pattern");
      }
    }

    let duplicateOfInfo = null;
    if (p.is_duplicate_of) {
      const target = state.staticById.get(p.is_duplicate_of.toLowerCase());
      duplicateOfInfo = { display_id: p.is_duplicate_of, title: target ? target.title : "" };
    }

    return {
      ...p,
      best_score: prog.best_score,
      hint_unlocked: prog.hint_unlocked,
      progress: prog,
      duplicate_of_info: duplicateOfInfo,
      related_problems: related,
    };
  }

  // -------------------------------------------------------------------------
  // Navigation & Page Switching
  // -------------------------------------------------------------------------
  function setPage(pageName, updateHash = true) {
    state.page = pageName;
    const isCatalog = pageName === "catalog";
    dom.pageCatalog.classList.toggle("hidden", !isCatalog);
    dom.pageReader.classList.toggle("hidden", isCatalog);
    dom.tabReader.classList.toggle("active", !isCatalog);
    dom.tabReader.classList.toggle("hidden", !state.activeId && isCatalog);

    if (isCatalog) {
      if (updateHash && window.location.hash) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    } else if (state.activeId) {
      renderQuickDrawer();
      updateNavPosition();
    }
  }

  function setDrawerOpen(open) {
    state.drawerOpen = open;
    dom.quickDrawer.classList.toggle("hidden", !open);
    dom.btnToggleDrawer.classList.toggle("active", open);
    if (open) renderQuickDrawer();
  }

  function setCatalogView(mode) {
    state.catalogView = mode;
    localStorage.setItem("ptit_catalog_view", mode);
    dom.viewTable.classList.toggle("active", mode === "table");
    dom.viewRoadmap.classList.toggle("active", mode === "roadmap");
    renderCatalog();
  }

  // -------------------------------------------------------------------------
  // Data Loading & Meta Rendering
  // -------------------------------------------------------------------------
  async function loadMeta() {
    const vis = state.filters.visibility || "open";
    const meta =
      state.mode === "api"
        ? await apiFetch(`./api/meta?visibility=${encodeURIComponent(vis)}`)
        : computeStaticMeta();
    state.meta = meta;
    if (meta.ptit_base_url) state.ptitBaseUrl = meta.ptit_base_url;

    const total = meta.total_problems || 0;
    const done = meta.progress?.done || 0;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    dom.progressAcText.textContent = `${done} / ${total} AC`;
    dom.progressBarFill.style.width = `${pct}%`;

    const openEl = $("vis-count-open");
    const hiddenEl = $("vis-count-hidden");
    const allVisEl = $("vis-count-all");
    if (openEl) openEl.textContent = String(meta.open_count ?? total);
    if (hiddenEl) hiddenEl.textContent = String(meta.hidden_count ?? 0);
    if (allVisEl) allVisEl.textContent = String(meta.total_all_db ?? total);

    const uniqueCount = meta.unique_problems ?? total;
    if (vis === "open") {
      dom.catalogSub.textContent = `${total} bài đang mở nộp trên PTIT OJ (${uniqueCount} bài độc lập) — phân loại theo mức độ & tư duy giải.`;
    } else if (vis === "hidden") {
      const jc = Number(meta.judge_count || 0);
      dom.catalogSub.textContent =
        jc > 0
          ? `${total} bài bị ẩn trên PTIT OJ (${jc} bài đã sẵn sàng Sandbox 10 test phân tầng & chẩn đoán tư duy).`
          : `${total} bài hiện đang bị ẩn trên PTIT OJ — lưu đề để ôn tư duy & chuẩn bị bộ test chấm Sandbox.`;
    } else {
      dom.catalogSub.textContent = `Toàn bộ ${total} bài (${meta.open_count ?? 0} đang mở, ${meta.hidden_count ?? 0} bị ẩn trên PTIT OJ).`;
    }
    dom.duplicateCountBadge.textContent = String(meta.duplicate_count || 0);

    // Level counts
    const allCountEl = $("lvl-count-all");
    if (allCountEl) allCountEl.textContent = String(total);
    for (const lvl of meta.levels || []) {
      const el = $(`lvl-count-${lvl.name}`);
      if (el) el.textContent = String(lvl.count);
    }

    renderTopicStrip(meta.topics || [], total);
    populateSelect(dom.filterPattern, meta.patterns || [], "Tất cả dạng tư duy", state.filters.pattern);
    populateSelect(dom.filterTag, meta.tags || [], "Tất cả tag", state.filters.tag);
    await refreshSprintTracker();
  }

  async function refreshSprintTracker() {
    if (!window.PTITSprint) return;
    try {
      let items = [];
      if (state.mode === "api") {
        const res = await apiFetch("./api/sprint-data");
        items = res.items || [];
      } else {
        items = state.staticDataset.map((p) => {
          const prog = getStaticProgressFor(p.display_id);
          return {
            display_id: p.display_id,
            title: p.title,
            level: p.level,
            level_rank: p.level_rank,
            main_topic: p.main_topic,
            core_pattern: p.core_pattern,
            is_duplicate_of: p.is_duplicate_of,
            oj_visible: p.oj_visible,
            status: prog.status,
            updated_at: prog.updated_at,
          };
        });
      }
      window.PTITSprint.updateDataset(items);
    } catch (_) {}
  }

  async function applySprintQuickFilter({ visibility, level, status, hideDuplicates, sort }) {
    const nextVis = visibility || state.filters.visibility || "open";
    const visChanged = nextVis !== state.filters.visibility;
    state.filters.visibility = nextVis;
    state.filters.q = "";
    state.filters.topic = "";
    state.filters.pattern = "";
    state.filters.tag = "";
    state.filters.bookmarked = null;
    state.filters.level = level || "";
    state.filters.status = status || "";
    state.filters.hide_duplicates = Boolean(hideDuplicates);
    state.filters.sort = sort || "level_asc";

    dom.searchInput.value = "";
    dom.btnClearSearch.classList.add("hidden");
    dom.filterPattern.value = "";
    dom.filterTag.value = "";
    dom.filterStatus.value = state.filters.status;
    dom.filterSort.value = state.filters.sort;
    dom.toggleHideDuplicates.checked = state.filters.hide_duplicates;
    dom.visSegmented.querySelectorAll(".vis-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.vis === nextVis);
    });
    dom.levelPills.querySelectorAll(".lvl-tab").forEach((b) => {
      b.classList.toggle("active", (b.dataset.level || "") === state.filters.level);
    });

    if (visChanged) {
      state.openRoadmapTopics.clear();
      await loadMeta();
    } else {
      syncTopicChipsActive();
      updatePatternOptionsByTopic();
    }
    setPage("catalog");
    await loadProblems();
    dom.catalogContent.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderTopicStrip(topics, total) {
    dom.topicStrip.innerHTML = "";
    const mkChip = (label, value, count) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `topic-chip${state.filters.topic === value ? " active" : ""}`;
      btn.innerHTML = `<span>${escapeHtml(label)}</span><span class="cnt">${count}</span>`;
      btn.addEventListener("click", () => {
        state.filters.topic = state.filters.topic === value ? "" : value;
        if (!state.filters.topic) state.filters.pattern = "";
        syncTopicChipsActive();
        updatePatternOptionsByTopic();
        loadProblems();
      });
      return btn;
    };

    dom.topicStrip.appendChild(mkChip("Tất cả chủ đề", "", total));
    for (const t of topics) {
      dom.topicStrip.appendChild(mkChip(t.name, t.name, t.count));
    }
  }

  function syncTopicChipsActive() {
    const chips = dom.topicStrip.querySelectorAll(".topic-chip");
    chips.forEach((ch, idx) => {
      if (idx === 0) {
        ch.classList.toggle("active", !state.filters.topic);
      } else {
        const label = ch.querySelector("span")?.textContent || "";
        ch.classList.toggle("active", state.filters.topic === label);
      }
    });
  }

  function populateSelect(selectEl, items, defaultLabel, currentVal) {
    selectEl.innerHTML = "";
    const def = document.createElement("option");
    def.value = "";
    def.textContent = defaultLabel;
    selectEl.appendChild(def);
    for (const item of items) {
      const opt = document.createElement("option");
      opt.value = item.name;
      opt.textContent = `${item.name} (${item.count})`;
      selectEl.appendChild(opt);
    }
    selectEl.value = currentVal || "";
  }

  function updatePatternOptionsByTopic() {
    if (!state.meta) return;
    const all = state.meta.patterns || [];
    const filtered = state.filters.topic ? all.filter((p) => p.topic === state.filters.topic) : all;
    if (state.filters.pattern && !filtered.some((p) => p.name === state.filters.pattern)) {
      state.filters.pattern = "";
    }
    populateSelect(dom.filterPattern, filtered, "Tất cả dạng tư duy", state.filters.pattern);
  }

  function hasActiveFilters() {
    const f = state.filters;
    return Boolean(f.q || f.level || f.topic || f.pattern || f.tag || f.status || f.bookmarked || f.hide_duplicates);
  }

  async function loadProblems() {
    let data;
    if (state.mode === "api") {
      const params = new URLSearchParams();
      const f = state.filters;
      if (f.q.trim()) params.set("q", f.q.trim());
      if (f.level) params.set("level", f.level);
      if (f.topic) params.set("topic", f.topic);
      if (f.pattern) params.set("pattern", f.pattern);
      if (f.tag) params.set("tag", f.tag);
      if (f.status) params.set("status", f.status);
      if (f.bookmarked === true) params.set("bookmarked", "true");
      if (f.hide_duplicates) params.set("hide_duplicates", "true");
      if (f.visibility) params.set("visibility", f.visibility);
      if (f.sort) params.set("sort", f.sort);
      data = await apiFetch(`./api/problems?${params.toString()}`);
    } else {
      data = queryStaticProblems();
    }

    state.problems = data.items || [];
    dom.resultCount.textContent = `${data.total} / ${data.total_all} bài`;
    dom.btnResetFilters.classList.toggle("hidden", !hasActiveFilters());
    renderCatalog();
    if (state.page === "reader") {
      updateNavPosition();
      if (state.drawerOpen) renderQuickDrawer();
    }
  }

  // -------------------------------------------------------------------------
  // Page 1 Rendering: Full-Width Table & Grouped Roadmap
  // -------------------------------------------------------------------------
  function buildProblemRow(p) {
    const tr = document.createElement("tr");
    if (p.display_id === state.activeId) tr.className = "is-active";
    tr.dataset.id = p.display_id;

    const lvlHtml = p.level
      ? `<span class="lvl-badge lvl-${escapeHtml(p.level)}">${escapeHtml(p.level)}</span>`
      : "";
    const dupHtml = p.is_duplicate_of
      ? `<span class="dup-tag" title="Trùng với ${escapeHtml(p.is_duplicate_of)}">trùng ${escapeHtml(p.is_duplicate_of)}</span>`
      : "";
    const hiddenHtml = p.oj_visible === false
      ? `<span class="hidden-oj-tag" title="Hiện bị ẩn trên laptrinh.ptit.edu.vn">Ẩn OJ</span>`
      : "";
    const sandboxHtml = p.has_judge
      ? `<span class="sandbox-tag" title="Có Sandbox chấm 10 test phân tầng & chẩn đoán">Sandbox</span>`
      : "";
    const scoreVal = Number(p.best_score || 0);
    const scoreHtml = scoreVal > 0
      ? `<span class="score-tag ${scoreVal >= 100 ? "score-ac" : scoreVal >= 30 ? "score-mid" : ""}" title="Điểm Sandbox cao nhất">${scoreVal}%</span>`
      : "";
    const starHtml = p.bookmarked ? `<span class="star-mark" title="Đã đánh dấu">★</span>` : "";

    tr.innerHTML = `
      <td class="col-status">
        <span class="status-indicator st-${escapeHtml(p.status)}" title="${escapeHtml(statusTitle(p.status))}">${statusSymbol(p.status)}</span>
      </td>
      <td class="col-id"><span class="cell-id">${escapeHtml(p.display_id)}</span></td>
      <td class="col-title">
        <span class="cell-title-main">${escapeHtml(p.title)}</span>
        <span class="cell-title-flags">${starHtml}${sandboxHtml}${scoreHtml}${hiddenHtml}${dupHtml}</span>
      </td>
      <td class="col-level">${lvlHtml}</td>
      <td class="col-logic">
        <div class="cell-pattern">${escapeHtml(p.core_pattern || "—")}</div>
        <div class="cell-topic">${escapeHtml(p.main_topic || "")}</div>
      </td>
      <td class="col-actions">
        <div class="row-actions">
          <button class="row-icon-btn js-copy" type="button" title="Copy link nộp bài ${escapeHtml(p.display_id)}" aria-label="Copy link">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
          </button>
          <a class="row-icon-btn js-open" href="${escapeHtml(p.submit_url)}" target="_blank" rel="noopener noreferrer" title="Mở trang nộp bài PTIT OJ" aria-label="Mở tab nộp bài">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
          </a>
        </div>
      </td>
    `;

    tr.addEventListener("click", (e) => {
      if (e.target.closest(".js-copy") || e.target.closest(".js-open")) return;
      openProblem(p.display_id);
    });

    tr.querySelector(".js-copy").addEventListener("click", (e) => {
      e.stopPropagation();
      copyToClipboard(p.submit_url, `Đã copy link ${p.display_id}`, true);
    });

    return tr;
  }

  function renderCatalog() {
    const container = dom.catalogContent;
    container.innerHTML = "";

    if (!state.problems.length) {
      container.innerHTML = `<div class="empty-state">Không tìm thấy bài tập nào phù hợp bộ lọc hiện tại.</div>`;
      return;
    }

    if (state.catalogView === "roadmap") {
      renderRoadmapView(container);
      return;
    }

    const wrap = document.createElement("div");
    wrap.className = "table-wrap";
    const table = document.createElement("table");
    table.className = "prob-table";
    table.innerHTML = `
      <thead>
        <tr>
          <th class="col-status" aria-label="Trạng thái"></th>
          <th class="col-id">Mã bài</th>
          <th class="col-title">Tên bài tập</th>
          <th class="col-level">Mức độ</th>
          <th class="col-logic">Dạng tư duy &amp; Chủ đề</th>
          <th class="col-actions">Nộp bài</th>
        </tr>
      </thead>
      <tbody></tbody>
    `;
    const tbody = table.querySelector("tbody");
    const frag = document.createDocumentFragment();
    for (const p of state.problems) {
      frag.appendChild(buildProblemRow(p));
    }
    tbody.appendChild(frag);
    wrap.appendChild(table);
    container.appendChild(wrap);
  }

  function renderRoadmapView(container) {
    const topicMap = new Map();
    for (const p of state.problems) {
      const topic = p.main_topic || "Khác";
      const pattern = p.core_pattern || "Tổng hợp";
      if (!topicMap.has(topic)) topicMap.set(topic, new Map());
      const pMap = topicMap.get(topic);
      if (!pMap.has(pattern)) pMap.set(pattern, []);
      pMap.get(pattern).push(p);
    }

    // Open first 2 topics by default if user hasn't interacted yet
    if (state.openRoadmapTopics.size === 0) {
      let i = 0;
      for (const topic of topicMap.keys()) {
        if (i < 2 || topicMap.size <= 3) state.openRoadmapTopics.add(topic);
        i++;
      }
    }

    const stack = document.createElement("div");
    stack.className = "roadmap-stack";

    for (const [topic, pMap] of topicMap.entries()) {
      let total = 0;
      let done = 0;
      for (const list of pMap.values()) {
        total += list.length;
        done += list.filter((x) => x.status === "done").length;
      }
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      const isOpen = state.openRoadmapTopics.has(topic);

      const card = document.createElement("div");
      card.className = `roadmap-card${isOpen ? " open" : ""}`;

      const head = document.createElement("button");
      head.type = "button";
      head.className = "roadmap-card-head";
      head.innerHTML = `
        <div class="roadmap-head-left">
          <svg class="roadmap-chevron" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
          <span class="roadmap-topic-name">${escapeHtml(topic)}</span>
        </div>
        <div class="roadmap-head-right">
          <span class="roadmap-stat">${done} / ${total} AC</span>
          <div class="roadmap-mini-bar"><div class="roadmap-mini-fill" style="width:${pct}%"></div></div>
        </div>
      `;
      head.addEventListener("click", () => {
        if (state.openRoadmapTopics.has(topic)) {
          state.openRoadmapTopics.delete(topic);
        } else {
          state.openRoadmapTopics.add(topic);
        }
        renderCatalog();
      });
      card.appendChild(head);

      if (isOpen) {
        const body = document.createElement("div");
        body.className = "roadmap-card-body";
        for (const [pattern, list] of pMap.entries()) {
          const block = document.createElement("div");
          block.className = "roadmap-pattern-block";
          const sub = document.createElement("div");
          sub.className = "roadmap-pattern-title";
          sub.innerHTML = `<span>${escapeHtml(pattern)}</span><span>${list.length} bài</span>`;
          block.appendChild(sub);

          const table = document.createElement("table");
          table.className = "prob-table";
          const tbody = document.createElement("tbody");
          for (const p of list) tbody.appendChild(buildProblemRow(p));
          table.appendChild(tbody);
          block.appendChild(table);
          body.appendChild(block);
        }
        card.appendChild(body);
      }

      stack.appendChild(card);
    }

    container.appendChild(stack);
  }

  // -------------------------------------------------------------------------
  // Page 2: Focused Reader + Quick Switcher Drawer
  // -------------------------------------------------------------------------
  function renderQuickDrawer() {
    const container = dom.drawerList;
    container.innerHTML = "";
    const q = stripAccents(state.drawerQuery.trim());
    const list = q
      ? state.problems.filter((p) =>
          stripAccents(`${p.display_id} ${p.title} ${p.core_pattern || ""}`).includes(q)
        )
      : state.problems;

    if (!list.length) {
      container.innerHTML = `<div class="empty-state" style="border:none;padding:24px 12px">Không có bài khớp.</div>`;
      return;
    }

    const frag = document.createDocumentFragment();
    for (const p of list) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `drawer-item${p.display_id === state.activeId ? " active" : ""}`;
      btn.dataset.id = p.display_id;
      btn.innerHTML = `
        <span class="drawer-dot st-${escapeHtml(p.status)}"></span>
        <div class="drawer-item-body">
          <div class="drawer-item-top">
            <span class="drawer-item-id">${escapeHtml(p.display_id)}</span>
            ${p.level ? `<span class="drawer-item-lvl lvl-${escapeHtml(p.level)}">${escapeHtml(p.level)}</span>` : ""}
          </div>
          <div class="drawer-item-title">${escapeHtml(p.title)}</div>
        </div>
      `;
      btn.addEventListener("click", () => {
        openProblem(p.display_id);
        if (window.innerWidth <= 1024) setDrawerOpen(false);
      });
      frag.appendChild(btn);
    }
    container.appendChild(frag);
  }

  function updateNavPosition() {
    const idx = state.problems.findIndex((p) => p.display_id === state.activeId);
    if (idx === -1 || !state.problems.length) {
      dom.navPosition.textContent = `- / ${state.problems.length}`;
      dom.btnPrevProblem.disabled = true;
      dom.btnNextProblem.disabled = true;
      return;
    }
    dom.navPosition.textContent = `${idx + 1} / ${state.problems.length}`;
    dom.btnPrevProblem.disabled = idx <= 0;
    dom.btnNextProblem.disabled = idx >= state.problems.length - 1;
  }

  function stepProblem(delta) {
    if (!state.problems.length) return;
    const idx = state.problems.findIndex((p) => p.display_id === state.activeId);
    const nextIdx = idx === -1 ? 0 : idx + delta;
    if (nextIdx < 0 || nextIdx >= state.problems.length) return;
    openProblem(state.problems[nextIdx].display_id);
  }

  async function openProblem(displayId, updateHash = true) {
    if (!displayId) return;
    state.activeId = displayId;
    dom.navActiveId.textContent = displayId;
    dom.navActiveId.classList.remove("hidden");
    setPage("reader", false);

    if (updateHash && window.location.hash !== `#${displayId}`) {
      history.replaceState(null, "", `#${encodeURIComponent(displayId)}`);
    }

    const reqId = ++state.detailReqSeq;
    try {
      const detail =
        state.mode === "api"
          ? await apiFetch(`./api/problems/${encodeURIComponent(displayId)}`)
          : getStaticProblemDetail(displayId);

      if (reqId !== state.detailReqSeq) return;
      state.activeDetail = detail;
      state.activeJudge = null;
      state.lastRunResult = null;
      state.refCodeOpen = false;
      state.spoilerOpen = false;
      renderProblemDetail(detail);
      updateNavPosition();
      if (state.drawerOpen) renderQuickDrawer();

      if (detail.has_judge && window.PTITSandbox) {
        try {
          const judgeMeta = await window.PTITSandbox.loadJudgeBundle(state.mode, detail.display_id, true);
          if (reqId !== state.detailReqSeq) return;
          state.activeJudge = judgeMeta;
          renderSandboxSection(detail, judgeMeta);
          renderSpoiler(detail);
        } catch (jErr) {
          showToast("Không tải được bộ test Sandbox", jErr.message, "error");
        }
      }
    } catch (err) {
      showToast(`Không tải được bài ${displayId}`, err.message, "error");
    }
  }

  function renderProblemDetail(d) {
    dom.detailEmpty.classList.add("hidden");
    dom.detailContent.classList.remove("hidden");
    dom.detailScrollBody.scrollTop = 0;

    dom.btnOpenSubmitUrl.href = d.submit_url;
    updateStatusUI(d.progress?.status || "todo");
    updateBookmarkUI(Boolean(d.progress?.bookmarked));

    if (d.oj_visible === false) {
      dom.hiddenOjBanner.innerHTML = d.has_judge
        ? `<span>Bài <strong>${escapeHtml(d.display_id)}</strong> đang bị ẩn trên <code>laptrinh.ptit.edu.vn</code>. Bạn có thể <strong>code &amp; chấm trực tiếp 10 test phân tầng</strong> ngay trong khung Sandbox bên dưới!</span>`
        : `<span>Bài <strong>${escapeHtml(d.display_id)}</strong> hiện đang bị ẩn trên <code>laptrinh.ptit.edu.vn</code> (trả về Problem does not exist). Bạn vẫn có thể xem đề và luyện tư duy tại đây.</span>`;
      dom.hiddenOjBanner.classList.remove("hidden");
    } else {
      dom.hiddenOjBanner.classList.add("hidden");
      dom.hiddenOjBanner.innerHTML = "";
    }

    if (d.is_duplicate_of) {
      const targetTitle = d.duplicate_of_info?.title ? ` — ${d.duplicate_of_info.title}` : "";
      dom.duplicateBanner.innerHTML = `
        <span>Bài này trùng đề với bài gốc <strong>${escapeHtml(d.is_duplicate_of)}</strong>${escapeHtml(targetTitle)}.</span>
        <button type="button" id="btn-jump-canonical">Mở ${escapeHtml(d.is_duplicate_of)} →</button>
      `;
      dom.duplicateBanner.classList.remove("hidden");
      $("btn-jump-canonical")?.addEventListener("click", () => openProblem(d.is_duplicate_of));
    } else {
      dom.duplicateBanner.classList.add("hidden");
      dom.duplicateBanner.innerHTML = "";
    }

    // Breadcrumb (clickable back to filtered catalog)
    dom.detailTopicPill.textContent = d.main_topic || "";
    dom.detailTopicPill.classList.toggle("hidden", !d.main_topic);
    dom.detailPatternPill.textContent = d.core_pattern || "";
    dom.detailPatternPill.classList.toggle("hidden", !d.core_pattern);
    dom.crumbSep.classList.toggle("hidden", !(d.main_topic && d.core_pattern));

    dom.detailTitle.textContent = d.title;
    dom.detailDisplayId.textContent = d.display_id;

    if (d.level) {
      dom.detailLevelBadge.textContent = d.level;
      dom.detailLevelBadge.className = `lvl-badge lvl-${d.level}`;
      dom.detailLevelBadge.classList.remove("hidden");
    } else {
      dom.detailLevelBadge.classList.add("hidden");
    }

    dom.detailTimeLimit.textContent = d.time_limit != null ? String(d.time_limit) : "-";
    dom.detailMemoryLimit.textContent = d.memory_limit != null ? String(d.memory_limit) : "-";
    dom.detailAcStats.textContent = `${d.ac_rate}% (${d.accepted_number}/${d.total_submission})`;

    dom.detailTags.innerHTML = "";
    for (const tag of d.tags || []) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tag-chip";
      btn.textContent = tag;
      btn.title = `Lọc danh sách theo tag "${tag}"`;
      btn.addEventListener("click", () => {
        state.filters.tag = tag;
        dom.filterTag.value = tag;
        setPage("catalog");
        loadProblems();
      });
      dom.detailTags.appendChild(btn);
    }

    dom.detailDescription.innerHTML = d.description || "<p><em>Không có mô tả.</em></p>";
    attachImageFallbacks(dom.detailDescription);

    if (d.input_description && d.input_description.trim()) {
      dom.sectionInput.classList.remove("hidden");
      dom.detailInput.innerHTML = d.input_description;
      attachImageFallbacks(dom.detailInput);
    } else {
      dom.sectionInput.classList.add("hidden");
    }

    if (d.output_description && d.output_description.trim()) {
      dom.sectionOutput.classList.remove("hidden");
      dom.detailOutput.innerHTML = d.output_description;
      attachImageFallbacks(dom.detailOutput);
    } else {
      dom.sectionOutput.classList.add("hidden");
    }

    renderSamples(d.samples || []);

    if (d.hint && d.hint.trim()) {
      dom.sectionHint.classList.remove("hidden");
      dom.detailHint.innerHTML = d.hint;
      attachImageFallbacks(dom.detailHint);
    } else {
      dom.sectionHint.classList.add("hidden");
    }

    renderSandboxSection(d, state.activeJudge);
    renderSpoiler(d);
    renderRelated(d.related_problems || []);

    dom.detailNotes.value = d.progress?.notes || "";
    dom.notesSaveState.textContent = d.progress?.notes ? "Đã lưu" : "";

    renderMathIn(dom.detailDescription);
    renderMathIn(dom.detailInput);
    renderMathIn(dom.detailOutput);
    renderMathIn(dom.detailHint);
  }

  function renderSamples(samples) {
    dom.detailSamples.innerHTML = "";
    if (!samples.length) {
      dom.sectionSamples.classList.add("hidden");
      return;
    }
    dom.sectionSamples.classList.remove("hidden");

    samples.forEach((s, idx) => {
      const inp = s?.input ?? "";
      const out = s?.output ?? "";
      const pair = document.createElement("div");
      pair.className = "sample-pair";
      pair.innerHTML = `
        <div class="sample-box">
          <div class="sample-box-head">
            <span>Input ${samples.length > 1 ? `#${idx + 1}` : ""}</span>
            <button class="copy-mini-btn js-copy-in" type="button">Copy</button>
          </div>
          <pre class="sample-pre">${escapeHtml(inp)}</pre>
        </div>
        <div class="sample-box">
          <div class="sample-box-head">
            <span>Output ${samples.length > 1 ? `#${idx + 1}` : ""}</span>
            <button class="copy-mini-btn js-copy-out" type="button">Copy</button>
          </div>
          <pre class="sample-pre">${escapeHtml(out)}</pre>
        </div>
      `;
      pair.querySelector(".js-copy-in").addEventListener("click", () =>
        copyToClipboard(inp, `Đã copy Sample Input ${idx + 1}`)
      );
      pair.querySelector(".js-copy-out").addEventListener("click", () =>
        copyToClipboard(out, `Đã copy Sample Output ${idx + 1}`)
      );
      dom.detailSamples.appendChild(pair);
    });
  }

  // -------------------------------------------------------------------------
  // Sandbox UI, Tiered Milestones, Coaching Diagnosis & Progressive Unlock
  // -------------------------------------------------------------------------
  function isSpoilerLockedFor(d) {
    if (!d || d.oj_visible !== false || !d.has_judge) return false;
    const best = Number(d.progress?.best_score ?? d.best_score ?? 0);
    const unlocked = Boolean(d.progress?.hint_unlocked || d.hint_unlocked || best >= 30);
    return !unlocked;
  }

  function updateSandboxMilestoneUI(d, tierScores = null) {
    const best = Number(d?.progress?.best_score ?? d?.best_score ?? 0);
    const unlocked = Boolean(d?.progress?.hint_unlocked || d?.hint_unlocked || best >= 30);
    const currentScore = state.lastRunResult?.mode === "full" ? Number(state.lastRunResult.score || 0) : best;
    const displayBar = Math.max(best, currentScore);

    dom.sandboxBestPill.textContent = `Điểm cao nhất: ${best} / 100`;
    dom.sandboxProgressFill.style.width = `${Math.max(0, Math.min(100, displayBar))}%`;
    dom.sandboxUnlockPill.classList.toggle("locked", !unlocked);
    dom.sandboxUnlockPill.classList.toggle("unlocked", unlocked);
    dom.sandboxUnlockPill.textContent = unlocked
      ? "🔓 Đã mở khóa Gợi ý tối ưu"
      : `🔒 Đạt ≥ 30% để mở gợi ý tối ưu (${best}/30%)`;

    const summary = state.activeJudge?.tier_summary || {
      basic: { weight: 30 },
      edge: { weight: 40 },
      stress: { weight: 30 },
    };

    const setTierCard = (el, label, earned, total, passed, count) => {
      if (!el) return;
      el.classList.remove("tier-pass", "tier-partial", "tier-fail");
      if (tierScores && count > 0) {
        if (passed === count) el.classList.add("tier-pass");
        else if (passed > 0) el.classList.add("tier-partial");
        else el.classList.add("tier-fail");
      }
      el.innerHTML = `
        <div class="tier-mini-name">${escapeHtml(label)}</div>
        <div class="tier-mini-val">${earned} / ${total}</div>
      `;
    };

    const b = tierScores?.basic;
    const e = tierScores?.edge;
    const s = tierScores?.stress;
    setTierCard(dom.sandboxTierBasic, "Cơ bản (Bruteforce)", b ? b.earned : 0, b?.total || summary.basic?.weight || 30, b?.passed || 0, b?.count || 0);
    setTierCard(dom.sandboxTierEdge, "Edge Cases", e ? e.earned : 0, e?.total || summary.edge?.weight || 40, e?.passed || 0, e?.count || 0);
    setTierCard(dom.sandboxTierStress, "Giới hạn lớn (Stress)", s ? s.earned : 0, s?.total || summary.stress?.weight || 30, s?.passed || 0, s?.count || 0);
  }

  function renderSandboxSection(d, judgeMeta) {
    if (!d || !d.has_judge) {
      dom.sectionSandbox.classList.add("hidden");
      return;
    }

    dom.sectionSandbox.classList.remove("hidden");
    dom.sandboxEngineBadge.textContent =
      state.mode === "api" ? "Local g++ / Python" : "Web Sandbox (Pyodide / Wandbox)";

    dom.sandboxLang.value = state.sandboxLang;
    const draft = getCodeDraft(d.display_id, state.sandboxLang);
    dom.sandboxCode.value =
      draft || (window.PTITSandbox ? window.PTITSandbox.getStarterCode(state.sandboxLang, d.display_id) : "");

    updateSandboxMilestoneUI(d, state.lastRunResult?.tier_scores || null);

    if (!state.lastRunResult) {
      dom.sandboxResultArea.classList.add("hidden");
      dom.sandboxVerdictBanner.innerHTML = "";
      dom.sandboxCeBox.classList.add("hidden");
      dom.sandboxDiagnosis.innerHTML = "";
      dom.sandboxTestsList.innerHTML = "";
    }
    if (judgeMeta && judgeMeta.has_judge) {
      const basicW = judgeMeta.tier_summary?.basic?.weight || 30;
      const totalC = judgeMeta.test_count || 10;
      dom.btnSandboxSample.textContent = `Chạy thử Cơ bản (${basicW}%)`;
      dom.btnSandboxRun.textContent = `Chấm toàn bộ (${totalC} test phân tầng)`;
    }
  }

  function setSandboxBusy(busy, message = "") {
    state.sandboxRunning = busy;
    dom.btnSandboxSample.disabled = busy;
    dom.btnSandboxRun.disabled = busy;
    dom.sandboxLang.disabled = busy;
    if (busy) {
      dom.sandboxRunStatus.classList.remove("hidden");
      dom.sandboxRunStatus.innerHTML = `<span class="sandbox-spinner"></span><span>${escapeHtml(message || "Đang chấm...")}</span>`;
    } else {
      dom.sandboxRunStatus.classList.add("hidden");
      dom.sandboxRunStatus.innerHTML = "";
    }
  }

  function renderSandboxResults(res) {
    dom.sandboxResultArea.classList.remove("hidden");

    const v = res.overall_verdict || "WA";
    const verdictLabels = {
      AC: "AC — Đạt 100%",
      PAC: "PAC — Đạt một phần",
      WA: "WA — Sai kết quả",
      TLE: "TLE — Quá thời gian",
      RE: "RE — Lỗi thực thi",
      CE: "CE — Lỗi biên dịch",
    };
    const scoreDenom = res.mode === "sample" ? res.total_weight || 30 : 100;
    const milestone = res.diagnosis?.milestone || "";

    dom.sandboxVerdictBanner.className = `sandbox-verdict-banner v-${escapeHtml(v)}`;
    dom.sandboxVerdictBanner.innerHTML = `
      <div class="verdict-main-left">
        <span class="verdict-pill v-${escapeHtml(v)}">${escapeHtml(verdictLabels[v] || v)}</span>
        <span class="verdict-score-big">${escapeHtml(res.score)} / ${escapeHtml(scoreDenom)} điểm</span>
        <span class="verdict-meta-sub">${escapeHtml(res.passed_count)}/${escapeHtml(res.total_count)} test AC · Max ${escapeHtml(res.max_time_ms)} ms</span>
      </div>
      ${milestone ? `<span class="verdict-milestone-chip">${escapeHtml(milestone)}</span>` : ""}
    `;

    if (res.compile_error) {
      dom.sandboxCeBox.classList.remove("hidden");
      dom.sandboxCeBox.innerHTML = `
        <div class="sandbox-ce-title">Chi tiết lỗi biên dịch / cú pháp</div>
        <pre class="sandbox-ce-pre">${escapeHtml(res.compile_error)}</pre>
      `;
    } else {
      dom.sandboxCeBox.classList.add("hidden");
      dom.sandboxCeBox.innerHTML = "";
    }

    // 2-column Coaching Diagnosis
    const solved = res.diagnosis?.solved_capabilities || [];
    const steps = res.diagnosis?.next_steps || [];

    const solvedHtml = solved.length
      ? `<ul class="diag-list">${solved
          .map(
            (item) => `
          <li class="diag-item${item.category === "tier" ? " is-tier" : ""}">
            <div class="diag-item-title">✓ ${escapeHtml(item.title)}</div>
            ${item.detail ? `<div class="diag-item-desc">${escapeHtml(item.detail)}</div>` : ""}
          </li>`
          )
          .join("")}</ul>`
      : `<div class="diag-item"><div class="diag-item-desc">Chưa vượt qua test nào ở lượt chạy này. Bắt đầu từ test Cơ bản #1 để kiểm tra đọc Input &amp; định dạng Output.</div></div>`;

    const stepsHtml = steps
      .map((st) => {
        const failedHtml =
          Array.isArray(st.failed_cases) && st.failed_cases.length
            ? `<div class="step-failed-list">${st.failed_cases
                .map(
                  (fc) => `
                <div class="step-failed-item">
                  <div class="step-failed-top">
                    <span>Test #${escapeHtml(fc.id)}: ${escapeHtml(fc.label)}</span>
                    <span class="test-verdict-chip v-${escapeHtml(fc.verdict)}">${escapeHtml(fc.verdict)}</span>
                  </div>
                  ${fc.case_desc ? `<div class="diag-item-desc">${escapeHtml(fc.case_desc)}</div>` : ""}
                  ${fc.thinking_nudge ? `<div class="step-failed-nudge">→ Gợi ý tư duy: ${escapeHtml(fc.thinking_nudge)}</div>` : ""}
                  ${fc.diff_note ? `<div class="step-failed-diff">${escapeHtml(fc.diff_note)}</div>` : ""}
                </div>`
                )
                .join("")}</div>`
            : "";

        return `
          <div class="step-block sev-${escapeHtml(st.severity || "warn")}">
            <div class="step-title">${escapeHtml(st.title)}</div>
            ${st.summary ? `<div class="step-summary">${escapeHtml(st.summary)}</div>` : ""}
            ${st.hint ? `<div class="step-hint"><strong>Định hướng:</strong> ${escapeHtml(st.hint)}</div>` : ""}
            ${failedHtml}
          </div>
        `;
      })
      .join("");

    dom.sandboxDiagnosis.innerHTML = `
      <div class="diag-card diag-solved">
        <div class="diag-card-title">Đã giải quyết được (${solved.length})</div>
        ${solvedHtml}
      </div>
      <div class="diag-card diag-next">
        <div class="diag-card-title">Cần cải thiện &amp; Định hướng tư duy</div>
        ${stepsHtml}
      </div>
    `;

    // Detailed test rows (expandable)
    const tierNames = { basic: "Cơ bản", edge: "Edge", stress: "Stress" };
    dom.sandboxTestsList.innerHTML = "";
    for (const t of res.tests || []) {
      const row = document.createElement("div");
      row.className = "test-row";

      const headBtn = document.createElement("button");
      headBtn.type = "button";
      headBtn.className = "test-row-head";
      headBtn.innerHTML = `
        <div class="test-row-left">
          <span class="tier-chip t-${escapeHtml(t.tier)}">${escapeHtml(tierNames[t.tier] || t.tier)}</span>
          <strong>#${escapeHtml(t.id)} ${escapeHtml(t.label)}</strong>
        </div>
        <div class="test-row-right">
          <span>${t.passed ? `+${t.earned}` : "0"}/${t.weight}đ</span>
          <span>${escapeHtml(t.time_ms)} ms</span>
          <span class="test-verdict-chip v-${escapeHtml(t.verdict)}">${escapeHtml(t.verdict)}</span>
        </div>
      `;

      const body = document.createElement("div");
      body.className = "test-row-body hidden";
      let bodyParts = [];
      if (t.case_desc) {
        bodyParts.push(`<div><strong>Mục tiêu kiểm thử:</strong> ${escapeHtml(t.case_desc)}</div>`);
      }
      if (!t.passed && t.diff_note) {
        bodyParts.push(`<div><strong>Chẩn đoán:</strong> ${escapeHtml(t.diff_note)}</div>`);
      }
      if (!t.passed && t.thinking_nudge) {
        bodyParts.push(`<div class="step-failed-nudge"><strong>Gợi ý tư duy:</strong> ${escapeHtml(t.thinking_nudge)}</div>`);
      }
      if (t.stderr) {
        bodyParts.push(
          `<div class="test-io-box"><div class="test-io-label">Stderr / Runtime Error</div><pre class="test-io-pre">${escapeHtml(t.stderr)}</pre></div>`
        );
      }
      if (t.show_io && t.input_preview != null) {
        bodyParts.push(`
          <div class="test-io-grid">
            <div class="test-io-box">
              <div class="test-io-label">Input</div>
              <pre class="test-io-pre">${escapeHtml(t.input_preview)}</pre>
            </div>
            <div class="test-io-box">
              <div class="test-io-label">Expected Output</div>
              <pre class="test-io-pre">${escapeHtml(t.expected_preview ?? "")}</pre>
            </div>
            <div class="test-io-box">
              <div class="test-io-label">Your Output</div>
              <pre class="test-io-pre">${escapeHtml(t.actual_preview ?? "")}</pre>
            </div>
          </div>
        `);
      } else if (!t.show_io) {
        bodyParts.push(
          `<div class="diag-item-desc"><em>Test ẩn dữ liệu I/O (Edge/Stress) — dựa vào mục tiêu kiểm thử và gợi ý tư duy ở trên để tự phân tích trường hợp biên.</em></div>`
        );
      }
      body.innerHTML = bodyParts.join("");

      headBtn.addEventListener("click", () => {
        body.classList.toggle("hidden");
      });

      row.appendChild(headBtn);
      row.appendChild(body);
      dom.sandboxTestsList.appendChild(row);
    }
  }

  async function handleSandboxRun(runMode) {
    if (!state.activeDetail || !state.activeDetail.has_judge || state.sandboxRunning) return;
    if (!window.PTITSandbox) {
      showToast("Chưa nạp được động cơ Sandbox", "", "error");
      return;
    }

    const d = state.activeDetail;
    const code = dom.sandboxCode.value;
    if (!code || !code.trim()) {
      showToast("Vui lòng nhập mã nguồn trước khi chấm", "", "error");
      dom.sandboxCode.focus();
      return;
    }

    saveCodeDraft(d.display_id, state.sandboxLang, code);
    setSandboxBusy(true, runMode === "sample" ? "Đang chạy thử Cơ bản..." : "Đang chấm toàn bộ...");

    try {
      const prevUnlocked = !isSpoilerLockedFor(d);
      const res = await window.PTITSandbox.runSubmission({
        mode: state.mode,
        displayId: d.display_id,
        language: state.sandboxLang,
        code,
        runMode,
        timeLimitMs: d.time_limit || 1000,
        judgeBundle: state.activeJudge,
        onProgress: (msg) => setSandboxBusy(true, msg),
      });

      state.lastRunResult = res;

      // Sync progress (API mode persists on server; static mode persists in localStorage)
      if (runMode === "full") {
        if (state.mode === "api") {
          const newBest = Number(res.best_score ?? Math.max(d.progress?.best_score || 0, res.score || 0));
          const newUnlock = Boolean(res.hint_unlocked || newBest >= 30);
          const newStatus = res.progress_status || d.progress?.status || "todo";

          d.best_score = newBest;
          d.hint_unlocked = newUnlock;
          d.progress = {
            ...(d.progress || {}),
            status: newStatus,
            best_score: newBest,
            hint_unlocked: newUnlock,
          };
          if (newUnlock && state.activeJudge) {
            if (res.reference_code) state.activeJudge.reference_code = res.reference_code;
            if (res.edge_case_checklist?.length) state.activeJudge.edge_case_checklist = res.edge_case_checklist;
            if (res.optimization_roadmap) state.activeJudge.optimization_roadmap = res.optimization_roadmap;
            state.activeJudge.hint_unlocked = true;
            state.activeJudge.best_score = newBest;
          }
          const row = state.problems.find((p) => p.display_id === d.display_id);
          if (row) {
            row.status = newStatus;
            row.best_score = newBest;
            row.hint_unlocked = newUnlock;
          }
          if (window.PTITSprint) window.PTITSprint.recordDoneStatus(d.display_id, newStatus);
          updateStatusUI(newStatus);
          await loadMeta();
          renderCatalog();
          if (state.drawerOpen) renderQuickDrawer();
        } else {
          const cur = getStaticProgressFor(d.display_id);
          const newBest = Math.max(cur.best_score || 0, Number(res.score || 0));
          const newUnlock = Boolean(cur.hint_unlocked || res.score >= 30 || newBest >= 30);
          let newStatus = cur.status;
          if (res.score >= 100) newStatus = "done";
          else if (res.score > 0 && cur.status === "todo") newStatus = "doing";

          await saveProgress({
            status: newStatus,
            best_score: newBest,
            hint_unlocked: newUnlock,
          });
        }

        const nowUnlocked = !isSpoilerLockedFor(d);
        if (!prevUnlocked && nowUnlocked) {
          showToast("Đã mở khóa Gợi ý tối ưu!", `Đạt ${res.score}% điểm (≥ 30%)`, "success");
        } else if (res.score >= 100) {
          showToast(`Chúc mừng ${d.display_id}: 100% AC!`, "Vượt qua đủ 3 tầng kiểm thử", "success");
        }
      }

      updateSandboxMilestoneUI(d, res.tier_scores);
      renderSandboxResults(res);
      renderSpoiler(d);
    } catch (err) {
      showToast("Lỗi khi chạy Sandbox", err.message || String(err), "error");
    } finally {
      setSandboxBusy(false);
    }
  }

  async function unlockSpoilerManually() {
    if (!state.activeDetail) return;
    const ok = window.confirm(
      "Mở khóa thủ công hộp Tư duy & Hướng solve tối ưu cho bài này trước khi đạt 30% điểm?"
    );
    if (!ok) return;
    try {
      await saveProgress({ hint_unlocked: true });
      if (state.mode === "api" && window.PTITSandbox) {
        state.activeJudge = await window.PTITSandbox.loadJudgeBundle(
          "api",
          state.activeDetail.display_id,
          true
        );
      }
      updateSandboxMilestoneUI(state.activeDetail, state.lastRunResult?.tier_scores || null);
      renderSpoiler(state.activeDetail);
      setSpoilerState(true);
      showToast("Đã mở khóa gợi ý tối ưu", state.activeDetail.display_id, "info");
    } catch (err) {
      showToast("Không thể mở khóa", err.message, "error");
    }
  }

  function renderSpoiler(d) {
    setSpoilerState(false);
    const a = d.analysis;
    const judge = state.activeJudge;
    const locked = isSpoilerLockedFor(d);
    const best = Number(d.progress?.best_score ?? d.best_score ?? 0);

    dom.sectionSolution.classList.toggle("is-locked", locked);
    dom.sectionSolution.classList.toggle("is-unlocked", !locked && Boolean(d.has_judge && d.oj_visible === false));

    if (locked) {
      const pctToUnlock = Math.min(100, Math.round((best / 30) * 100));
      dom.spoilerHeading.textContent = "🔒 Tư duy & Hướng solve tối ưu (Đang khóa)";
      dom.spoilerSubtitle.textContent = `Đạt tối thiểu 30% điểm (vượt nhóm Cơ bản) để mở khóa — Hiện tại: ${best}% / 30%`;
      dom.spoilerBtnLabel.textContent = `Bước 1 (${best}/30%)`;

      const bfHint = judge?.bruteforce_hint || "Hãy đọc kỹ yêu cầu đầu vào/đầu ra và thử viết lời giải thẳng (bruteforce) để vượt qua 3 test Cơ bản trước.";
      dom.spoilerBody.innerHTML = `
        <div class="lock-box">
          <div class="lock-progress-row">
            <div class="lock-progress-track">
              <div class="lock-progress-fill" style="width:${pctToUnlock}%"></div>
            </div>
            <span class="lock-progress-label">${best}% / 30%</span>
          </div>
          <div class="bruteforce-callout">
            <strong>Gợi ý Bước 1 — Định hướng Bruteforce ăn mốc 30%</strong>
            ${escapeHtml(bfHint)}
          </div>
          <div class="manual-unlock-row">
            <span>Gợi ý tối ưu, checklist Edge Cases &amp; lời giải tham khảo sẽ tự mở ngay khi đạt ≥ 30% điểm.</span>
            <button type="button" class="ghost-btn" id="btn-manual-unlock">Mở khóa thủ công</button>
          </div>
        </div>
      `;
      $("btn-manual-unlock")?.addEventListener("click", unlockSpoilerManually);
      renderMathIn(dom.spoilerBody);
      return;
    }

    if (!a) {
      dom.spoilerHeading.textContent = "Tư duy & Hướng solve cơ bản";
      dom.spoilerSubtitle.textContent = "Chưa có phân tích tư duy cho bài này.";
      dom.spoilerBody.innerHTML = `<div class="sol-text">Dữ liệu phân tích chưa được cập nhật.</div>`;
      return;
    }

    const isUnlockedSandbox = Boolean(d.has_judge && d.oj_visible === false);
    dom.spoilerHeading.textContent = isUnlockedSandbox
      ? "🔓 Tư duy & Hướng solve tối ưu"
      : "Tư duy & Hướng solve cơ bản";
    dom.spoilerSubtitle.textContent = isUnlockedSandbox
      ? `Đã mở khóa (Điểm cao nhất: ${best}%) — Nhấn để xem hướng tối ưu, Checklist Edge Cases & Lời giải tham khảo`
      : "Mặc định ẩn để bạn tự suy nghĩ trước — nhấn để mở";

    const checklist = Array.isArray(judge?.edge_case_checklist) ? judge.edge_case_checklist : [];
    const optRoadmap = judge?.optimization_roadmap || "";
    const refCode = judge?.reference_code || "";
    const refLang = judge?.reference_lang || "python3";

    const roadmapHtml = optRoadmap
      ? `<div class="sol-section-label">Lộ trình tối ưu lên 100%</div><div class="sol-text">${escapeHtml(optRoadmap)}</div>`
      : "";

    const checklistHtml = checklist.length
      ? `<div class="sol-section-label">Checklist Edge Cases đặc biệt của bài (${checklist.length})</div>
         <ul class="edge-checklist">${checklist.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`
      : "";

    const refCodeHtml = refCode
      ? `<div class="ref-code-block">
           <div class="ref-code-head">
             <span>Lời giải tham khảo (${escapeHtml(refLang === "python3" ? "Python 3" : refLang)})</span>
             <div style="display:flex;gap:6px">
               <button type="button" class="copy-mini-btn" id="btn-toggle-ref-code">${state.refCodeOpen ? "Ẩn code" : "Xem lời giải tham khảo"}</button>
               <button type="button" class="copy-mini-btn" id="btn-copy-ref-code">Copy</button>
             </div>
           </div>
           <pre class="ref-code-pre${state.refCodeOpen ? "" : " hidden"}" id="ref-code-pre">${escapeHtml(refCode)}</pre>
         </div>`
      : "";

    dom.spoilerBody.innerHTML = `
      <div class="sol-meta-row">
        <div class="sol-meta-item">
          <div class="sol-meta-label">Nhóm chủ đề</div>
          <div class="sol-meta-val">${escapeHtml(a.main_topic || "—")}</div>
        </div>
        <div class="sol-meta-item">
          <div class="sol-meta-label">Dạng tư duy</div>
          <div class="sol-meta-val">${escapeHtml(a.core_pattern || "—")}</div>
        </div>
        <div class="sol-meta-item">
          <div class="sol-meta-label">Độ phức tạp</div>
          <div class="sol-meta-val mono">${escapeHtml(a.complexity || "—")}</div>
        </div>
      </div>
      <div class="sol-section-label">${isUnlockedSandbox ? "Hướng solve tối ưu" : "Hướng solve cơ bản"}</div>
      <div class="sol-text" id="spoiler-sol-text">${escapeHtml(a.basic_solution || "Chưa có hướng dẫn.")}</div>
      ${roadmapHtml}
      ${checklistHtml}
      ${
        a.pitfalls && a.pitfalls.trim()
          ? `<div class="pitfall-callout" id="spoiler-pitfall"><strong>Lưu ý / Bẫy hay gặp</strong>${escapeHtml(a.pitfalls)}</div>`
          : ""
      }
      ${refCodeHtml}
    `;

    $("btn-toggle-ref-code")?.addEventListener("click", () => {
      state.refCodeOpen = !state.refCodeOpen;
      const pre = $("ref-code-pre");
      const btn = $("btn-toggle-ref-code");
      if (pre) pre.classList.toggle("hidden", !state.refCodeOpen);
      if (btn) btn.textContent = state.refCodeOpen ? "Ẩn code" : "Xem lời giải tham khảo";
    });
    $("btn-copy-ref-code")?.addEventListener("click", () => {
      copyToClipboard(refCode, "Đã copy lời giải tham khảo");
    });

    renderMathIn(dom.spoilerBody);
  }

  function setSpoilerState(open) {
    state.spoilerOpen = open;
    dom.spoilerBody.classList.toggle("hidden", !open);
    dom.spoilerToggle.setAttribute("aria-expanded", open ? "true" : "false");
    const locked = isSpoilerLockedFor(state.activeDetail);
    if (locked) {
      const best = Number(state.activeDetail?.progress?.best_score ?? state.activeDetail?.best_score ?? 0);
      dom.spoilerBtnLabel.textContent = open ? "Thu gọn" : `Bước 1 (${best}/30%)`;
    } else {
      dom.spoilerBtnLabel.textContent = open ? "Ẩn gợi ý" : "Hiện gợi ý";
    }
  }

  function renderRelated(list) {
    dom.detailRelated.innerHTML = "";
    if (!list.length) {
      dom.sectionRelated.classList.add("hidden");
      return;
    }
    dom.sectionRelated.classList.remove("hidden");

    const labelMap = { duplicate: "Trùng đề", cluster: "Cùng cụm", pattern: "Cùng dạng" };
    for (const r of list) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "related-item";
      btn.innerHTML = `
        <div class="related-top">
          <span class="related-id">${escapeHtml(r.display_id)}</span>
          <span class="rel-tag ${escapeHtml(r.relation)}">${labelMap[r.relation] || r.relation}</span>
        </div>
        <div class="related-title" title="${escapeHtml(r.title)}">${escapeHtml(r.title)}</div>
      `;
      btn.addEventListener("click", () => openProblem(r.display_id));
      dom.detailRelated.appendChild(btn);
    }
  }

  // -------------------------------------------------------------------------
  // Progress Saving (Local API + Static localStorage)
  // -------------------------------------------------------------------------
  function updateStatusUI(status) {
    dom.statusSegmented.querySelectorAll(".seg-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.status === status);
    });
  }

  function updateBookmarkUI(bookmarked) {
    dom.btnBookmark.classList.toggle("active", bookmarked);
    dom.btnBookmark.setAttribute("aria-pressed", bookmarked ? "true" : "false");
    dom.btnBookmark.textContent = bookmarked ? "★" : "☆";
  }

  async function saveProgress(patch) {
    if (!state.activeId) return;
    const displayId = state.activeId;
    let saved;

    if (state.mode === "api") {
      saved = await apiFetch(`./api/progress/${encodeURIComponent(displayId)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
    } else {
      const cur = getStaticProgressFor(displayId);
      const nextBest =
        patch.best_score !== undefined
          ? Math.max(0, Math.min(100, Number(patch.best_score) || 0))
          : cur.best_score;
      const nextUnlock =
        patch.hint_unlocked !== undefined
          ? Boolean(patch.hint_unlocked || nextBest >= 30)
          : Boolean(cur.hint_unlocked || nextBest >= 30);
      const next = {
        status: patch.status !== undefined && VALID_STATUSES.has(patch.status) ? patch.status : cur.status,
        bookmarked: patch.bookmarked !== undefined ? Boolean(patch.bookmarked) : cur.bookmarked,
        notes: patch.notes !== undefined ? String(patch.notes) : cur.notes,
        best_score: nextBest,
        hint_unlocked: nextUnlock,
        updated_at: new Date().toISOString(),
      };
      const map = { ...state.staticProgress };
      if (
        next.status === "todo" &&
        !next.bookmarked &&
        !next.notes.trim() &&
        !next.best_score &&
        !next.hint_unlocked
      ) {
        delete map[displayId];
      } else {
        map[displayId] = next;
      }
      saveLocalProgressMap(map);
      saved = next;
    }

    if (state.activeDetail && state.activeDetail.display_id === displayId) {
      state.activeDetail.progress = saved;
      state.activeDetail.best_score = Number(saved.best_score || 0);
      state.activeDetail.hint_unlocked = Boolean(saved.hint_unlocked || state.activeDetail.best_score >= 30);
    }
    const row = state.problems.find((p) => p.display_id === displayId);
    if (row) {
      row.status = saved.status;
      row.bookmarked = saved.bookmarked;
      row.has_notes = Boolean(saved.notes && saved.notes.trim());
      row.best_score = Number(saved.best_score || 0);
      row.hint_unlocked = Boolean(saved.hint_unlocked || row.best_score >= 30);
    }
    if (patch.status !== undefined && window.PTITSprint) {
      window.PTITSprint.recordDoneStatus(displayId, saved.status);
    }
    updateStatusUI(saved.status);
    updateBookmarkUI(saved.bookmarked);
    await loadMeta();
    renderCatalog();
    if (state.drawerOpen) renderQuickDrawer();
  }

  // -------------------------------------------------------------------------
  // Backup Export / Import JSON
  // -------------------------------------------------------------------------
  async function exportProgressJson() {
    let entries = {};
    if (state.mode === "api") {
      const res = await apiFetch("./api/problems?visibility=all&sort=display_id");
      for (const p of res.items || []) {
        if (p.status !== "todo" || p.bookmarked || p.has_notes || p.best_score > 0 || p.hint_unlocked) {
          const d = await apiFetch(`./api/problems/${encodeURIComponent(p.display_id)}`);
          entries[p.display_id] = d.progress;
        }
      }
    } else {
      entries = { ...state.staticProgress };
    }

    const exportPayload = {
      exported_at: new Date().toISOString(),
      progress: entries,
    };
    if (window.PTITSprint) {
      exportPayload.sprint = window.PTITSprint.exportConfig();
    }
    const blob = new Blob(
      [JSON.stringify(exportPayload, null, 2)],
      { type: "application/json" }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ptit-oj-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Đã xuất file sao lưu tiến độ", `${Object.keys(entries).length} bài`, "success");
  }

  async function importProgressJson(file) {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const map = parsed?.progress && typeof parsed.progress === "object" ? parsed.progress : parsed;
      if (!map || typeof map !== "object") throw new Error("Định dạng JSON không hợp lệ");

      let count = 0;
      if (state.mode === "api") {
        for (const [did, val] of Object.entries(map)) {
          if (!val || typeof val !== "object") continue;
          await apiFetch(`./api/progress/${encodeURIComponent(did)}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              status: VALID_STATUSES.has(val.status) ? val.status : "todo",
              bookmarked: Boolean(val.bookmarked),
              notes: typeof val.notes === "string" ? val.notes : "",
              best_score: Number.isFinite(Number(val.best_score))
                ? Math.max(0, Math.min(100, Math.round(Number(val.best_score))))
                : 0,
              hint_unlocked: Boolean(val.hint_unlocked || Number(val.best_score || 0) >= 30),
            }),
          });
          count++;
        }
      } else {
        const nextMap = { ...state.staticProgress };
        for (const [did, val] of Object.entries(map)) {
          if (!val || typeof val !== "object") continue;
          const bScore = Number.isFinite(Number(val.best_score))
            ? Math.max(0, Math.min(100, Math.round(Number(val.best_score))))
            : 0;
          nextMap[did] = {
            status: VALID_STATUSES.has(val.status) ? val.status : "todo",
            bookmarked: Boolean(val.bookmarked),
            notes: typeof val.notes === "string" ? val.notes : "",
            best_score: bScore,
            hint_unlocked: Boolean(val.hint_unlocked || bScore >= 30),
            updated_at: val.updated_at || new Date().toISOString(),
          };
          count++;
        }
        saveLocalProgressMap(nextMap);
      }

      if (parsed?.sprint && window.PTITSprint) {
        window.PTITSprint.importConfig(parsed.sprint);
      }

      await loadMeta();
      await loadProblems();
      if (state.activeId && state.page === "reader") openProblem(state.activeId, false);
      dom.backupModal.classList.add("hidden");
      showToast("Khôi phục tiến độ thành công", `${count} bài đã cập nhật`, "success");
    } catch (err) {
      showToast("Lỗi nhập file JSON", err.message, "error");
    }
  }

  // -------------------------------------------------------------------------
  // Theme & Event Bindings
  // -------------------------------------------------------------------------
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("ptit_theme", theme);
    dom.iconSun.classList.toggle("hidden", theme !== "dark");
    dom.iconMoon.classList.toggle("hidden", theme === "dark");
  }

  function resetAllFilters() {
    const keepVis = state.filters.visibility || "open";
    state.filters = {
      q: "",
      level: "",
      topic: "",
      pattern: "",
      tag: "",
      status: "",
      bookmarked: null,
      hide_duplicates: false,
      visibility: keepVis,
      sort: "level_asc",
    };
    dom.searchInput.value = "";
    dom.btnClearSearch.classList.add("hidden");
    dom.filterPattern.value = "";
    dom.filterTag.value = "";
    dom.filterStatus.value = "";
    dom.filterSort.value = "level_asc";
    dom.toggleHideDuplicates.checked = false;
    dom.levelPills.querySelectorAll(".lvl-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.level === "");
    });
    syncTopicChipsActive();
    updatePatternOptionsByTopic();
    loadProblems();
  }

  function bindEvents() {
    // Top navigation
    dom.btnHome.addEventListener("click", () => setPage("catalog"));
    dom.tabReader.addEventListener("click", () => {
      if (state.activeId) setPage("reader");
    });

    // Visibility segmented switch (open / hidden / all)
    dom.visSegmented.querySelectorAll(".vis-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const nextVis = btn.dataset.vis || "open";
        if (nextVis === state.filters.visibility) return;
        state.filters.visibility = nextVis;
        state.filters.topic = "";
        state.filters.pattern = "";
        state.openRoadmapTopics.clear();
        dom.visSegmented.querySelectorAll(".vis-btn").forEach((b) => b.classList.toggle("active", b === btn));
        await loadMeta();
        await loadProblems();
      });
    });

    // Theme
    dom.btnTheme.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") || "dark";
      applyTheme(cur === "dark" ? "light" : "dark");
    });

    // Catalog view switch
    dom.viewTable.addEventListener("click", () => setCatalogView("table"));
    dom.viewRoadmap.addEventListener("click", () => setCatalogView("roadmap"));

    // Search
    dom.searchInput.addEventListener("input", () => {
      const val = dom.searchInput.value;
      state.filters.q = val;
      dom.btnClearSearch.classList.toggle("hidden", !val);
      clearTimeout(state.searchTimer);
      state.searchTimer = setTimeout(loadProblems, 140);
    });
    dom.btnClearSearch.addEventListener("click", () => {
      dom.searchInput.value = "";
      state.filters.q = "";
      dom.btnClearSearch.classList.add("hidden");
      dom.searchInput.focus();
      loadProblems();
    });

    // Level tabs
    dom.levelPills.querySelectorAll(".lvl-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filters.level = btn.dataset.level || "";
        dom.levelPills.querySelectorAll(".lvl-tab").forEach((b) => b.classList.toggle("active", b === btn));
        loadProblems();
      });
    });

    // Secondary selects
    dom.filterPattern.addEventListener("change", () => {
      state.filters.pattern = dom.filterPattern.value;
      loadProblems();
    });
    dom.filterTag.addEventListener("change", () => {
      state.filters.tag = dom.filterTag.value;
      loadProblems();
    });
    dom.filterStatus.addEventListener("change", () => {
      const val = dom.filterStatus.value;
      if (val === "__bookmarked__") {
        state.filters.status = "";
        state.filters.bookmarked = true;
      } else {
        state.filters.status = val;
        state.filters.bookmarked = null;
      }
      loadProblems();
    });
    dom.filterSort.addEventListener("change", () => {
      state.filters.sort = dom.filterSort.value;
      loadProblems();
    });
    dom.toggleHideDuplicates.addEventListener("change", () => {
      state.filters.hide_duplicates = dom.toggleHideDuplicates.checked;
      loadProblems();
    });
    dom.btnResetFilters.addEventListener("click", resetAllFilters);

    // Reader toolbar
    dom.btnBackCatalog.addEventListener("click", () => setPage("catalog"));
    dom.btnEmptyBack.addEventListener("click", () => setPage("catalog"));
    dom.btnToggleDrawer.addEventListener("click", () => setDrawerOpen(!state.drawerOpen));
    dom.btnPrevProblem.addEventListener("click", () => stepProblem(-1));
    dom.btnNextProblem.addEventListener("click", () => stepProblem(1));

    dom.drawerSearch.addEventListener("input", () => {
      state.drawerQuery = dom.drawerSearch.value;
      renderQuickDrawer();
    });

    dom.statusSegmented.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => saveProgress({ status: btn.dataset.status }));
    });
    dom.btnBookmark.addEventListener("click", () => {
      const cur = Boolean(state.activeDetail?.progress?.bookmarked);
      saveProgress({ bookmarked: !cur });
    });

    dom.btnCopySubmitUrl.addEventListener("click", () => {
      if (state.activeDetail) {
        copyToClipboard(state.activeDetail.submit_url, `Đã copy link nộp bài ${state.activeDetail.display_id}`, true);
      }
    });
    dom.btnCopyDisplayId.addEventListener("click", () => {
      if (state.activeDetail) {
        copyToClipboard(state.activeDetail.display_id, `Đã copy mã bài ${state.activeDetail.display_id}`);
      }
    });

    // Breadcrumb clicks -> jump back to filtered catalog
    dom.detailTopicPill.addEventListener("click", () => {
      if (!state.activeDetail?.main_topic) return;
      state.filters.topic = state.activeDetail.main_topic;
      state.filters.pattern = "";
      syncTopicChipsActive();
      updatePatternOptionsByTopic();
      setPage("catalog");
      loadProblems();
    });
    dom.detailPatternPill.addEventListener("click", () => {
      if (!state.activeDetail?.core_pattern) return;
      state.filters.topic = state.activeDetail.main_topic || "";
      state.filters.pattern = state.activeDetail.core_pattern;
      syncTopicChipsActive();
      updatePatternOptionsByTopic();
      dom.filterPattern.value = state.filters.pattern;
      setPage("catalog");
      loadProblems();
    });

    // Spoiler toggle
    dom.spoilerToggle.addEventListener("click", () => setSpoilerState(!state.spoilerOpen));

    // Sandbox controls
    dom.sandboxLang.addEventListener("change", () => {
      if (state.activeDetail) {
        saveCodeDraft(state.activeDetail.display_id, state.sandboxLang, dom.sandboxCode.value);
      }
      state.sandboxLang = dom.sandboxLang.value || "cpp17";
      localStorage.setItem(STORAGE_LANG_KEY, state.sandboxLang);
      if (state.activeDetail) {
        const draft = getCodeDraft(state.activeDetail.display_id, state.sandboxLang);
        dom.sandboxCode.value =
          draft ||
          (window.PTITSandbox
            ? window.PTITSandbox.getStarterCode(state.sandboxLang, state.activeDetail.display_id)
            : "");
      }
    });

    dom.btnSandboxTemplate.addEventListener("click", () => {
      if (!state.activeDetail || !window.PTITSandbox) return;
      const tpl = window.PTITSandbox.getStarterCode(state.sandboxLang, state.activeDetail.display_id);
      dom.sandboxCode.value = tpl;
      saveCodeDraft(state.activeDetail.display_id, state.sandboxLang, tpl);
      showToast("Đã nạp khung code mẫu", state.sandboxLang.toUpperCase(), "info");
    });

    dom.btnSandboxClear.addEventListener("click", () => {
      dom.sandboxCode.value = "";
      if (state.activeDetail) {
        saveCodeDraft(state.activeDetail.display_id, state.sandboxLang, "");
      }
      dom.sandboxCode.focus();
    });

    dom.sandboxCode.addEventListener("input", () => {
      if (!state.activeDetail) return;
      const did = state.activeDetail.display_id;
      const lang = state.sandboxLang;
      clearTimeout(state.draftTimer);
      state.draftTimer = setTimeout(() => {
        saveCodeDraft(did, lang, dom.sandboxCode.value);
      }, 300);
    });

    // Tab inserts 4 spaces inside the code editor textarea only (no global shortcuts)
    dom.sandboxCode.addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        e.preventDefault();
        const el = dom.sandboxCode;
        const start = el.selectionStart;
        const end = el.selectionEnd;
        el.value = el.value.substring(0, start) + "    " + el.value.substring(end);
        el.selectionStart = el.selectionEnd = start + 4;
      }
    });

    dom.btnSandboxSample.addEventListener("click", () => handleSandboxRun("sample"));
    dom.btnSandboxRun.addEventListener("click", () => handleSandboxRun("full"));

    // Notes auto-save
    dom.detailNotes.addEventListener("input", () => {
      dom.notesSaveState.textContent = "Đang lưu...";
      clearTimeout(state.notesTimer);
      state.notesTimer = setTimeout(async () => {
        try {
          await saveProgress({ notes: dom.detailNotes.value });
          dom.notesSaveState.textContent = "Đã lưu";
        } catch (err) {
          dom.notesSaveState.textContent = "Lỗi lưu";
          showToast("Không lưu được ghi chú", err.message, "error");
        }
      }, 450);
    });

    // Backup & Shortcuts Modals
    dom.btnBackup.addEventListener("click", () => {
      dom.backupModeDesc.textContent =
        state.mode === "api"
          ? "Chế độ Local SQLite: Xuất hoặc nhập tiến độ làm bài dưới dạng file JSON."
          : "Chế độ trình duyệt (localStorage): Xuất file JSON để sao lưu hoặc chuyển tiến độ sang máy khác.";
      dom.backupModal.classList.remove("hidden");
    });
    dom.btnCloseBackup.addEventListener("click", () => dom.backupModal.classList.add("hidden"));
    dom.backupModal.addEventListener("click", (e) => {
      if (e.target === dom.backupModal) dom.backupModal.classList.add("hidden");
    });
    dom.btnExportProgress.addEventListener("click", exportProgressJson);
    dom.btnImportProgress.addEventListener("click", () => dom.importProgressFile.click());
    dom.importProgressFile.addEventListener("change", () => {
      const file = dom.importProgressFile.files?.[0];
      if (file) importProgressJson(file);
      dom.importProgressFile.value = "";
    });

    // Browser hash navigation
    window.addEventListener("hashchange", () => {
      const id = decodeURIComponent((window.location.hash || "").replace(/^#/, "")).trim();
      if (id) {
        if (id !== state.activeId || state.page !== "reader") openProblem(id, false);
      } else if (state.page !== "catalog") {
        setPage("catalog", false);
      }
    });
  }

  // -------------------------------------------------------------------------
  // Init
  // -------------------------------------------------------------------------
  async function init() {
    applyTheme(localStorage.getItem("ptit_theme") || "dark");
    setCatalogView(state.catalogView);
    bindEvents();

    if (window.PTITSprint) {
      window.PTITSprint.init({
        openProblem: (displayId) => openProblem(displayId),
        applyQuickFilter: (opts) => applySprintQuickFilter(opts),
        goToCatalog: () => setPage("catalog"),
      });
    }

    const hasApi = await detectBackendMode();
    if (hasApi) {
      state.mode = "api";
    } else {
      state.mode = "static";
      try {
        await loadStaticDataset();
      } catch (err) {
        dom.catalogContent.innerHTML = `<div class="empty-state">Lỗi tải dữ liệu tĩnh: ${escapeHtml(err.message)}</div>`;
        return;
      }
    }

    await loadMeta();
    await loadProblems();

    const hashId = decodeURIComponent((window.location.hash || "").replace(/^#/, "")).trim();
    if (hashId) {
      openProblem(hashId, false);
    } else {
      setPage("catalog", false);
    }
  }

  init();
})();
