/* ==========================================================================
   PTIT OJ Archive — Dual-Mode SPA (Local FastAPI + Static GitHub Pages)
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_PROGRESS_KEY = "ptit_oj_user_progress_v1";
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
      tech_stack: "",
      status: "",
      bookmarked: null,
      hide_duplicates: false,
      visibility: "open", // "open" | "error" | "hidden" | "all"
      sort: "level_asc",
    },
    spoilerOpen: false,
    notesTimer: null,
    errorNoteTimer: null,
    searchTimer: null,
    detailReqSeq: 0,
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
    techStrip: $("tech-strip"),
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
    btnFlagError: $("btn-flag-error"),
    btnFlagErrorLabel: $("btn-flag-error-label"),
    btnCopySubmitUrl: $("btn-copy-submit-url"),
    btnOpenSubmitUrl: $("btn-open-submit-url"),

    quickDrawer: $("quick-drawer"),
    drawerSearch: $("drawer-search"),
    drawerList: $("drawer-list"),

    detailScrollBody: $("detail-scroll-body"),
    detailEmpty: $("detail-empty"),
    btnEmptyBack: $("btn-empty-back"),
    detailContent: $("detail-content"),
    errorOjBanner: $("error-oj-banner"),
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
    detailTechStack: $("detail-tech-stack"),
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
    return {
      status: entry && VALID_STATUSES.has(entry.status) ? entry.status : "todo",
      bookmarked: Boolean(entry && entry.bookmarked),
      notes: entry && typeof entry.notes === "string" ? entry.notes : "",
      user_error:
        entry && typeof entry.user_error === "boolean" ? entry.user_error : null,
      user_error_note:
        entry && typeof entry.user_error_note === "string" ? entry.user_error_note : "",
      updated_at: entry ? entry.updated_at || null : null,
    };
  }

  function resolveEffectiveError(problem, prog) {
    const uErr = prog && typeof prog.user_error === "boolean" ? prog.user_error : null;
    if (uErr !== null) return uErr;
    return Boolean(problem.system_oj_error ?? problem.oj_error);
  }

  function composeErrorNote(systemNote, userNote) {
    const s = String(systemNote || "").trim();
    const u = String(userNote || "").trim();
    if (u && s) return `Ghi chú của bạn: ${u} · Hệ thống: ${s}`;
    return u || s;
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
    const techStacks = Array.isArray(raw.tech_stacks)
      ? raw.tech_stacks
      : Array.isArray(analysis?.tech_stacks)
      ? analysis.tech_stacks
      : [];
    const oopStructRole = String(raw.oop_struct_role ?? analysis?.oop_struct_role ?? "none").trim() || "none";
    const structClassDesign = String(raw.struct_class_design ?? analysis?.struct_class_design ?? "").trim();
    const practiceNote = String(raw.practice_note ?? analysis?.practice_note ?? "").trim();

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
      tech_stacks: techStacks,
      oop_struct_role: oopStructRole,
      struct_class_design: structClassDesign,
      practice_note: practiceNote,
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
      system_oj_error: Boolean(raw.oj_error),
      oj_error: Boolean(raw.oj_error),
      oj_error_note: String(raw.oj_error_note || "").trim(),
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
            tech_stacks: techStacks,
            oop_struct_role: oopStructRole,
            struct_class_design: structClassDesign,
            practice_note: practiceNote,
            basic_solution: basicSolution,
            complexity,
            pitfalls,
            cluster_key: clusterKey,
            cluster_name: clusterName,
            is_duplicate_of: isDupOf,
          }
        : null,
      _searchHaystack: stripAccents(
        [
          displayId,
          raw.title || "",
          mainTopic || "",
          corePattern || "",
          basicSolution || "",
          raw.oj_error_note || "",
          structClassDesign || "",
          practiceNote || "",
          ...tags,
          ...techStacks,
        ].join(" ")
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

  function withStaticOverlay(list) {
    return list.map((p) => {
      const prog = getStaticProgressFor(p.display_id);
      const effErr = resolveEffectiveError(p, prog);
      return {
        ...p,
        oj_error: effErr,
        user_error: prog.user_error,
        user_error_note: prog.user_error_note,
        status: prog.status,
        bookmarked: prog.bookmarked,
        has_notes: Boolean(prog.notes && prog.notes.trim()),
      };
    });
  }

  function filterByVisibility(list) {
    const vis = state.filters.visibility || "open";
    if (vis === "open") return list.filter((p) => p.oj_visible !== false && !p.oj_error);
    if (vis === "error") return list.filter((p) => Boolean(p.oj_error));
    if (vis === "hidden") return list.filter((p) => p.oj_visible === false);
    return list;
  }

  function isOopStructProblem(p) {
    if (!p) return false;
    if (p.oop_struct_role && p.oop_struct_role !== "none") return true;
    const ts = p.tech_stacks || [];
    return (
      ts.includes("Class / OOP") ||
      ts.includes("Struct (Bản ghi / Comparator)") ||
      ts.includes("Con trỏ & Node (Pointer)")
    );
  }

  function computeStaticMeta() {
    const overlaid = withStaticOverlay(state.staticDataset);
    const totalAllDb = overlaid.length;
    const openCount = overlaid.filter((p) => p.oj_visible !== false && !p.oj_error).length;
    const errorCount = overlaid.filter((p) => Boolean(p.oj_error)).length;
    const hiddenCount = overlaid.filter((p) => p.oj_visible === false).length;
    const scoped = filterByVisibility(overlaid);

    const totalProblems = scoped.length;
    let analyzedCount = 0;
    let duplicateCount = 0;
    let oopStructAllCount = 0;
    const levelCounts = new Map();
    const topicCounts = new Map();
    const patternCounts = new Map();
    const tagCounts = new Map();
    const techStackCounts = new Map();
    const progressCounts = { todo: 0, doing: 0, done: 0, review: 0, bookmarked: 0 };

    for (const p of scoped) {
      if (p.analyzed) analyzedCount += 1;
      if (p.is_duplicate_of) duplicateCount += 1;
      if (isOopStructProblem(p)) oopStructAllCount += 1;
      if (p.level) levelCounts.set(p.level, (levelCounts.get(p.level) || 0) + 1);
      if (p.main_topic) topicCounts.set(p.main_topic, (topicCounts.get(p.main_topic) || 0) + 1);
      if (p.core_pattern) {
        const key = `${p.main_topic || ""}|||${p.core_pattern}`;
        patternCounts.set(key, (patternCounts.get(key) || 0) + 1);
      }
      for (const t of p.tags || []) {
        tagCounts.set(t, (tagCounts.get(t) || 0) + 1);
      }
      for (const ts of p.tech_stacks || []) {
        techStackCounts.set(ts, (techStackCounts.get(ts) || 0) + 1);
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
    const techStacks = Array.from(techStackCounts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([name, count]) => ({ name, count }));

    return {
      total_problems: totalProblems,
      total_all_db: totalAllDb,
      open_count: openCount,
      error_count: errorCount,
      hidden_count: hiddenCount,
      analyzed_problems: analyzedCount,
      duplicate_count: duplicateCount,
      unique_problems: totalProblems - duplicateCount,
      ptit_base_url: state.ptitBaseUrl,
      levels,
      topics,
      patterns,
      tags,
      tech_stacks: techStacks,
      oop_struct_all_count: oopStructAllCount,
      progress: progressCounts,
    };
  }

  function queryStaticProblems() {
    const f = state.filters;
    const tokens = f.q.trim() ? stripAccents(f.q.trim()).split(/\s+/).filter(Boolean) : [];
    const selectedTagLower = f.tag ? f.tag.toLowerCase() : "";
    const overlaid = withStaticOverlay(state.staticDataset);
    const scoped = filterByVisibility(overlaid);

    let items = scoped;

    if (f.hide_duplicates) items = items.filter((p) => !p.is_duplicate_of);
    if (f.level) items = items.filter((p) => p.level === f.level);
    if (f.topic) items = items.filter((p) => p.main_topic === f.topic);
    if (f.pattern) items = items.filter((p) => p.core_pattern === f.pattern);
    if (selectedTagLower) items = items.filter((p) => (p.tags || []).some((t) => t.toLowerCase() === selectedTagLower));
    if (f.tech_stack) {
      if (f.tech_stack === "__oop_struct_all__") {
        items = items.filter((p) => isOopStructProblem(p));
      } else {
        const tsLower = f.tech_stack.toLowerCase();
        items = items.filter((p) => (p.tech_stacks || []).some((t) => t.toLowerCase() === tsLower));
      }
    }
    if (f.status) items = items.filter((p) => p.status === f.status);
    if (f.bookmarked === true) items = items.filter((p) => p.bookmarked);
    if (tokens.length) {
      items = items.filter((p) => {
        const hay = p.user_error_note
          ? `${p._searchHaystack} ${stripAccents(p.user_error_note)}`
          : p._searchHaystack;
        return tokens.every((tok) => hay.includes(tok));
      });
    }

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

    const effErr = resolveEffectiveError(p, prog);
    return {
      ...p,
      oj_error: effErr,
      user_error: prog.user_error,
      user_error_note: prog.user_error_note,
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
    const errorEl = $("vis-count-error");
    const hiddenEl = $("vis-count-hidden");
    const allVisEl = $("vis-count-all");
    if (openEl) openEl.textContent = String(meta.open_count ?? total);
    if (errorEl) errorEl.textContent = String(meta.error_count ?? 0);
    if (hiddenEl) hiddenEl.textContent = String(meta.hidden_count ?? 0);
    if (allVisEl) allVisEl.textContent = String(meta.total_all_db ?? total);

    const uniqueCount = meta.unique_problems ?? total;
    if (vis === "open") {
      dom.catalogSub.textContent = `${total} bài đang mở chuẩn trên PTIT OJ (${uniqueCount} bài độc lập) — đã lọc bỏ ${meta.error_count ?? 0} bài lỗi đề/test.`;
    } else if (vis === "error") {
      dom.catalogSub.textContent = `${total} bài đang mở trên PTIT OJ nhưng có lỗi đề bài, sai sample hoặc hỏng bộ test chấm — đã tách riêng để tránh mất thời gian.`;
    } else if (vis === "hidden") {
      dom.catalogSub.textContent = `${total} bài hiện đang bị ẩn trên PTIT OJ — lưu đề để ôn tư duy & chuẩn bị chấm cục bộ.`;
    } else {
      dom.catalogSub.textContent = `Toàn bộ ${total} bài (${meta.open_count ?? 0} đang mở chuẩn, ${meta.error_count ?? 0} bài lỗi, ${meta.hidden_count ?? 0} bị ẩn trên PTIT OJ).`;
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
    renderTechStrip(meta.tech_stacks || [], meta.oop_struct_all_count || 0, total);
    populateSelect(dom.filterPattern, meta.patterns || [], "Tất cả dạng tư duy", state.filters.pattern);
    populateSelect(dom.filterTag, meta.tags || [], "Tất cả tag", state.filters.tag);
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

  function techChipVariant(name) {
    if (name === "__oop_struct_all__") return "tech-chip-highlight";
    if (name === "Class / OOP") return "tech-chip-oop";
    if (name === "Struct (Bản ghi / Comparator)") return "tech-chip-struct";
    if (name === "Con trỏ & Node (Pointer)") return "tech-chip-node";
    return "";
  }

  function renderTechStrip(techStacks, oopStructCount, total) {
    if (!dom.techStrip) return;
    dom.techStrip.innerHTML = "";
    const countMap = new Map(techStacks.map((t) => [t.name, t.count]));
    const pinned = [
      "Class / OOP",
      "Struct (Bản ghi / Comparator)",
      "Con trỏ & Node (Pointer)",
    ];
    const ordered = [];
    for (const name of pinned) {
      const cnt = countMap.get(name) || 0;
      if (cnt > 0) ordered.push({ name, count: cnt });
    }
    for (const t of techStacks) {
      if (!pinned.includes(t.name)) ordered.push(t);
    }

    const mkChip = (label, value, count) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const variant = techChipVariant(value);
      btn.className = `tech-chip${variant ? ` ${variant}` : ""}${state.filters.tech_stack === value ? " active" : ""}`;
      btn.dataset.tech = value;
      btn.innerHTML = `<span>${escapeHtml(label)}</span><span class="cnt">${count}</span>`;
      btn.addEventListener("click", () => {
        state.filters.tech_stack = state.filters.tech_stack === value ? "" : value;
        syncTechChipsActive();
        loadProblems();
      });
      return btn;
    };

    dom.techStrip.appendChild(mkChip("Tất cả", "", total));
    if (oopStructCount > 0) {
      dom.techStrip.appendChild(mkChip("★ Struct / Class / Node", "__oop_struct_all__", oopStructCount));
    }
    for (const t of ordered) {
      dom.techStrip.appendChild(mkChip(t.name, t.name, t.count));
    }
  }

  function syncTechChipsActive() {
    if (!dom.techStrip) return;
    dom.techStrip.querySelectorAll(".tech-chip").forEach((ch) => {
      const val = ch.dataset.tech || "";
      ch.classList.toggle("active", state.filters.tech_stack === val);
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
    return Boolean(
      f.q || f.level || f.topic || f.pattern || f.tag || f.tech_stack || f.status || f.bookmarked || f.hide_duplicates
    );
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
      if (f.tech_stack) params.set("tech_stack", f.tech_stack);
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
    const combinedErrNote = composeErrorNote(p.oj_error_note, p.user_error_note);
    const errBadgeLabel = p.user_error === true && !p.system_oj_error ? "Bạn báo lỗi" : "Lỗi";
    const errorHtml = p.oj_error
      ? `<span class="error-oj-tag" title="${escapeHtml(combinedErrNote || "Bài có lỗi đề hoặc bộ test chấm")}">${errBadgeLabel}</span>`
      : "";
    const errorNoteHtml =
      p.oj_error && combinedErrNote && state.filters.visibility === "error"
        ? `<div class="cell-error-note">${escapeHtml(combinedErrNote)}</div>`
        : "";
    const starHtml = p.bookmarked ? `<span class="star-mark" title="Đã đánh dấu">★</span>` : "";
    const tsList = p.tech_stacks || [];
    const tsBadges = [];
    if (tsList.includes("Class / OOP")) {
      tsBadges.push(
        `<span class="ts-mini-badge ts-badge-oop" title="Luyện Class / OOP${p.struct_class_design ? `: ${escapeHtml(p.struct_class_design)}` : ""}">Class/OOP</span>`
      );
    }
    if (tsList.includes("Struct (Bản ghi / Comparator)")) {
      tsBadges.push(
        `<span class="ts-mini-badge ts-badge-struct" title="Luyện Struct${p.struct_class_design ? `: ${escapeHtml(p.struct_class_design)}` : ""}">Struct</span>`
      );
    }
    if (tsList.includes("Con trỏ & Node (Pointer)")) {
      tsBadges.push(
        `<span class="ts-mini-badge ts-badge-node" title="Luyện Con trỏ & Node*${p.struct_class_design ? `: ${escapeHtml(p.struct_class_design)}` : ""}">Node*</span>`
      );
    }
    const tsMiniHtml = tsBadges.join("");

    tr.innerHTML = `
      <td class="col-status">
        <span class="status-indicator st-${escapeHtml(p.status)}" title="${escapeHtml(statusTitle(p.status))}">${statusSymbol(p.status)}</span>
      </td>
      <td class="col-id"><span class="cell-id">${escapeHtml(p.display_id)}</span></td>
      <td class="col-title">
        <div class="cell-title-line">
          <span class="cell-title-main">${escapeHtml(p.title)}</span>
          <span class="cell-title-flags">${starHtml}${tsMiniHtml}${errorHtml}${hiddenHtml}${dupHtml}</span>
        </div>
        ${errorNoteHtml}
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
      state.spoilerOpen = false;
      renderProblemDetail(detail);
      updateNavPosition();
      if (state.drawerOpen) renderQuickDrawer();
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
    renderErrorBanner(d);

    if (d.oj_visible === false) {
      dom.hiddenOjBanner.innerHTML = `<span>Bài <strong>${escapeHtml(d.display_id)}</strong> hiện đang bị ẩn trên <code>laptrinh.ptit.edu.vn</code> (trả về Problem does not exist). Bạn vẫn có thể xem đề và luyện tư duy tại đây.</span>`;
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

    if (dom.detailTechStack) {
      dom.detailTechStack.innerHTML = "";
      const tsList = d.tech_stacks || d.analysis?.tech_stacks || [];
      if (tsList.length) {
        dom.detailTechStack.classList.remove("hidden");
        const lbl = document.createElement("span");
        lbl.className = "detail-ts-label";
        lbl.textContent = "Tech Stack:";
        dom.detailTechStack.appendChild(lbl);
        for (const ts of tsList) {
          const btn = document.createElement("button");
          btn.type = "button";
          const variant = techChipVariant(ts);
          btn.className = `tech-chip tech-chip-sm${variant ? ` ${variant}` : ""}`;
          btn.textContent = ts;
          btn.title = `Lọc danh sách theo Tech Stack "${ts}"`;
          btn.addEventListener("click", () => {
            state.filters.tech_stack = ts;
            syncTechChipsActive();
            setPage("catalog");
            loadProblems();
          });
          dom.detailTechStack.appendChild(btn);
        }
      } else {
        dom.detailTechStack.classList.add("hidden");
      }
    }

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

    renderSpoiler(d);
    renderRelated(d.related_problems || []);

    dom.detailNotes.value = d.progress?.notes || "";
    dom.notesSaveState.textContent = d.progress?.notes ? "Đã lưu" : "";

    renderMathIn(dom.detailDescription);
    renderMathIn(dom.detailInput);
    renderMathIn(dom.detailOutput);
    renderMathIn(dom.detailHint);
  }

  const flashTimers = new WeakMap();

  function flashElement(el) {
    if (!el) return;
    const prev = flashTimers.get(el);
    if (prev) clearTimeout(prev);
    el.classList.remove("copy-flash");
    void el.offsetWidth;
    el.classList.add("copy-flash");
    flashTimers.set(
      el,
      setTimeout(() => {
        el.classList.remove("copy-flash");
        flashTimers.delete(el);
      }, 550)
    );
  }

  function isTypingTarget(el) {
    if (!el || el.nodeType !== 1) return false;
    const tag = el.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
    if (el.isContentEditable) return true;
    return Boolean(el.closest && el.closest("input, textarea, select, [contenteditable='true']"));
  }

  function copyActiveDisplayId() {
    if (!state.activeDetail) return;
    const did = state.activeDetail.display_id;
    copyToClipboard(did, `Đã copy mã bài ${did}`);
    flashElement(dom.btnCopyDisplayId);
  }

  function copyActiveSample(idx, isOutput) {
    if (!state.activeDetail) return;
    const samples = state.activeDetail.samples || [];
    if (!samples.length) {
      showToast("Bài này không có test mẫu", "", "info");
      return;
    }
    if (idx < 0 || idx >= samples.length) {
      showToast(`Bài này chỉ có ${samples.length} test mẫu`, "", "info");
      return;
    }
    const sample = samples[idx];
    const kind = isOutput ? "output" : "input";
    const text = isOutput ? sample?.output ?? "" : sample?.input ?? "";
    const label = isOutput ? `Đã copy Output #${idx + 1}` : `Đã copy Input #${idx + 1}`;
    copyToClipboard(text, label);
    const box = dom.detailSamples.querySelector(
      `.sample-box[data-sample-index="${idx}"][data-sample-kind="${kind}"]`
    );
    flashElement(box);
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
      const hasShortcut = idx < 9;
      const num = idx + 1;
      const inKbd = hasShortcut ? `<kbd class="kbd-hint">${num}</kbd>` : "";
      const outKbd = hasShortcut ? `<kbd class="kbd-hint">Shift+${num}</kbd>` : "";
      const pair = document.createElement("div");
      pair.className = "sample-pair";
      pair.innerHTML = `
        <div class="sample-box" data-sample-index="${idx}" data-sample-kind="input">
          <div class="sample-box-head">
            <span>Input ${samples.length > 1 ? `#${num}` : ""}</span>
            <button class="copy-mini-btn js-copy-in" type="button" title="${hasShortcut ? `Copy Input #${num} (Phím ${num})` : `Copy Input #${num}`}">Copy ${inKbd}</button>
          </div>
          <pre class="sample-pre">${escapeHtml(inp)}</pre>
        </div>
        <div class="sample-box" data-sample-index="${idx}" data-sample-kind="output">
          <div class="sample-box-head">
            <span>Output ${samples.length > 1 ? `#${num}` : ""}</span>
            <button class="copy-mini-btn js-copy-out" type="button" title="${hasShortcut ? `Copy Output #${num} (Phím Shift+${num})` : `Copy Output #${num}`}">Copy ${outKbd}</button>
          </div>
          <pre class="sample-pre">${escapeHtml(out)}</pre>
        </div>
      `;
      pair.querySelector(".js-copy-in").addEventListener("click", () => copyActiveSample(idx, false));
      pair.querySelector(".js-copy-out").addEventListener("click", () => copyActiveSample(idx, true));
      dom.detailSamples.appendChild(pair);
    });
  }

  function renderSpoiler(d) {
    setSpoilerState(false);
    const a = d.analysis;
    if (!a) {
      dom.spoilerSubtitle.textContent = "Chưa có phân tích tư duy cho bài này.";
      dom.spoilerBody.innerHTML = `<div class="sol-text">Dữ liệu phân tích chưa được cập nhật.</div>`;
      return;
    }

    const design = (a.struct_class_design || d.struct_class_design || "").trim();
    const practiceNote = (a.practice_note || d.practice_note || "").trim();
    const designHtml = design
      ? `
      <div class="struct-design-box">
        <div class="struct-design-head">
          <span>Gợi ý khung Struct / Class (C++)</span>
          <button type="button" class="copy-mini-btn" id="btn-copy-struct-design">Copy</button>
        </div>
        <pre class="struct-design-code">${escapeHtml(design)}</pre>
      </div>`
      : "";
    const practiceHtml = practiceNote
      ? `<div class="practice-note-box"><strong>Kỹ năng nền tảng cần rèn:</strong> ${escapeHtml(practiceNote)}</div>`
      : "";

    dom.spoilerSubtitle.textContent = "Mặc định ẩn để bạn tự suy nghĩ trước — nhấn để mở";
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
      ${practiceHtml}
      ${designHtml}
      <div class="sol-section-label">Hướng solve cơ bản</div>
      <div class="sol-text" id="spoiler-sol-text">${escapeHtml(a.basic_solution || "Chưa có hướng dẫn.")}</div>
      ${
        a.pitfalls && a.pitfalls.trim()
          ? `<div class="pitfall-callout" id="spoiler-pitfall"><strong>Lưu ý / Bẫy hay gặp</strong>${escapeHtml(a.pitfalls)}</div>`
          : ""
      }
    `;
    $("btn-copy-struct-design")?.addEventListener("click", () => {
      copyToClipboard(design, "Đã copy khung Struct / Class");
    });
    renderMathIn(dom.spoilerBody);
  }

  function setSpoilerState(open) {
    state.spoilerOpen = open;
    dom.spoilerBody.classList.toggle("hidden", !open);
    dom.spoilerToggle.setAttribute("aria-expanded", open ? "true" : "false");
    dom.spoilerBtnLabel.textContent = open ? "Ẩn gợi ý" : "Hiện gợi ý";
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

  function updateFlagErrorUI(isError) {
    dom.btnFlagError.classList.toggle("active", Boolean(isError));
    dom.btnFlagError.setAttribute("aria-pressed", isError ? "true" : "false");
    dom.btnFlagErrorLabel.textContent = isError ? "Đã báo lỗi" : "Báo lỗi";
    dom.btnFlagError.title = isError
      ? "Bỏ đánh dấu bài lỗi (đưa lại danh sách bình thường)"
      : "Đánh dấu bài lỗi & ghi chú lỗi bạn gặp phải";
  }

  function renderErrorBanner(d, focusInput = false) {
    const isError = Boolean(d.oj_error);
    updateFlagErrorUI(isError);

    if (!isError) {
      dom.errorOjBanner.classList.add("hidden");
      dom.errorOjBanner.innerHTML = "";
      return;
    }

    const sysNote = (d.oj_error_note || "").trim();
    const userNote = d.progress?.user_error_note ?? d.user_error_note ?? "";
    const headerTitle =
      d.user_error === true && !d.system_oj_error
        ? `Bạn đã đánh dấu bài lỗi (${d.display_id})`
        : `Bài lỗi (${d.display_id})`;

    dom.errorOjBanner.innerHTML = `
      <div class="error-banner-head">
        <strong>${escapeHtml(headerTitle)}</strong>
        <button type="button" class="error-unflag-btn" id="btn-unflag-error">Bỏ đánh dấu lỗi</button>
      </div>
      ${sysNote ? `<div class="error-sys-note"><strong>Hệ thống ghi nhận:</strong> ${escapeHtml(sysNote)}</div>` : ""}
      <div class="error-note-editor">
        <div class="error-note-label-row">
          <label for="error-note-input">Ghi chú lỗi của bạn</label>
          <span class="error-note-state" id="error-note-save-state">${userNote.trim() ? "Đã lưu" : ""}</span>
        </div>
        <textarea
          id="error-note-input"
          class="error-note-textarea"
          rows="2"
          placeholder="Ghi rõ lỗi bạn gặp khi làm bài (VD: sai sample, test chấm lỗi WA, thiếu điều kiện biên...)"
        >${escapeHtml(userNote)}</textarea>
      </div>
    `;
    dom.errorOjBanner.classList.remove("hidden");

    const unflagBtn = $("btn-unflag-error");
    const noteInput = $("error-note-input");
    const saveState = $("error-note-save-state");

    unflagBtn?.addEventListener("click", async () => {
      await saveProgress({ user_error: false });
      showToast(`Đã bỏ đánh dấu lỗi ${d.display_id}`, "Bài đã chuyển khỏi mục Bài lỗi", "info");
    });

    noteInput?.addEventListener("input", () => {
      if (saveState) saveState.textContent = "Đang lưu...";
      clearTimeout(state.errorNoteTimer);
      state.errorNoteTimer = setTimeout(async () => {
        try {
          await saveProgress({ user_error_note: noteInput.value });
          if (saveState) saveState.textContent = "Đã lưu";
        } catch (err) {
          if (saveState) saveState.textContent = "Lỗi lưu";
          showToast("Không lưu được ghi chú lỗi", err.message, "error");
        }
      }, 450);
    });

    if (focusInput && noteInput) {
      noteInput.focus();
    }
  }

  async function saveProgress(patch, opts = {}) {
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
      const nextUserError = patch.clear_user_error
        ? null
        : patch.user_error !== undefined
        ? Boolean(patch.user_error)
        : cur.user_error;
      const next = {
        status: patch.status !== undefined && VALID_STATUSES.has(patch.status) ? patch.status : cur.status,
        bookmarked: patch.bookmarked !== undefined ? Boolean(patch.bookmarked) : cur.bookmarked,
        notes: patch.notes !== undefined ? String(patch.notes) : cur.notes,
        user_error: nextUserError,
        user_error_note:
          patch.user_error_note !== undefined ? String(patch.user_error_note) : cur.user_error_note,
        updated_at: new Date().toISOString(),
      };
      const map = { ...state.staticProgress };
      if (
        next.status === "todo" &&
        !next.bookmarked &&
        !next.notes.trim() &&
        next.user_error === null &&
        !next.user_error_note.trim()
      ) {
        delete map[displayId];
      } else {
        map[displayId] = next;
      }
      saveLocalProgressMap(map);
      saved = next;
    }

    const errorFlagChanged =
      patch.user_error !== undefined || patch.clear_user_error !== undefined;
    const errorNoteChanged = patch.user_error_note !== undefined;

    if (state.activeDetail && state.activeDetail.display_id === displayId) {
      state.activeDetail.progress = saved;
      state.activeDetail.user_error = saved.user_error;
      state.activeDetail.user_error_note = saved.user_error_note || "";
      state.activeDetail.oj_error = resolveEffectiveError(state.activeDetail, saved);
    }
    const row = state.problems.find((p) => p.display_id === displayId);
    if (row) {
      row.status = saved.status;
      row.bookmarked = saved.bookmarked;
      row.has_notes = Boolean(saved.notes && saved.notes.trim());
      row.user_error = saved.user_error;
      row.user_error_note = saved.user_error_note || "";
      row.oj_error = resolveEffectiveError(row, saved);
    }
    updateStatusUI(saved.status);
    updateBookmarkUI(saved.bookmarked);
    if (errorFlagChanged && state.activeDetail && state.activeDetail.display_id === displayId) {
      renderErrorBanner(state.activeDetail, Boolean(opts.focusErrorInput));
    }
    await loadMeta();
    if (errorFlagChanged || errorNoteChanged) {
      await loadProblems();
    } else {
      renderCatalog();
      if (state.drawerOpen) renderQuickDrawer();
    }
  }

  // -------------------------------------------------------------------------
  // Backup Export / Import JSON
  // -------------------------------------------------------------------------
  async function exportProgressJson() {
    let entries = {};
    if (state.mode === "api") {
      const res = await apiFetch("./api/problems?visibility=all&sort=display_id");
      for (const p of res.items || []) {
        if (
          p.status !== "todo" ||
          p.bookmarked ||
          p.has_notes ||
          p.user_error !== null ||
          Boolean(p.user_error_note)
        ) {
          const d = await apiFetch(`./api/problems/${encodeURIComponent(p.display_id)}`);
          entries[p.display_id] = d.progress;
        }
      }
    } else {
      entries = { ...state.staticProgress };
    }

    const blob = new Blob(
      [JSON.stringify({ exported_at: new Date().toISOString(), progress: entries }, null, 2)],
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
          const body = {
            status: VALID_STATUSES.has(val.status) ? val.status : "todo",
            bookmarked: Boolean(val.bookmarked),
            notes: typeof val.notes === "string" ? val.notes : "",
            user_error_note: typeof val.user_error_note === "string" ? val.user_error_note : "",
          };
          if (typeof val.user_error === "boolean") {
            body.user_error = val.user_error;
          } else {
            body.clear_user_error = true;
          }
          await apiFetch(`./api/progress/${encodeURIComponent(did)}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
          });
          count++;
        }
      } else {
        const nextMap = { ...state.staticProgress };
        for (const [did, val] of Object.entries(map)) {
          if (!val || typeof val !== "object") continue;
          nextMap[did] = {
            status: VALID_STATUSES.has(val.status) ? val.status : "todo",
            bookmarked: Boolean(val.bookmarked),
            notes: typeof val.notes === "string" ? val.notes : "",
            user_error: typeof val.user_error === "boolean" ? val.user_error : null,
            user_error_note: typeof val.user_error_note === "string" ? val.user_error_note : "",
            updated_at: val.updated_at || new Date().toISOString(),
          };
          count++;
        }
        saveLocalProgressMap(nextMap);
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
      tech_stack: "",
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
    syncTechChipsActive();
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
    dom.btnFlagError.addEventListener("click", async () => {
      if (!state.activeDetail) return;
      const curIsError = Boolean(state.activeDetail.oj_error);
      const nextIsError = !curIsError;
      await saveProgress({ user_error: nextIsError }, { focusErrorInput: nextIsError });
      showToast(
        nextIsError
          ? `Đã đánh dấu bài lỗi ${state.activeDetail.display_id}`
          : `Đã bỏ đánh dấu lỗi ${state.activeDetail.display_id}`,
        nextIsError ? "Đã chuyển sang mục Bài lỗi — bạn có thể ghi chú lỗi ngay bên dưới" : "Đã chuyển khỏi mục Bài lỗi",
        nextIsError ? "info" : "success"
      );
    });

    dom.btnCopySubmitUrl.addEventListener("click", () => {
      if (state.activeDetail) {
        copyToClipboard(state.activeDetail.submit_url, `Đã copy link nộp bài ${state.activeDetail.display_id}`, true);
      }
    });
    dom.btnCopyDisplayId.addEventListener("click", copyActiveDisplayId);

    // Quick copy shortcuts in Reader view:
    //   1..9        -> Copy Sample Input #1..#9
    //   Shift+1..9  -> Copy Sample Output #1..#9
    //   C           -> Copy Problem Display ID (e.g. KTSTRING001)
    document.addEventListener("keydown", (e) => {
      if (e.isComposing || e.repeat) return;
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (state.page !== "reader" || !state.activeDetail) return;
      if (!dom.backupModal.classList.contains("hidden")) return;
      if (isTypingTarget(e.target) || isTypingTarget(document.activeElement)) return;

      if (e.code === "KeyC" && !e.shiftKey) {
        e.preventDefault();
        copyActiveDisplayId();
        return;
      }

      const digitMatch = /^(?:Digit|Numpad)([1-9])$/.exec(e.code);
      if (digitMatch) {
        e.preventDefault();
        const idx = Number(digitMatch[1]) - 1;
        copyActiveSample(idx, e.shiftKey);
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
