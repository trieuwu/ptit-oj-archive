/* ==========================================================================
   PTIT OJ Study App — Dual-Mode SPA (Local FastAPI + Static GitHub Pages)
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_PROGRESS_KEY = "ptit_oj_user_progress_v1";
  const DEFAULT_PTIT_BASE_URL = "http://laptrinh.ptit.edu.vn";
  const LEVEL_ORDER = ["Beginner", "Easy", "Medium", "Hard"];
  const LEVEL_RANK_MAP = { Beginner: 1, Easy: 2, Medium: 3, Hard: 4 };
  const VALID_STATUSES = new Set(["todo", "doing", "done", "review"]);

  // -------------------------------------------------------------------------
  // State
  // -------------------------------------------------------------------------
  const state = {
    mode: "api", // "api" | "static"
    ptitBaseUrl: DEFAULT_PTIT_BASE_URL,
    staticDataset: [], // Full problem entries when running in Static / GitHub Pages mode
    staticById: new Map(), // lowercase display_id -> normalized problem object
    staticProgress: {}, // { [display_id]: { status, bookmarked, notes, updated_at } }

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
      sort: "level_asc",
    },
    viewMode: localStorage.getItem("ptit_view_mode") || "flat", // "flat" | "grouped"
    collapsedGroups: new Set(),
    spoilerOpen: false,
    notesTimer: null,
    searchTimer: null,
    detailReqSeq: 0,
  };

  // -------------------------------------------------------------------------
  // DOM References
  // -------------------------------------------------------------------------
  const $ = (id) => document.getElementById(id);

  const dom = {
    analysisStatusPill: $("analysis-status-pill"),
    modeBadge: $("mode-badge"),
    progressAcText: $("progress-ac-text"),
    progressBarFill: $("progress-bar-fill"),
    statDoing: $("stat-doing"),
    statReview: $("stat-review"),
    statBookmarked: $("stat-bookmarked"),
    duplicateCountBadge: $("duplicate-count-badge"),
    toggleHideDuplicates: $("toggle-hide-duplicates"),
    btnBackup: $("btn-backup"),
    btnRefresh: $("btn-refresh"),
    btnTheme: $("btn-theme"),
    themeIcon: $("theme-icon"),
    btnShortcuts: $("btn-shortcuts"),
    shortcutsModal: $("shortcuts-modal"),
    btnCloseShortcuts: $("btn-close-shortcuts"),
    backupModal: $("backup-modal"),
    btnCloseBackup: $("btn-close-backup"),
    backupModeDesc: $("backup-mode-desc"),
    btnExportProgress: $("btn-export-progress"),
    btnImportProgress: $("btn-import-progress"),
    importProgressFile: $("import-progress-file"),

    searchInput: $("search-input"),
    btnClearSearch: $("btn-clear-search"),
    levelPills: $("level-pills"),
    filterTopic: $("filter-topic"),
    filterPattern: $("filter-pattern"),
    filterTag: $("filter-tag"),
    filterStatus: $("filter-status"),
    filterSort: $("filter-sort"),
    resultCount: $("result-count"),
    btnResetFilters: $("btn-reset-filters"),
    viewFlat: $("view-flat"),
    viewGrouped: $("view-grouped"),
    problemList: $("problem-list"),

    detailEmpty: $("detail-empty"),
    detailContent: $("detail-content"),
    detailScrollBody: $("detail-scroll-body"),
    btnCopySubmitUrl: $("btn-copy-submit-url"),
    btnOpenSubmitUrl: $("btn-open-submit-url"),
    statusSegmented: $("status-segmented"),
    btnBookmark: $("btn-bookmark"),
    duplicateBanner: $("duplicate-banner"),
    btnCopyDisplayId: $("btn-copy-display-id"),
    detailDisplayId: $("detail-display-id"),
    detailLevelBadge: $("detail-level-badge"),
    detailOjDiff: $("detail-oj-diff"),
    detailTopicPill: $("detail-topic-pill"),
    detailPatternPill: $("detail-pattern-pill"),
    detailTitle: $("detail-title"),
    detailTimeLimit: $("detail-time-limit"),
    detailMemoryLimit: $("detail-memory-limit"),
    detailAcStats: $("detail-ac-stats"),
    detailUrlPreview: $("detail-url-preview"),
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

    spoilerToggle: $("spoiler-toggle"),
    spoilerSubtitle: $("spoiler-subtitle"),
    spoilerBtnLabel: $("spoiler-btn-label"),
    spoilerBody: $("spoiler-body"),

    sectionRelated: $("section-related"),
    detailRelated: $("detail-related"),
    detailNotes: $("detail-notes"),
    notesSaveState: $("notes-save-state"),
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
    el.innerHTML = `${escapeHtml(message)}${
      subtext ? `<span class="toast-sub">${escapeHtml(subtext)}</span>` : ""
    }`;
    dom.toastContainer.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "all 0.2s ease";
      setTimeout(() => el.remove(), 220);
    }, 2600);
  }

  async function copyToClipboard(text, toastTitle, showSubtext = false) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      showToast(toastTitle, showSubtext ? text : "", "success");
    } catch (err) {
      showToast("Không thể copy vào clipboard", String(err), "error");
    }
  }

  function renderMath(container) {
    if (!container || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(container, {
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

  function rewriteStaticImageHtml(html, baseUrl) {
    if (!html) return "";
    // Rewrite proxy or relative /public/upload/... directly to PTIT host in static mode
    let out = String(html).replace(
      /(<img\b[^>]*?\bsrc\s*=\s*)(["'])\/api\/image-proxy\?path=([^"'&]+)\2/gi,
      (_, prefix, q, encodedPath) => {
        const decoded = decodeURIComponent(encodedPath);
        const norm = decoded.startsWith("/") ? decoded : `/${decoded}`;
        return `${prefix}${q}${baseUrl}${norm}${q}`;
      }
    );
    out = out.replace(
      /(<img\b[^>]*?\bsrc\s*=\s*)(["'])(\/?public\/upload\/[^"']+)\2/gi,
      (_, prefix, q, path) => {
        const norm = path.startsWith("/") ? path : `/${path}`;
        return `${prefix}${q}${baseUrl}${norm}${q}`;
      }
    );
    return out;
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

  function statusLabel(st) {
    switch (st) {
      case "doing": return "Đang làm";
      case "done": return "Đã AC";
      case "review": return "Cần ôn lại";
      default: return "Chưa làm";
    }
  }

  // -------------------------------------------------------------------------
  // Dual-Mode Detection & Static Dataset Engine
  // -------------------------------------------------------------------------
  async function detectBackendMode() {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2200);
    try {
      const resp = await fetch("./api/health", {
        signal: controller.signal,
        headers: { Accept: "application/json" },
        cache: "no-store",
      });
      if (!resp.ok) return false;
      const contentType = resp.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) return false;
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
      showToast("Không thể lưu vào trình duyệt (localStorage)", String(err), "error");
    }
  }

  function getStaticProgressFor(displayId) {
    const entry = state.staticProgress[displayId];
    return {
      status: entry && VALID_STATUSES.has(entry.status) ? entry.status : "todo",
      bookmarked: Boolean(entry && entry.bookmarked),
      notes: entry && typeof entry.notes === "string" ? entry.notes : "",
      updated_at: entry ? entry.updated_at || null : null,
    };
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

    const oldTags = Array.isArray(raw.old_tags)
      ? raw.old_tags
      : Array.isArray(analysis?.old_tags)
      ? analysis.old_tags
      : [];
    const newTags = Array.isArray(raw.new_tags)
      ? raw.new_tags
      : Array.isArray(analysis?.tags)
      ? analysis.tags
      : [];
    const effectiveTags =
      Array.isArray(raw.tags) && raw.tags.length
        ? raw.tags
        : analyzed && newTags.length
        ? newTags
        : oldTags;

    const accepted = Number(raw.accepted_number || 0);
    const totalSub = Number(raw.total_submission || 0);
    const acRate =
      typeof raw.ac_rate === "number"
        ? raw.ac_rate
        : totalSub > 0
        ? Math.round((accepted / totalSub) * 1000) / 10
        : 0;

    const normAnalysis = analyzed
      ? {
          level,
          level_rank: levelRank,
          main_topic: mainTopic,
          core_pattern: corePattern,
          tags: newTags,
          old_tags: oldTags,
          basic_solution: basicSolution,
          complexity,
          pitfalls,
          cluster_key: clusterKey,
          cluster_name: clusterName,
          is_duplicate_of: isDupOf,
          updated_at: analysis?.updated_at ?? null,
        }
      : null;

    const searchRaw = [
      displayId,
      raw.title || "",
      mainTopic || "",
      corePattern || "",
      basicSolution || "",
      clusterName || "",
      newTags.join(" "),
      oldTags.join(" "),
      effectiveTags.join(" "),
    ]
      .join(" ")
      .toLowerCase();

    return {
      id: raw.id,
      display_id: displayId,
      title: raw.title || "",
      difficulty: raw.difficulty || "",
      time_limit: raw.time_limit ?? null,
      memory_limit: raw.memory_limit ?? null,
      description: rewriteStaticImageHtml(raw.description || "", baseUrl),
      input_description: rewriteStaticImageHtml(raw.input_description || "", baseUrl),
      output_description: rewriteStaticImageHtml(raw.output_description || "", baseUrl),
      hint: rewriteStaticImageHtml(raw.hint || "", baseUrl),
      samples: Array.isArray(raw.samples) ? raw.samples : [],
      tags: effectiveTags,
      new_tags: newTags,
      old_tags: oldTags,
      total_submission: totalSub,
      accepted_number: accepted,
      ac_rate: acRate,
      submit_url: raw.submit_url || `${baseUrl}/problem/${displayId}`,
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
      duplicate_of_info: raw.duplicate_of_info || null,
      analysis: normAnalysis,
      related_problems: Array.isArray(raw.related_problems) ? raw.related_problems : [],
      _searchRaw: searchRaw,
      _searchFold: stripAccents(searchRaw),
    };
  }

  async function loadStaticDataset(bustCache = false) {
    const url = bustCache ? `./data/problems.json?t=${Date.now()}` : "./data/problems.json";
    const payload = await apiFetch(url);
    const baseUrl = (payload.ptit_base_url || DEFAULT_PTIT_BASE_URL).replace(/\/+$/, "");
    state.ptitBaseUrl = baseUrl;

    const rawList = Array.isArray(payload) ? payload : payload.problems || [];
    const normalized = rawList.map((item) => normalizeStaticProblem(item, baseUrl));
    state.staticDataset = normalized;
    state.staticById = new Map(normalized.map((p) => [p.display_id.toLowerCase(), p]));
    state.staticProgress = loadLocalProgressMap();
  }

  function computeStaticMeta() {
    const rows = state.staticDataset;
    const totalProblems = rows.length;
    let analyzedProblems = 0;
    let duplicateCount = 0;
    let unclassifiedCount = 0;

    const levelCounts = new Map(LEVEL_ORDER.map((l) => [l, 0]));
    const topicCounts = new Map();
    const patternCounts = new Map();
    const tagCounts = new Map();
    const statusCounts = { todo: 0, doing: 0, done: 0, review: 0 };
    let bookmarkedCount = 0;

    for (const r of rows) {
      if (r.analyzed) analyzedProblems++;
      if (r.is_duplicate_of) duplicateCount++;

      if (r.level && levelCounts.has(r.level)) {
        levelCounts.set(r.level, levelCounts.get(r.level) + 1);
      } else {
        unclassifiedCount++;
      }

      if (r.main_topic) {
        topicCounts.set(r.main_topic, (topicCounts.get(r.main_topic) || 0) + 1);
      }

      if (r.core_pattern) {
        const key = `${r.core_pattern}\u0000${r.main_topic || ""}`;
        patternCounts.set(key, (patternCounts.get(key) || 0) + 1);
      }

      for (const t of r.tags) {
        tagCounts.set(t, (tagCounts.get(t) || 0) + 1);
      }

      const prog = getStaticProgressFor(r.display_id);
      statusCounts[prog.status] = (statusCounts[prog.status] || 0) + 1;
      if (prog.bookmarked) bookmarkedCount++;
    }

    const levels = LEVEL_ORDER.map((lvl) => ({
      name: lvl,
      rank: LEVEL_RANK_MAP[lvl],
      count: levelCounts.get(lvl) || 0,
    }));

    const topics = Array.from(topicCounts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

    const patterns = Array.from(patternCounts.entries())
      .map(([key, count]) => {
        const [name, topic] = key.split("\u0000");
        return { name, topic, count };
      })
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

    const tags = Array.from(tagCounts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

    return {
      total_problems: totalProblems,
      analyzed_problems: analyzedProblems,
      unclassified_count: unclassifiedCount,
      duplicate_count: duplicateCount,
      ptit_base_url: state.ptitBaseUrl,
      levels,
      topics,
      patterns,
      tags,
      progress: {
        ...statusCounts,
        bookmarked: bookmarkedCount,
      },
    };
  }

  function queryStaticProblems() {
    const f = state.filters;
    const levelSet = f.level
      ? new Set(f.level.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean))
      : null;
    const topicSet = f.topic
      ? new Set(f.topic.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean))
      : null;
    const patternQ = (f.pattern || "").trim().toLowerCase();
    const tagQ = (f.tag || "").trim().toLowerCase();
    const statusSet = f.status
      ? new Set(f.status.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean))
      : null;
    const qRaw = (f.q || "").trim().toLowerCase();
    const qFold = qRaw ? stripAccents(qRaw) : "";

    const matched = [];
    for (const r of state.staticDataset) {
      if (f.hide_duplicates && r.is_duplicate_of) continue;

      if (levelSet) {
        const lv = (r.level || "unclassified").toLowerCase();
        if (!levelSet.has(lv)) continue;
      }

      if (topicSet) {
        const tp = (r.main_topic || "").toLowerCase();
        if (!topicSet.has(tp)) continue;
      }

      if (patternQ && (r.core_pattern || "").toLowerCase() !== patternQ) continue;

      if (tagQ) {
        const allTags = [...r.tags, ...r.new_tags, ...r.old_tags];
        if (!allTags.some((t) => t.toLowerCase() === tagQ)) continue;
      }

      const prog = getStaticProgressFor(r.display_id);
      if (statusSet && !statusSet.has(prog.status)) continue;
      if (f.bookmarked === true && !prog.bookmarked) continue;

      if (qRaw) {
        if (!r._searchRaw.includes(qRaw) && !r._searchFold.includes(qFold)) continue;
      }

      matched.push({
        ...r,
        status: prog.status,
        bookmarked: prog.bookmarked,
        has_notes: Boolean(prog.notes.trim()),
      });
    }

    const sort = f.sort || "level_asc";
    const cmpStr = (a, b) => (a || "").toLowerCase().localeCompare((b || "").toLowerCase());

    matched.sort((a, b) => {
      if (sort === "level_desc") {
        if (a.analyzed !== b.analyzed) return a.analyzed ? -1 : 1;
        if (a.level_rank !== b.level_rank) return b.level_rank - a.level_rank;
        return cmpStr(a.main_topic || "zzz", b.main_topic || "zzz") || cmpStr(a.display_id, b.display_id);
      }
      if (sort === "display_id") {
        return cmpStr(a.display_id, b.display_id);
      }
      if (sort === "ac_rate_desc") {
        return (b.ac_rate - a.ac_rate) || (b.accepted_number - a.accepted_number) || cmpStr(a.display_id, b.display_id);
      }
      if (sort === "accepted_desc") {
        return (b.accepted_number - a.accepted_number) || (b.ac_rate - a.ac_rate) || cmpStr(a.display_id, b.display_id);
      }
      if (sort === "topic") {
        const ta = a.main_topic ? 0 : 1;
        const tb = b.main_topic ? 0 : 1;
        return (
          (ta - tb) ||
          cmpStr(a.main_topic || "zzz", b.main_topic || "zzz") ||
          cmpStr(a.core_pattern || "zzz", b.core_pattern || "zzz") ||
          (a.level_rank - b.level_rank) ||
          cmpStr(a.display_id, b.display_id)
        );
      }
      // default level_asc
      const ta = a.main_topic ? 0 : 1;
      const tb = b.main_topic ? 0 : 1;
      return (
        (a.level_rank - b.level_rank) ||
        (ta - tb) ||
        cmpStr(a.main_topic || "zzz", b.main_topic || "zzz") ||
        cmpStr(a.core_pattern || "zzz", b.core_pattern || "zzz") ||
        cmpStr(a.display_id, b.display_id)
      );
    });

    return {
      total: matched.length,
      total_all: state.staticDataset.length,
      items: matched,
    };
  }

  function getStaticProblemDetail(displayId) {
    const found = state.staticById.get(String(displayId).trim().toLowerCase());
    if (!found) {
      throw new Error(`Không tìm thấy bài '${displayId}'`);
    }
    const prog = getStaticProgressFor(found.display_id);

    // Refresh related problems statuses from localStorage; if dataset didn't precompute related, compute on the fly
    let related = [];
    if (found.related_problems && found.related_problems.length) {
      related = found.related_problems.map((rel) => ({
        ...rel,
        status: getStaticProgressFor(rel.display_id).status,
      }));
    } else {
      const seen = new Set([found.display_id]);
      const pushRel = (item, relation) => {
        if (related.length >= 12 || seen.has(item.display_id)) return;
        seen.add(item.display_id);
        related.push({
          display_id: item.display_id,
          title: item.title,
          level: item.level,
          core_pattern: item.core_pattern,
          cluster_name: item.cluster_name,
          is_duplicate_of: item.is_duplicate_of,
          status: getStaticProgressFor(item.display_id).status,
          relation,
        });
      };
      if (found.is_duplicate_of) {
        const target = state.staticById.get(found.is_duplicate_of.toLowerCase());
        if (target) pushRel(target, "duplicate");
      }
      for (const p of state.staticDataset) {
        if (p.is_duplicate_of && p.is_duplicate_of.toLowerCase() === found.display_id.toLowerCase()) {
          pushRel(p, "duplicate");
        }
      }
      if (found.cluster_key) {
        for (const p of state.staticDataset) {
          if (p.cluster_key === found.cluster_key) pushRel(p, "cluster");
        }
      }
      if (found.core_pattern) {
        for (const p of state.staticDataset) {
          if (p.core_pattern === found.core_pattern) pushRel(p, "pattern");
        }
      }
    }

    let dupInfo = found.duplicate_of_info;
    if (!dupInfo && found.is_duplicate_of) {
      const target = state.staticById.get(found.is_duplicate_of.toLowerCase());
      if (target) {
        dupInfo = {
          display_id: target.display_id,
          title: target.title,
          level: target.level,
          status: getStaticProgressFor(target.display_id).status,
        };
      }
    }

    return {
      ...found,
      duplicate_of_info: dupInfo,
      related_problems: related,
      progress: prog,
    };
  }

  function updateStaticProgress(displayId, patch) {
    const found = state.staticById.get(String(displayId).trim().toLowerCase());
    const canonicalId = found ? found.display_id : displayId;
    const prev = getStaticProgressFor(canonicalId);
    const next = {
      status: patch.status !== undefined && VALID_STATUSES.has(patch.status) ? patch.status : prev.status,
      bookmarked: patch.bookmarked !== undefined ? Boolean(patch.bookmarked) : prev.bookmarked,
      notes: patch.notes !== undefined ? String(patch.notes) : prev.notes,
      updated_at: new Date().toISOString(),
    };
    const nextMap = { ...state.staticProgress, [canonicalId]: next };
    saveLocalProgressMap(nextMap);
    return { display_id: canonicalId, ...next };
  }

  // -------------------------------------------------------------------------
  // Theme & View Mode
  // -------------------------------------------------------------------------
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("ptit_theme", theme);
    dom.themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
  }

  function initTheme() {
    const saved = localStorage.getItem("ptit_theme") || "dark";
    applyTheme(saved);
  }

  function applyViewMode(mode) {
    state.viewMode = mode;
    localStorage.setItem("ptit_view_mode", mode);
    dom.viewFlat.classList.toggle("active", mode === "flat");
    dom.viewGrouped.classList.toggle("active", mode === "grouped");
    renderProblemList();
  }

  function renderModeIndicator() {
    dom.modeBadge.classList.remove("hidden");
    if (state.mode === "api") {
      dom.modeBadge.textContent = "Local SQLite";
      dom.modeBadge.title = "Đang chạy máy chủ cục bộ — tiến độ lưu trực tiếp vào SQLite";
      dom.backupModeDesc.textContent =
        "Đang ở chế độ Local SQLite. Bạn vẫn có thể xuất tiến độ ra file JSON để mang sang trình duyệt khác hoặc GitHub Pages.";
    } else {
      dom.modeBadge.textContent = "Static Web";
      dom.modeBadge.title = "Chế độ Web tĩnh — tiến độ lưu trên trình duyệt (localStorage), nên sao lưu định kỳ";
      dom.backupModeDesc.textContent =
        "Chế độ Web tĩnh lưu trạng thái & ghi chú trong trình duyệt hiện tại (localStorage). Hãy dùng nút Xuất / Nhập JSON để sao lưu hoặc chuyển máy.";
    }
  }

  // -------------------------------------------------------------------------
  // Data Loading: Meta & Problems (Dual-Mode)
  // -------------------------------------------------------------------------
  async function loadMeta() {
    if (state.mode === "api") {
      state.meta = await apiFetch("./api/meta");
    } else {
      state.meta = computeStaticMeta();
    }
    renderMeta();
  }

  function renderMeta() {
    const m = state.meta;
    if (!m) return;

    if (m.analyzed_problems >= m.total_problems && m.total_problems > 0) {
      dom.analysisStatusPill.textContent = `✓ Đã phân loại ${m.analyzed_problems}/${m.total_problems}`;
      dom.analysisStatusPill.classList.add("ready");
    } else if (m.analyzed_problems > 0) {
      dom.analysisStatusPill.textContent = `Đang cập nhật ${m.analyzed_problems}/${m.total_problems}`;
      dom.analysisStatusPill.classList.remove("ready");
    } else {
      dom.analysisStatusPill.textContent = `${m.total_problems} bài (chưa phân loại)`;
      dom.analysisStatusPill.classList.remove("ready");
    }

    const done = m.progress?.done || 0;
    const total = m.total_problems || 1;
    const pct = Math.min(100, Math.round((done / total) * 1000) / 10);
    dom.progressAcText.textContent = `${done} / ${m.total_problems} (${pct}%)`;
    dom.progressBarFill.style.width = `${pct}%`;
    dom.statDoing.textContent = `${m.progress?.doing || 0} đang làm`;
    dom.statReview.textContent = `${m.progress?.review || 0} ôn lại`;
    dom.statBookmarked.textContent = `★ ${m.progress?.bookmarked || 0}`;
    dom.duplicateCountBadge.textContent = String(m.duplicate_count || 0);

    const allCountEl = $("lvl-count-all");
    if (allCountEl) allCountEl.textContent = String(m.total_problems);
    for (const lv of m.levels || []) {
      const el = $(`lvl-count-${lv.name}`);
      if (el) el.textContent = String(lv.count);
    }

    const prevTopic = state.filters.topic;
    dom.filterTopic.innerHTML = `<option value="">Tất cả chủ đề (${(m.topics || []).length})</option>`;
    for (const tp of m.topics || []) {
      const opt = document.createElement("option");
      opt.value = tp.name;
      opt.textContent = `${tp.name} (${tp.count})`;
      dom.filterTopic.appendChild(opt);
    }
    dom.filterTopic.value = prevTopic;

    renderPatternOptions();

    const prevTag = state.filters.tag;
    dom.filterTag.innerHTML = `<option value="">Tất cả tag (${(m.tags || []).length})</option>`;
    for (const tg of m.tags || []) {
      const opt = document.createElement("option");
      opt.value = tg.name;
      opt.textContent = `${tg.name} (${tg.count})`;
      dom.filterTag.appendChild(opt);
    }
    dom.filterTag.value = prevTag;
  }

  function renderPatternOptions() {
    const m = state.meta;
    if (!m) return;
    const prevPattern = state.filters.pattern;
    const selectedTopic = state.filters.topic;
    const patterns = (m.patterns || []).filter(
      (p) => !selectedTopic || p.topic === selectedTopic
    );

    dom.filterPattern.innerHTML = `<option value="">Tất cả dạng tư duy (${patterns.length})</option>`;
    for (const pat of patterns) {
      const opt = document.createElement("option");
      opt.value = pat.name;
      opt.textContent = `${pat.name} (${pat.count})`;
      dom.filterPattern.appendChild(opt);
    }

    if (patterns.some((p) => p.name === prevPattern)) {
      dom.filterPattern.value = prevPattern;
    } else {
      state.filters.pattern = "";
      dom.filterPattern.value = "";
    }
  }

  function buildProblemsQuery() {
    const params = new URLSearchParams();
    const f = state.filters;
    if (f.q) params.set("q", f.q);
    if (f.level) params.set("level", f.level);
    if (f.topic) params.set("topic", f.topic);
    if (f.pattern) params.set("pattern", f.pattern);
    if (f.tag) params.set("tag", f.tag);
    if (f.status) params.set("status", f.status);
    if (f.bookmarked === true) params.set("bookmarked", "true");
    if (f.hide_duplicates) params.set("hide_duplicates", "true");
    if (f.sort) params.set("sort", f.sort);
    return params.toString();
  }

  function hasActiveFilters() {
    const f = state.filters;
    return Boolean(
      f.q || f.level || f.topic || f.pattern || f.tag || f.status || f.bookmarked || f.hide_duplicates
    );
  }

  async function loadProblems() {
    let data;
    if (state.mode === "api") {
      const qs = buildProblemsQuery();
      data = await apiFetch(`./api/problems${qs ? `?${qs}` : ""}`);
    } else {
      data = queryStaticProblems();
    }
    state.problems = data.items || [];
    dom.resultCount.textContent = `${data.total} / ${data.total_all} bài`;
    dom.btnResetFilters.classList.toggle("hidden", !hasActiveFilters());
    renderProblemList();
  }

  // -------------------------------------------------------------------------
  // Rendering Left Problem List (Flat & Grouped)
  // -------------------------------------------------------------------------
  function createProblemItemEl(p) {
    const item = document.createElement("div");
    item.className = `problem-item${p.display_id === state.activeId ? " active" : ""}`;
    item.dataset.id = p.display_id;
    item.setAttribute("role", "option");
    item.setAttribute("aria-selected", p.display_id === state.activeId ? "true" : "false");

    const levelHtml = p.level
      ? `<span class="level-badge lvl-${escapeHtml(p.level)}">${escapeHtml(p.level)}</span>`
      : "";
    const patternHtml = p.core_pattern
      ? `<span class="pattern-chip" title="${escapeHtml(p.core_pattern)}">${escapeHtml(p.core_pattern)}</span>`
      : "";
    const tagsHtml = (p.tags || [])
      .slice(0, 2)
      .map((t) => `<span class="tag-pill-sm">${escapeHtml(t)}</span>`)
      .join("");
    const dupHtml = p.is_duplicate_of
      ? `<span class="dup-mini-badge" title="Trùng với ${escapeHtml(p.is_duplicate_of)}">≈ ${escapeHtml(p.is_duplicate_of)}</span>`
      : "";

    item.innerHTML = `
      <span class="status-dot status-${escapeHtml(p.status)}" title="Trạng thái: ${escapeHtml(statusLabel(p.status))}"></span>
      <div class="item-main">
        <div class="item-top">
          <span class="item-id">${escapeHtml(p.display_id)}</span>
          ${p.bookmarked ? '<span class="item-star" title="Đã đánh dấu">★</span>' : ""}
          ${p.has_notes ? '<span class="item-note-dot" title="Có ghi chú">📝</span>' : ""}
          ${dupHtml}
        </div>
        <div class="item-title" title="${escapeHtml(p.title)}">${escapeHtml(p.title)}</div>
        <div class="item-meta">
          ${levelHtml}
          ${patternHtml}
          ${tagsHtml}
        </div>
      </div>
      <button class="item-copy-btn" title="Copy link nộp bài ${escapeHtml(p.display_id)}" aria-label="Copy link nộp bài">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
      </button>
    `;

    item.addEventListener("click", (e) => {
      if (e.target.closest(".item-copy-btn")) return;
      selectProblem(p.display_id);
    });

    const copyBtn = item.querySelector(".item-copy-btn");
    copyBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      copyToClipboard(p.submit_url, `Đã copy link nộp bài ${p.display_id}`, true);
    });

    return item;
  }

  function renderProblemList() {
    const container = dom.problemList;
    container.innerHTML = "";

    if (!state.problems.length) {
      container.innerHTML = `<div class="list-empty">Không tìm thấy bài tập nào phù hợp bộ lọc.</div>`;
      return;
    }

    const frag = document.createDocumentFragment();

    if (state.viewMode === "grouped") {
      const topicMap = new Map();
      for (const p of state.problems) {
        const topicName = p.main_topic || (p.tags && p.tags[0]) || "Chưa phân loại";
        const patternName = p.core_pattern || "Chưa gán dạng tư duy";
        if (!topicMap.has(topicName)) topicMap.set(topicName, new Map());
        const patMap = topicMap.get(topicName);
        if (!patMap.has(patternName)) patMap.set(patternName, []);
        patMap.get(patternName).push(p);
      }

      for (const [topicName, patMap] of topicMap.entries()) {
        let topicTotal = 0;
        let topicDone = 0;
        for (const list of patMap.values()) {
          topicTotal += list.length;
          topicDone += list.filter((x) => x.status === "done").length;
        }

        const isCollapsed = state.collapsedGroups.has(topicName);
        const section = document.createElement("div");
        section.className = "group-section";

        const header = document.createElement("div");
        header.className = "group-header";
        header.innerHTML = `
          <div class="group-header-left">
            <span>${isCollapsed ? "▸" : "▾"}</span>
            <span class="group-title">${escapeHtml(topicName)}</span>
          </div>
          <span class="group-stats">${topicDone}/${topicTotal} AC</span>
        `;
        header.addEventListener("click", () => {
          if (state.collapsedGroups.has(topicName)) {
            state.collapsedGroups.delete(topicName);
          } else {
            state.collapsedGroups.add(topicName);
          }
          renderProblemList();
        });
        section.appendChild(header);

        if (!isCollapsed) {
          const body = document.createElement("div");
          body.className = "group-body";
          for (const [patternName, list] of patMap.entries()) {
            if (patMap.size > 1 || patternName !== "Chưa gán dạng tư duy") {
              const sub = document.createElement("div");
              sub.className = "subgroup-header";
              sub.textContent = `${patternName} (${list.length})`;
              body.appendChild(sub);
            }
            for (const p of list) {
              body.appendChild(createProblemItemEl(p));
            }
          }
          section.appendChild(body);
        }

        frag.appendChild(section);
      }
    } else {
      for (const p of state.problems) {
        frag.appendChild(createProblemItemEl(p));
      }
    }

    container.appendChild(frag);
  }

  function highlightActiveListItem() {
    dom.problemList.querySelectorAll(".problem-item").forEach((el) => {
      const isActive = el.dataset.id === state.activeId;
      el.classList.toggle("active", isActive);
      el.setAttribute("aria-selected", isActive ? "true" : "false");
    });
  }

  // -------------------------------------------------------------------------
  // Problem Detail Viewer
  // -------------------------------------------------------------------------
  async function selectProblem(displayId, updateHash = true) {
    if (!displayId) return;
    state.activeId = displayId;
    highlightActiveListItem();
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
      state.spoilerOpen = false;
      renderProblemDetail(detail);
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

    if (d.is_duplicate_of) {
      const targetTitle = d.duplicate_of_info?.title ? ` — ${d.duplicate_of_info.title}` : "";
      dom.duplicateBanner.innerHTML = `
        <span>⚠️ Bài này trùng đề với bài gốc <strong>${escapeHtml(d.is_duplicate_of)}</strong>${escapeHtml(targetTitle)}.</span>
        <button type="button" id="btn-jump-canonical">Mở ${escapeHtml(d.is_duplicate_of)} →</button>
      `;
      dom.duplicateBanner.classList.remove("hidden");
      const jumpBtn = $("btn-jump-canonical");
      if (jumpBtn) {
        jumpBtn.addEventListener("click", () => selectProblem(d.is_duplicate_of));
      }
    } else {
      dom.duplicateBanner.classList.add("hidden");
      dom.duplicateBanner.innerHTML = "";
    }

    dom.detailDisplayId.textContent = d.display_id;
    dom.detailTitle.textContent = d.title;

    if (d.level) {
      dom.detailLevelBadge.textContent = d.level;
      dom.detailLevelBadge.className = `level-badge lvl-${d.level}`;
      dom.detailLevelBadge.classList.remove("hidden");
    } else {
      dom.detailLevelBadge.classList.add("hidden");
    }

    dom.detailOjDiff.textContent = d.difficulty ? `OJ: ${d.difficulty}` : "";
    dom.detailOjDiff.classList.toggle("hidden", !d.difficulty);

    if (d.main_topic) {
      dom.detailTopicPill.textContent = d.main_topic;
      dom.detailTopicPill.classList.remove("hidden");
    } else {
      dom.detailTopicPill.classList.add("hidden");
    }

    if (d.core_pattern) {
      dom.detailPatternPill.textContent = d.core_pattern;
      dom.detailPatternPill.classList.remove("hidden");
    } else {
      dom.detailPatternPill.classList.add("hidden");
    }

    dom.detailTimeLimit.textContent = d.time_limit != null ? String(d.time_limit) : "-";
    dom.detailMemoryLimit.textContent = d.memory_limit != null ? String(d.memory_limit) : "-";
    dom.detailAcStats.textContent = `${d.accepted_number} / ${d.total_submission} (${d.ac_rate}%)`;
    dom.detailUrlPreview.textContent = d.submit_url;

    dom.detailTags.innerHTML = "";
    for (const tag of d.tags || []) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tag-btn";
      btn.textContent = `# ${tag}`;
      btn.title = `Lọc các bài có tag "${tag}"`;
      btn.addEventListener("click", () => {
        state.filters.tag = tag;
        dom.filterTag.value = tag;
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

    dom.detailSamples.innerHTML = "";
    const samples = d.samples || [];
    if (samples.length) {
      dom.sectionSamples.classList.remove("hidden");
      samples.forEach((sample, idx) => {
        const pair = document.createElement("div");
        pair.className = "sample-pair";
        const labelIdx = samples.length > 1 ? ` #${idx + 1}` : "";

        pair.innerHTML = `
          <div class="sample-box">
            <div class="sample-box-header">
              <span>Input${labelIdx}</span>
              <button type="button" class="copy-mini-btn" data-copy="in">Copy Input</button>
            </div>
            <pre class="sample-pre"></pre>
          </div>
          <div class="sample-box">
            <div class="sample-box-header">
              <span>Output${labelIdx}</span>
              <button type="button" class="copy-mini-btn" data-copy="out">Copy Output</button>
            </div>
            <pre class="sample-pre"></pre>
          </div>
        `;

        const pres = pair.querySelectorAll(".sample-pre");
        pres[0].textContent = sample.input ?? "";
        pres[1].textContent = sample.output ?? "";

        pair.querySelector('[data-copy="in"]').addEventListener("click", () => {
          copyToClipboard(sample.input ?? "", `Đã copy Sample Input${labelIdx}`);
        });
        pair.querySelector('[data-copy="out"]').addEventListener("click", () => {
          copyToClipboard(sample.output ?? "", `Đã copy Sample Output${labelIdx}`);
        });

        dom.detailSamples.appendChild(pair);
      });
    } else {
      dom.sectionSamples.classList.add("hidden");
    }

    if (d.hint && d.hint.trim()) {
      dom.sectionHint.classList.remove("hidden");
      dom.detailHint.innerHTML = d.hint;
      attachImageFallbacks(dom.detailHint);
    } else {
      dom.sectionHint.classList.add("hidden");
    }

    renderSpoilerBox(d);

    const related = d.related_problems || [];
    if (related.length) {
      dom.sectionRelated.classList.remove("hidden");
      dom.detailRelated.innerHTML = "";
      for (const rel of related) {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "related-card";
        const relLabel =
          rel.relation === "duplicate"
            ? "Trùng đề"
            : rel.relation === "cluster"
            ? "Cùng biến thể"
            : "Cùng dạng";
        card.innerHTML = `
          <div class="related-card-top">
            <span class="related-id">${escapeHtml(rel.display_id)}</span>
            <span class="rel-badge ${escapeHtml(rel.relation)}">${relLabel}</span>
          </div>
          <div class="related-title" title="${escapeHtml(rel.title)}">${escapeHtml(rel.title)}</div>
          <div class="item-meta">
            <span class="status-dot status-${escapeHtml(rel.status)}" style="margin-top:0"></span>
            ${rel.level ? `<span class="level-badge lvl-${escapeHtml(rel.level)}">${escapeHtml(rel.level)}</span>` : ""}
          </div>
        `;
        card.addEventListener("click", () => selectProblem(rel.display_id));
        dom.detailRelated.appendChild(card);
      }
    } else {
      dom.sectionRelated.classList.add("hidden");
    }

    dom.detailNotes.value = d.progress?.notes || "";
    dom.notesSaveState.textContent = "";

    renderMath(dom.detailDescription);
    renderMath(dom.detailInput);
    renderMath(dom.detailOutput);
    renderMath(dom.detailHint);
  }

  function renderSpoilerBox(d) {
    setSpoilerState(false);
    if (d.analyzed && d.analysis) {
      const a = d.analysis;
      dom.spoilerSubtitle.textContent =
        "Mặc định ẩn để bạn tự phân tích trước — nhấn để mở (phím tắt: h)";
      dom.spoilerBody.innerHTML = `
        <div class="analysis-meta-grid">
          <div class="analysis-meta-box">
            <div class="analysis-meta-label">Nhóm chủ đề</div>
            <div class="analysis-meta-value">${escapeHtml(a.main_topic || "-")}</div>
          </div>
          <div class="analysis-meta-box">
            <div class="analysis-meta-label">Dạng tư duy cốt lõi</div>
            <div class="analysis-meta-value">${escapeHtml(a.core_pattern || "-")}</div>
          </div>
          <div class="analysis-meta-box">
            <div class="analysis-meta-label">Độ phức tạp mục tiêu</div>
            <div class="analysis-meta-value mono">${escapeHtml(a.complexity || "-")}</div>
          </div>
          ${
            a.cluster_name
              ? `<div class="analysis-meta-box">
                  <div class="analysis-meta-label">Cụm bài / Biến thể</div>
                  <div class="analysis-meta-value">${escapeHtml(a.cluster_name)}</div>
                </div>`
              : ""
          }
        </div>
        <div class="solution-block">
          <h3>Hướng solve cơ bản</h3>
          <div class="solution-text" id="spoiler-solution-text">${escapeHtml(a.basic_solution || "Chưa có hướng dẫn.")}</div>
        </div>
        ${
          a.pitfalls && a.pitfalls.trim()
            ? `<div class="pitfall-box" id="spoiler-pitfalls-text">
                <div class="pitfall-title">⚠️ Lưu ý &amp; Bẫy thường gặp</div>
                <div>${escapeHtml(a.pitfalls)}</div>
              </div>`
            : ""
        }
      `;
    } else {
      dom.spoilerSubtitle.textContent =
        "Chưa có dữ liệu phân loại cho bài này — nhấn Làm mới sau khi cập nhật dữ liệu";
      dom.spoilerBody.innerHTML = `
        <div class="analysis-pending-notice">
          Bài tập <strong>${escapeHtml(d.display_id)}</strong> hiện chưa có dữ liệu phân loại tư duy.
          Bạn vẫn có thể đọc đề, copy sample test, ghi chú và nộp bài bình thường.
        </div>
      `;
    }
  }

  function setSpoilerState(open) {
    state.spoilerOpen = open;
    dom.spoilerBody.classList.toggle("hidden", !open);
    dom.spoilerToggle.setAttribute("aria-expanded", open ? "true" : "false");
    dom.spoilerBtnLabel.textContent = open ? "Ẩn hướng giải ▴" : "Hiện hướng giải ▾";
    if (open) {
      renderMath(dom.spoilerBody);
    }
  }

  // -------------------------------------------------------------------------
  // Progress Updates (Dual-Mode) & Backup Export/Import
  // -------------------------------------------------------------------------
  function updateStatusUI(status) {
    dom.statusSegmented.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.status === status);
    });
  }

  function updateBookmarkUI(bookmarked) {
    dom.btnBookmark.classList.toggle("active", bookmarked);
    dom.btnBookmark.setAttribute("aria-pressed", bookmarked ? "true" : "false");
    dom.btnBookmark.querySelector(".star-icon").textContent = bookmarked ? "★" : "☆";
  }

  async function saveProgress(displayId, patch, { silent = false } = {}) {
    try {
      let updated;
      if (state.mode === "api") {
        updated = await apiFetch(`./api/progress/${encodeURIComponent(displayId)}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(patch),
        });
      } else {
        updated = updateStaticProgress(displayId, patch);
      }

      const listItem = state.problems.find((p) => p.display_id === updated.display_id);
      if (listItem) {
        listItem.status = updated.status;
        listItem.bookmarked = updated.bookmarked;
        listItem.has_notes = Boolean((updated.notes || "").trim());
      }
      if (state.activeDetail && state.activeDetail.display_id === updated.display_id) {
        state.activeDetail.progress = updated;
      }

      renderProblemList();
      loadMeta();

      if (!silent) {
        if (patch.status) {
          showToast(`${updated.display_id}: ${statusLabel(updated.status)}`, "", "success");
        } else if (patch.bookmarked !== undefined) {
          showToast(
            updated.bookmarked
              ? `Đã đánh dấu sao ${updated.display_id}`
              : `Đã bỏ đánh dấu ${updated.display_id}`
          );
        }
      }
      return updated;
    } catch (err) {
      showToast("Lỗi lưu tiến độ", err.message, "error");
      throw err;
    }
  }

  async function exportProgressJson() {
    let progressMap = {};
    if (state.mode === "static") {
      progressMap = loadLocalProgressMap();
    } else {
      // Collect all non-default progress items from API
      const res = await apiFetch("./api/problems");
      for (const item of res.items || []) {
        if (item.status !== "todo" || item.bookmarked || item.has_notes) {
          const detail = await apiFetch(`./api/problems/${encodeURIComponent(item.display_id)}`);
          progressMap[item.display_id] = {
            status: detail.progress.status,
            bookmarked: detail.progress.bookmarked,
            notes: detail.progress.notes || "",
            updated_at: detail.progress.updated_at || new Date().toISOString(),
          };
        }
      }
    }

    const payload = {
      version: 1,
      exported_at: new Date().toISOString(),
      progress: progressMap,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const dateStr = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `ptit-oj-progress-${dateStr}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);

    const count = Object.keys(progressMap).length;
    showToast(`Đã xuất tiến độ (${count} bài)`, a.download, "success");
  }

  async function importProgressJson(file) {
    const text = await file.text();
    const parsed = JSON.parse(text);
    const entries = parsed && typeof parsed.progress === "object" ? parsed.progress : parsed;
    if (!entries || typeof entries !== "object") {
      throw new Error("Cấu trúc file JSON không hợp lệ.");
    }

    let importedCount = 0;
    if (state.mode === "static") {
      const merged = { ...loadLocalProgressMap() };
      for (const [did, val] of Object.entries(entries)) {
        if (!val || typeof val !== "object") continue;
        merged[did] = {
          status: VALID_STATUSES.has(val.status) ? val.status : "todo",
          bookmarked: Boolean(val.bookmarked),
          notes: typeof val.notes === "string" ? val.notes : "",
          updated_at: val.updated_at || new Date().toISOString(),
        };
        importedCount++;
      }
      saveLocalProgressMap(merged);
    } else {
      for (const [did, val] of Object.entries(entries)) {
        if (!val || typeof val !== "object") continue;
        try {
          await apiFetch(`./api/progress/${encodeURIComponent(did)}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              status: VALID_STATUSES.has(val.status) ? val.status : "todo",
              bookmarked: Boolean(val.bookmarked),
              notes: typeof val.notes === "string" ? val.notes : "",
            }),
          });
          importedCount++;
        } catch (_) {}
      }
    }

    await Promise.all([loadMeta(), loadProblems()]);
    if (state.activeId) {
      await selectProblem(state.activeId, false);
    }
    dom.backupModal.classList.add("hidden");
    showToast(`Đã khôi phục tiến độ cho ${importedCount} bài`, "", "success");
  }

  // -------------------------------------------------------------------------
  // Navigation & Keyboard Shortcuts
  // -------------------------------------------------------------------------
  function stepProblem(delta) {
    if (!state.problems.length) return;
    const idx = state.problems.findIndex((p) => p.display_id === state.activeId);
    let nextIdx;
    if (idx === -1) {
      nextIdx = delta > 0 ? 0 : state.problems.length - 1;
    } else {
      nextIdx = Math.max(0, Math.min(state.problems.length - 1, idx + delta));
    }
    const target = state.problems[nextIdx];
    if (target && target.display_id !== state.activeId) {
      selectProblem(target.display_id);
      const el = dom.problemList.querySelector(`.problem-item[data-id="${CSS.escape(target.display_id)}"]`);
      if (el) el.scrollIntoView({ block: "nearest" });
    }
  }

  function isTypingInField(target) {
    if (!target) return false;
    const tag = target.tagName;
    return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
  }

  // -------------------------------------------------------------------------
  // Event Bindings
  // -------------------------------------------------------------------------
  function bindEvents() {
    dom.btnTheme.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") || "dark";
      applyTheme(cur === "dark" ? "light" : "dark");
    });

    dom.btnRefresh.addEventListener("click", async () => {
      try {
        if (state.mode === "static") {
          await loadStaticDataset(true);
        }
        await Promise.all([loadMeta(), loadProblems()]);
        if (state.activeId) {
          await selectProblem(state.activeId, false);
        }
        showToast("Đã đồng bộ dữ liệu mới nhất", "", "success");
      } catch (err) {
        showToast("Lỗi làm mới dữ liệu", err.message, "error");
      }
    });

    // Backup Modal
    dom.btnBackup.addEventListener("click", () => {
      dom.backupModal.classList.remove("hidden");
    });
    dom.btnCloseBackup.addEventListener("click", () => {
      dom.backupModal.classList.add("hidden");
    });
    dom.backupModal.addEventListener("click", (e) => {
      if (e.target === dom.backupModal) dom.backupModal.classList.add("hidden");
    });
    dom.btnExportProgress.addEventListener("click", async () => {
      try {
        await exportProgressJson();
      } catch (err) {
        showToast("Lỗi xuất file tiến độ", err.message, "error");
      }
    });
    dom.btnImportProgress.addEventListener("click", () => {
      dom.importProgressFile.value = "";
      dom.importProgressFile.click();
    });
    dom.importProgressFile.addEventListener("change", async () => {
      const file = dom.importProgressFile.files && dom.importProgressFile.files[0];
      if (!file) return;
      try {
        await importProgressJson(file);
      } catch (err) {
        showToast("Lỗi nhập file tiến độ", err.message, "error");
      }
    });

    // Shortcuts modal
    dom.btnShortcuts.addEventListener("click", () => {
      dom.shortcutsModal.classList.remove("hidden");
    });
    dom.btnCloseShortcuts.addEventListener("click", () => {
      dom.shortcutsModal.classList.add("hidden");
    });
    dom.shortcutsModal.addEventListener("click", (e) => {
      if (e.target === dom.shortcutsModal) {
        dom.shortcutsModal.classList.add("hidden");
      }
    });

    dom.toggleHideDuplicates.addEventListener("change", () => {
      state.filters.hide_duplicates = dom.toggleHideDuplicates.checked;
      loadProblems();
    });

    dom.searchInput.addEventListener("input", () => {
      const val = dom.searchInput.value.trim();
      dom.btnClearSearch.classList.toggle("hidden", !dom.searchInput.value);
      clearTimeout(state.searchTimer);
      state.searchTimer = setTimeout(() => {
        state.filters.q = val;
        loadProblems();
      }, 150);
    });

    dom.btnClearSearch.addEventListener("click", () => {
      dom.searchInput.value = "";
      dom.btnClearSearch.classList.add("hidden");
      state.filters.q = "";
      loadProblems();
      dom.searchInput.focus();
    });

    dom.levelPills.addEventListener("click", (e) => {
      const btn = e.target.closest(".level-pill");
      if (!btn) return;
      const lvl = btn.dataset.level || "";
      state.filters.level = lvl;
      dom.levelPills.querySelectorAll(".level-pill").forEach((b) => {
        b.classList.toggle("active", (b.dataset.level || "") === lvl);
      });
      loadProblems();
    });

    dom.filterTopic.addEventListener("change", () => {
      state.filters.topic = dom.filterTopic.value;
      renderPatternOptions();
      loadProblems();
    });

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

    dom.btnResetFilters.addEventListener("click", () => {
      state.filters = {
        q: "",
        level: "",
        topic: "",
        pattern: "",
        tag: "",
        status: "",
        bookmarked: null,
        hide_duplicates: false,
        sort: state.filters.sort,
      };
      dom.searchInput.value = "";
      dom.btnClearSearch.classList.add("hidden");
      dom.filterTopic.value = "";
      renderPatternOptions();
      dom.filterTag.value = "";
      dom.filterStatus.value = "";
      dom.toggleHideDuplicates.checked = false;
      dom.levelPills.querySelectorAll(".level-pill").forEach((b) => {
        b.classList.toggle("active", !b.dataset.level);
      });
      loadProblems();
    });

    dom.viewFlat.addEventListener("click", () => applyViewMode("flat"));
    dom.viewGrouped.addEventListener("click", () => applyViewMode("grouped"));

    dom.btnCopySubmitUrl.addEventListener("click", () => {
      if (!state.activeDetail) return;
      copyToClipboard(
        state.activeDetail.submit_url,
        `Đã copy link nộp bài ${state.activeDetail.display_id}`,
        true
      );
    });

    dom.btnCopyDisplayId.addEventListener("click", () => {
      if (!state.activeDetail) return;
      copyToClipboard(state.activeDetail.display_id, `Đã copy mã bài ${state.activeDetail.display_id}`);
    });

    dom.statusSegmented.addEventListener("click", (e) => {
      const btn = e.target.closest(".seg-btn");
      if (!btn || !state.activeDetail) return;
      const newStatus = btn.dataset.status;
      updateStatusUI(newStatus);
      saveProgress(state.activeDetail.display_id, { status: newStatus });
    });

    dom.btnBookmark.addEventListener("click", () => {
      if (!state.activeDetail) return;
      const next = !state.activeDetail.progress?.bookmarked;
      updateBookmarkUI(next);
      saveProgress(state.activeDetail.display_id, { bookmarked: next });
    });

    dom.spoilerToggle.addEventListener("click", () => setSpoilerState(!state.spoilerOpen));
    dom.spoilerToggle.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setSpoilerState(!state.spoilerOpen);
      }
    });

    dom.detailNotes.addEventListener("input", () => {
      if (!state.activeDetail) return;
      const targetId = state.activeDetail.display_id;
      const notesVal = dom.detailNotes.value;
      dom.notesSaveState.textContent = "Đang lưu...";
      clearTimeout(state.notesTimer);
      state.notesTimer = setTimeout(async () => {
        try {
          await saveProgress(targetId, { notes: notesVal }, { silent: true });
          if (state.activeId === targetId) {
            dom.notesSaveState.textContent = "Đã lưu ✓";
          }
        } catch (_) {
          if (state.activeId === targetId) {
            dom.notesSaveState.textContent = "Lỗi khi lưu";
          }
        }
      }, 500);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!dom.shortcutsModal.classList.contains("hidden")) {
          dom.shortcutsModal.classList.add("hidden");
        } else if (!dom.backupModal.classList.contains("hidden")) {
          dom.backupModal.classList.add("hidden");
        } else if (document.activeElement) {
          document.activeElement.blur();
        }
        return;
      }

      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (isTypingInField(e.target)) return;

      if (e.key === "/") {
        e.preventDefault();
        dom.searchInput.focus();
        dom.searchInput.select();
      } else if (e.key === "ArrowDown" || e.key === "j") {
        e.preventDefault();
        stepProblem(1);
      } else if (e.key === "ArrowUp" || e.key === "k") {
        e.preventDefault();
        stepProblem(-1);
      } else if (e.key === "c" && state.activeDetail) {
        e.preventDefault();
        copyToClipboard(
          state.activeDetail.submit_url,
          `Đã copy link nộp bài ${state.activeDetail.display_id}`,
          true
        );
      } else if (e.key === "h" && state.activeDetail) {
        e.preventDefault();
        setSpoilerState(!state.spoilerOpen);
      } else if (e.key === "b" && state.activeDetail) {
        e.preventDefault();
        const next = !state.activeDetail.progress?.bookmarked;
        updateBookmarkUI(next);
        saveProgress(state.activeDetail.display_id, { bookmarked: next });
      } else if (e.key === "?") {
        e.preventDefault();
        dom.shortcutsModal.classList.toggle("hidden");
      }
    });

    window.addEventListener("hashchange", () => {
      const hashId = decodeURIComponent(window.location.hash.replace(/^#/, "")).trim();
      if (hashId && hashId !== state.activeId) {
        selectProblem(hashId, false);
      }
    });
  }

  // -------------------------------------------------------------------------
  // Bootstrap
  // -------------------------------------------------------------------------
  async function init() {
    initTheme();
    applyViewMode(state.viewMode);
    bindEvents();

    try {
      const apiAvailable = await detectBackendMode();
      state.mode = apiAvailable ? "api" : "static";
      renderModeIndicator();

      if (state.mode === "static") {
        await loadStaticDataset(false);
      }

      await Promise.all([loadMeta(), loadProblems()]);
      const hashId = decodeURIComponent(window.location.hash.replace(/^#/, "")).trim();
      if (hashId) {
        await selectProblem(hashId, false);
      } else if (state.problems.length > 0) {
        await selectProblem(state.problems[0].display_id, true);
      }
    } catch (err) {
      dom.problemList.innerHTML = `<div class="list-empty">Không thể tải dữ liệu bài tập: ${escapeHtml(err.message)}</div>`;
      showToast("Lỗi khởi tạo dữ liệu", err.message, "error");
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
