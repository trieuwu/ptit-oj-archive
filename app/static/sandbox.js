/* ==========================================================================
   PTIT OJ Archive — Dual-Mode Code Sandbox Engine
   - Local API mode: POST ./api/judge/{display_id}/run (native g++/gcc/python)
   - Static Web mode: Pyodide Web Worker (Python 3) + Wandbox API (C++17 / C)
   ========================================================================== */

(() => {
  "use strict";

  const TIER_ORDER = ["basic", "edge", "stress"];
  const MAX_PREVIEW_CHARS = 2500;
  const MAX_ERR_CHARS = 3000;
  const WANDBOX_URL = "https://wandbox.org/api/compile.json";

  const staticBundleCache = new Map();

  // -------------------------------------------------------------------------
  // Output Normalization & Diagnostic Helpers (matches app/runner/judge.py)
  // -------------------------------------------------------------------------
  function normalizeOutput(text) {
    if (!text) return "";
    const norm = String(text).replace(/\r\n/g, "\n").replace(/\r/g, "\n");
    const lines = norm.split("\n").map((line) => line.replace(/[ \t]+$/g, ""));
    while (lines.length && lines[lines.length - 1] === "") {
      lines.pop();
    }
    return lines.join("\n");
  }

  function truncateText(text, limit = MAX_PREVIEW_CHARS) {
    if (!text) return "";
    const s = String(text);
    if (s.length <= limit) return s;
    return `${s.slice(0, limit)}\n... (đã rút gọn ${s.length - limit} ký tự)`;
  }

  function summarizeDiff(expectedNorm, actualNorm) {
    if (!actualNorm && expectedNorm) {
      return "Chương trình không in ra dữ liệu nào (output rỗng).";
    }
    if (actualNorm && !expectedNorm) {
      return "Chương trình in dư dữ liệu so với đáp án rỗng.";
    }
    const expLines = expectedNorm.split("\n");
    const actLines = actualNorm.split("\n");
    if (expLines.length !== actLines.length) {
      let firstDiff = null;
      const minLen = Math.min(expLines.length, actLines.length);
      for (let i = 0; i < minLen; i++) {
        if (expLines[i] !== actLines[i]) {
          firstDiff = i + 1;
          break;
        }
      }
      if (firstDiff !== null) {
        return `Khác số dòng (thực tế ${actLines.length} dòng, kỳ vọng ${expLines.length} dòng) và sai bắt đầu từ dòng ${firstDiff}.`;
      }
      return `Khác số dòng (thực tế ${actLines.length} dòng, kỳ vọng ${expLines.length} dòng).`;
    }
    for (let i = 0; i < expLines.length; i++) {
      if (expLines[i] !== actLines[i]) {
        if (expLines[i].toLowerCase() === actLines[i].toLowerCase()) {
          return `Dòng ${i + 1}: sai chữ hoa/chữ thường so với định dạng yêu cầu.`;
        }
        if (expLines[i].trim().split(/\s+/).join(" ") === actLines[i].trim().split(/\s+/).join(" ")) {
          return `Dòng ${i + 1}: sai khoảng trắng giữa các phần tử.`;
        }
        return `Dòng ${i + 1}: giá trị kết quả chưa khớp đáp án.`;
      }
    }
    return "Kết quả chưa khớp đáp án.";
  }

  function computeTierScores(testResults) {
    const tiers = {
      basic: { earned: 0, total: 0, passed: 0, count: 0 },
      edge: { earned: 0, total: 0, passed: 0, count: 0 },
      stress: { earned: 0, total: 0, passed: 0, count: 0 },
    };
    for (const tr of testResults) {
      const tier = tiers[tr.tier] ? tr.tier : "basic";
      const weight = Number(tr.weight || 0);
      tiers[tier].count += 1;
      tiers[tier].total += weight;
      if (tr.passed) {
        tiers[tier].passed += 1;
        tiers[tier].earned += weight;
      }
    }
    return tiers;
  }

  function buildDiagnosis({
    testResults,
    mode,
    overallVerdict,
    score,
    tierScores,
    bruteforceHint,
    optimizationRoadmap,
    edgeCaseChecklist,
  }) {
    const solvedCapabilities = [];
    const nextSteps = [];
    const basicS = tierScores.basic;
    const edgeS = tierScores.edge;
    const stressS = tierScores.stress;

    if (basicS.count > 0 && basicS.passed === basicS.count) {
      solvedCapabilities.push({
        category: "tier",
        tier: "basic",
        title: `Hoàn thành nhóm Cơ bản (${basicS.earned}/${basicS.total} điểm)`,
        detail: "Đọc/ghi đúng định dạng I/O và xử lý chuẩn thuật toán nền tảng trên các bộ test nhỏ/mẫu.",
      });
    }
    if (edgeS.count > 0 && edgeS.passed === edgeS.count) {
      solvedCapabilities.push({
        category: "tier",
        tier: "edge",
        title: `Vượt qua toàn bộ Edge Cases (${edgeS.earned}/${edgeS.total} điểm)`,
        detail: "Đã kiểm soát chính xác các trường hợp biên và bẫy đặc biệt của bài toán.",
      });
    }
    if (stressS.count > 0 && stressS.passed === stressS.count) {
      solvedCapabilities.push({
        category: "tier",
        tier: "stress",
        title: `Đạt chuẩn Giới hạn tối đa (${stressS.earned}/${stressS.total} điểm)`,
        detail: "Độ phức tạp thời gian, bộ nhớ và kiểu dữ liệu đáp ứng trọn vẹn giới hạn lớn nhất.",
      });
    }

    for (const tr of testResults) {
      if (!tr.passed) continue;
      if (tr.tier === "edge" || tr.tier === "stress" || basicS.passed < basicS.count) {
        solvedCapabilities.push({
          category: tr.tier,
          tier: tr.tier,
          title: `Test #${tr.id}: ${tr.label}`,
          detail: tr.case_desc || `Đạt AC (${tr.time_ms} ms).`,
        });
      }
    }

    if (overallVerdict === "CE") {
      nextSteps.push({
        stage: "compile",
        severity: "error",
        title: "Lỗi biên dịch (Compile Error)",
        summary: "Mã nguồn chưa biên dịch được. Hãy sửa lỗi cú pháp/khai báo thư viện trước khi chạy test.",
        hint: bruteforceHint || "Kiểm tra lại #include, dấu chấm phẩy, kiểu dữ liệu và tên biến.",
        failed_cases: [],
      });
    } else {
      const failedBasic = testResults.filter((t) => t.tier === "basic" && !t.passed);
      const failedEdge = testResults.filter((t) => t.tier === "edge" && !t.passed);
      const failedStress = testResults.filter((t) => t.tier === "stress" && !t.passed);

      const packFailed = (cases) =>
        cases.map((c) => ({
          id: c.id,
          tier: c.tier,
          label: c.label,
          case_desc: c.case_desc,
          verdict: c.verdict,
          time_ms: c.time_ms,
          thinking_nudge: c.thinking_nudge,
          diff_note: c.diff_note || "",
        }));

      if (failedBasic.length || (mode === "full" && score < 30)) {
        const firstV = failedBasic[0]?.verdict || overallVerdict;
        const parts = [`Bài nộp mới qua ${basicS.passed}/${basicS.count} test cơ bản.`];
        if (firstV === "RE") {
          parts.push("Chương trình gặp lỗi thực thi (Runtime Error — kiểm tra chia 0, truy cập ngoài mảng hoặc đọc input).");
        } else if (firstV === "TLE") {
          parts.push("Chương trình bị quá thời gian ngay trên test nhỏ (kiểm tra vòng lặp vô hạn hoặc điều kiện dừng).");
        } else {
          parts.push("Kiểm tra lại logic nền tảng, cách đọc nhiều bộ test T và định dạng in kết quả.");
        }
        nextSteps.push({
          stage: "basic",
          severity: "error",
          title: "Chưa đạt mốc Cơ bản (30% mở khóa gợi ý)",
          summary: parts.join(" "),
          hint: bruteforceHint || "Hãy xây dựng lời giải thẳng (bruteforce) vượt qua hết test mẫu trước.",
          failed_cases: packFailed(failedBasic),
        });
      }

      if (failedEdge.length) {
        nextSteps.push({
          stage: "edge",
          severity: "warn",
          title: `Còn hụt ${failedEdge.length}/${edgeS.count} trường hợp đặc biệt (Edge Cases)`,
          summary: `Bạn đã xử lý đúng ${edgeS.passed}/${edgeS.count} edge case. Hãy rà soát chính xác từng trường hợp đang sai dưới đây để hoàn thiện logic:`,
          hint: "Tập trung kiểm tra các điều kiện biên, giá trị cực tiểu/cực đại, tràn số và định dạng đầu vào đặc biệt.",
          failed_cases: packFailed(failedEdge),
        });
      }

      if (failedStress.length) {
        const hasTle = failedStress.some((c) => c.verdict === "TLE");
        const hasRe = failedStress.some((c) => c.verdict === "RE");
        let stressSummary =
          "Sai kết quả (WA) khi dữ liệu lớn — thường do tràn số nguyên 32-bit (cần dùng long long / int64), thiếu phép chia dư modulo hoặc sai số dấu phẩy động.";
        if (hasTle) {
          stressSummary =
            "Logic cơ bản đã hoạt động nhưng bị quá thời gian (TLE) khi dữ liệu đạt giới hạn tối đa. Cần giảm độ phức tạp thuật toán hoặc tối ưu I/O.";
        } else if (hasRe) {
          stressSummary =
            "Gặp lỗi thực thi (RE) ở dữ liệu lớn — thường do tràn ngăn xếp đệ quy, cấp phát mảng thiếu kích thước hoặc bộ nhớ.";
        }
        nextSteps.push({
          stage: "stress",
          severity: "warn",
          title: `Cần tối ưu cho Giới hạn tối đa (${stressS.passed}/${stressS.count} Stress AC)`,
          summary: stressSummary,
          hint: optimizationRoadmap || "Đánh giá lại độ phức tạp thời gian/không gian theo ràng buộc lớn nhất của đề bài.",
          failed_cases: packFailed(failedStress),
        });
      }

      if (!nextSteps.length) {
        if (mode === "full" && score >= 100) {
          nextSteps.push({
            stage: "mastered",
            severity: "success",
            title: "Hoàn thành xuất sắc 100% AC!",
            summary:
              "Bài nộp đã vượt qua trọn vẹn cả 3 tầng kiểm thử: Cơ bản (30%) + Toàn bộ Edge Cases (40%) + Giới hạn tối đa (30%).",
            hint: "Bạn có thể đối chiếu thêm với Lời giải tham khảo bên dưới để rút gọn cài đặt nếu cần.",
            failed_cases: [],
          });
        } else if (mode === "sample") {
          nextSteps.push({
            stage: "sample_ok",
            severity: "success",
            title: "Đã vượt qua toàn bộ test Cơ bản!",
            summary:
              "Code chạy đúng nhóm test cơ bản. Hãy bấm 'Chấm toàn bộ (10 test phân tầng)' để kiểm tra Edge Cases, Stress Tests và mở khóa gợi ý tối ưu.",
            hint: "",
            failed_cases: [],
          });
        }
      }
    }

    let milestone = "Chưa đạt mốc 30%";
    if (mode === "sample") {
      milestone =
        basicS.count > 0 && basicS.passed === basicS.count
          ? "Qua nhóm Cơ bản (Chạy thử)"
          : "Đang kiểm tra Cơ bản";
    } else if (score >= 100) {
      milestone = "Hoàn hảo 100% AC";
    } else if (score >= 70) {
      milestone = "Vững Edge Cases (≥ 70%)";
    } else if (score >= 30) {
      milestone = "Đã mở khóa gợi ý (≥ 30%)";
    }

    return {
      milestone,
      solved_capabilities: solvedCapabilities,
      next_steps: nextSteps,
      thinking_guidance: nextSteps,
      edge_case_count: Array.isArray(edgeCaseChecklist) ? edgeCaseChecklist.length : 0,
    };
  }

  // -------------------------------------------------------------------------
  // Starter Templates
  // -------------------------------------------------------------------------
  function getStarterCode(language, displayId = "") {
    const tag = displayId ? `// ${displayId}\n` : "";
    if (language === "python3") {
      const pyTag = displayId ? `# ${displayId}\n` : "";
      return (
        pyTag +
        "import sys\n\n" +
        "def solve():\n" +
        "    data = sys.stdin.read().split()\n" +
        "    if not data:\n" +
        "        return\n" +
        "    # Viết lời giải của bạn tại đây\n" +
        "    pass\n\n" +
        "if __name__ == '__main__':\n" +
        "    solve()\n"
      );
    }
    if (language === "c") {
      return (
        tag +
        "#include <stdio.h>\n\n" +
        "int main(void) {\n" +
        "    // Viết lời giải của bạn tại đây\n" +
        "    return 0;\n" +
        "}\n"
      );
    }
    return (
      tag +
      "#include <bits/stdc++.h>\n" +
      "using namespace std;\n\n" +
      "int main() {\n" +
      "    ios::sync_with_stdio(false);\n" +
      "    cin.tie(nullptr);\n\n" +
      "    // Viết lời giải của bạn tại đây\n" +
      "    return 0;\n" +
      "}\n"
    );
  }

  // -------------------------------------------------------------------------
  // Pyodide Worker Manager (for Static Web Mode Python 3)
  // -------------------------------------------------------------------------
  let pyWorker = null;
  let pyWorkerReady = false;
  let pyReqCounter = 0;

  function resetPyWorker() {
    if (pyWorker) {
      try {
        pyWorker.terminate();
      } catch (_) {}
      pyWorker = null;
    }
    pyWorkerReady = false;
  }

  function ensurePyWorkerReady(onStatus) {
    if (pyWorker && pyWorkerReady) {
      return Promise.resolve(pyWorker);
    }
    return new Promise((resolve, reject) => {
      if (!pyWorker) {
        pyWorker = new Worker("./pyodide-worker.js");
      }
      const reqId = ++pyReqCounter;
      const timer = setTimeout(() => {
        resetPyWorker();
        reject(new Error("Quá thời gian nạp Pyodide (kiểm tra kết nối mạng tới jsDelivr)."));
      }, 60000);

      const onMsg = (e) => {
        const msg = e.data || {};
        if (msg.type === "status" && typeof onStatus === "function") {
          onStatus(msg.message || "Đang nạp Python Sandbox...");
        } else if (msg.type === "ready" || (msg.type === "init_ok" && msg.reqId === reqId)) {
          clearTimeout(timer);
          pyWorker.removeEventListener("message", onMsg);
          pyWorker.removeEventListener("error", onErr);
          pyWorkerReady = true;
          resolve(pyWorker);
        } else if (msg.type === "init_error" && msg.reqId === reqId) {
          clearTimeout(timer);
          pyWorker.removeEventListener("message", onMsg);
          pyWorker.removeEventListener("error", onErr);
          resetPyWorker();
          reject(new Error(msg.error || "Không thể khởi tạo Pyodide Worker."));
        }
      };

      const onErr = (err) => {
        clearTimeout(timer);
        resetPyWorker();
        reject(new Error(err?.message || "Lỗi khởi tạo Pyodide Worker."));
      };

      pyWorker.addEventListener("message", onMsg);
      pyWorker.addEventListener("error", onErr);
      pyWorker.postMessage({ type: "init", reqId });
    });
  }

  async function runPyodideSingleTest(code, stdin, timeoutMs, onStatus) {
    const worker = await ensurePyWorkerReady(onStatus);
    return new Promise((resolve) => {
      const reqId = ++pyReqCounter;
      let done = false;

      const timer = setTimeout(() => {
        if (done) return;
        done = true;
        resetPyWorker();
        resolve({
          ok: false,
          tle: true,
          isSyntaxError: false,
          stdout: "",
          stderr: "",
          time_ms: timeoutMs,
        });
      }, timeoutMs);

      const onMsg = (e) => {
        const msg = e.data || {};
        if (msg.type === "result" && msg.reqId === reqId) {
          if (done) return;
          done = true;
          clearTimeout(timer);
          worker.removeEventListener("message", onMsg);
          worker.removeEventListener("error", onErr);
          resolve({
            ok: Boolean(msg.ok),
            tle: false,
            isSyntaxError: Boolean(msg.isSyntaxError),
            stdout: String(msg.stdout || ""),
            stderr: String(msg.stderr || ""),
            time_ms: Number(msg.time_ms || 0),
          });
        }
      };

      const onErr = (err) => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        resetPyWorker();
        resolve({
          ok: false,
          tle: false,
          isSyntaxError: false,
          stdout: "",
          stderr: String(err?.message || "Worker runtime error"),
          time_ms: 0,
        });
      };

      worker.addEventListener("message", onMsg);
      worker.addEventListener("error", onErr);
      worker.postMessage({ type: "run", reqId, code, stdin });
    });
  }

  // -------------------------------------------------------------------------
  // Wandbox API Runner (for Static Web Mode C++17 / C)
  // -------------------------------------------------------------------------
  async function runWandboxSingleTest(language, code, stdin, timeoutMs) {
    const payload =
      language === "c"
        ? { compiler: "gcc-head-c", options: "warning", code, stdin }
        : { compiler: "gcc-head", options: "c++17,warning", code, stdin };

    const controller = new AbortController();
    const fetchLimit = Math.max(15000, timeoutMs + 8000);
    const timer = setTimeout(() => controller.abort(), fetchLimit);
    const t0 = performance.now();

    try {
      const resp = await fetch(WANDBOX_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      const elapsedMs = Math.round((performance.now() - t0) * 10) / 10;
      if (!resp.ok) {
        throw new Error(`Wandbox HTTP ${resp.status}`);
      }
      const data = await resp.json();
      const statusStr = data.status != null ? String(data.status) : "";
      const compErr = String(data.compiler_error || "").trim();
      const compMsg = String(data.compiler_message || "").trim();
      const progOut = String(data.program_output || "");
      const progErr = String(data.program_error || "").trim();
      const signal = String(data.signal || "").trim();

      const isCompileError =
        Boolean(compErr || compMsg) &&
        statusStr !== "0" &&
        !progOut &&
        !progErr &&
        !signal;

      if (isCompileError) {
        return {
          compileError: truncateText(compErr || compMsg, MAX_ERR_CHARS),
          tle: false,
          ok: false,
          stdout: "",
          stderr: "",
          time_ms: elapsedMs,
        };
      }

      const sigUpper = signal.toUpperCase();
      if (sigUpper.includes("XCPU") || sigUpper.includes("KILL") || sigUpper.includes("TERM")) {
        return {
          compileError: "",
          tle: true,
          ok: false,
          stdout: progOut,
          stderr: progErr || signal,
          time_ms: elapsedMs,
        };
      }

      const ok = statusStr === "0" && !signal;
      return {
        compileError: "",
        tle: false,
        ok,
        stdout: progOut,
        stderr: progErr || (signal ? `Signal: ${signal}` : ""),
        time_ms: elapsedMs,
      };
    } catch (err) {
      const elapsedMs = Math.round((performance.now() - t0) * 10) / 10;
      if (err && err.name === "AbortError") {
        return {
          compileError: "",
          tle: true,
          ok: false,
          stdout: "",
          stderr: "Quá thời gian phản hồi từ Wandbox.",
          time_ms: elapsedMs,
        };
      }
      throw new Error(
        `Không thể kết nối Wandbox để biên dịch C/C++ (${err.message || err}). Bạn có thể chuyển sang Python 3 (chạy offline trên trình duyệt) hoặc dùng chế độ Local Server.`
      );
    } finally {
      clearTimeout(timer);
    }
  }

  // -------------------------------------------------------------------------
  // Judge Bundle Loading (Dual-Mode)
  // -------------------------------------------------------------------------
  function summarizeTiersForMeta(tests) {
    const summary = {
      basic: { count: 0, weight: 0 },
      edge: { count: 0, weight: 0 },
      stress: { count: 0, weight: 0 },
    };
    for (const t of tests || []) {
      const tier = summary[t.tier] ? t.tier : "basic";
      summary[tier].count += 1;
      summary[tier].weight += Number(t.weight || 10);
    }
    return summary;
  }

  async function loadJudgeBundle(mode, displayId, forceRefresh = false) {
    if (mode === "api") {
      const resp = await fetch(`./api/judge/${encodeURIComponent(displayId)}`, {
        cache: "no-store",
      });
      if (!resp.ok) {
        throw new Error(`Không tải được dữ liệu Sandbox (HTTP ${resp.status})`);
      }
      return resp.json();
    }

    const cacheKey = String(displayId);
    if (!forceRefresh && staticBundleCache.has(cacheKey)) {
      return staticBundleCache.get(cacheKey);
    }

    const resp = await fetch(`./data/judge/${encodeURIComponent(displayId)}.json`, {
      cache: "no-store",
    });
    if (!resp.ok) {
      return {
        display_id: displayId,
        has_judge: false,
        test_count: 0,
        tier_summary: summarizeTiersForMeta([]),
        bruteforce_hint: "",
        edge_case_checklist: [],
        optimization_roadmap: "",
        reference_lang: "python3",
        reference_code: "",
        tests: [],
        tests_preview: [],
      };
    }

    const raw = await resp.json();
    const tests = Array.isArray(raw.tests) ? raw.tests : [];
    const normalized = {
      display_id: raw.display_id || displayId,
      has_judge: tests.length > 0,
      reference_lang: raw.reference_lang || "python3",
      reference_code: raw.reference_code || "",
      bruteforce_hint: raw.bruteforce_hint || "",
      edge_case_checklist: Array.isArray(raw.edge_case_checklist) ? raw.edge_case_checklist : [],
      edge_case_count: Array.isArray(raw.edge_case_checklist) ? raw.edge_case_checklist.length : 0,
      optimization_roadmap: raw.optimization_roadmap || "",
      test_count: tests.length,
      tier_summary: summarizeTiersForMeta(tests),
      tests,
      tests_preview: tests.map((t, idx) => {
        const tier = TIER_ORDER.includes(t.tier) ? t.tier : "basic";
        const showIo = t.show_io !== undefined ? Boolean(t.show_io) : tier === "basic";
        const item = {
          id: Number(t.id || idx + 1),
          tier,
          weight: Number(t.weight || 10),
          label: String(t.label || `Test #${idx + 1}`),
          case_desc: String(t.case_desc || ""),
          show_io: showIo,
        };
        if (showIo) {
          item.input = String(t.input || "");
          item.expected_output = String(t.expected_output || "");
        }
        return item;
      }),
    };
    staticBundleCache.set(cacheKey, normalized);
    return normalized;
  }

  // -------------------------------------------------------------------------
  // Run Submission (Local API or Browser Static Sandbox)
  // -------------------------------------------------------------------------
  function evaluateTestOutput(testObj, idx, execRes, timeoutMs) {
    const tier = TIER_ORDER.includes(testObj.tier) ? testObj.tier : "basic";
    const weight = Number(testObj.weight || 10);
    const showIo = testObj.show_io !== undefined ? Boolean(testObj.show_io) : tier === "basic";
    const rawIn = String(testObj.input || "");
    const rawExp = String(testObj.expected_output || "");
    const expNorm = normalizeOutput(rawExp);

    let verdict = "AC";
    let diffNote = "";
    if (execRes.tle) {
      verdict = "TLE";
      diffNote = `Vượt quá giới hạn thời gian (${(timeoutMs / 1000).toFixed(1)}s).`;
    } else if (!execRes.ok) {
      verdict = "RE";
      diffNote = "Chương trình gặp lỗi thực thi (Runtime Error).";
    } else {
      const actNorm = normalizeOutput(execRes.stdout);
      if (actNorm === expNorm) {
        verdict = "AC";
      } else {
        verdict = "WA";
        diffNote = summarizeDiff(expNorm, actNorm);
      }
    }

    const passed = verdict === "AC";
    return {
      id: Number(testObj.id || idx + 1),
      tier,
      weight,
      label: String(testObj.label || `Test #${idx + 1}`),
      case_desc: String(testObj.case_desc || ""),
      thinking_nudge: String(testObj.thinking_nudge || ""),
      show_io: showIo,
      verdict,
      passed,
      earned: passed ? weight : 0,
      time_ms: Number(execRes.time_ms || 0),
      stderr: execRes.stderr ? truncateText(execRes.stderr, 1200) : "",
      diff_note: diffNote,
      input_preview: showIo ? truncateText(rawIn) : null,
      expected_preview: showIo ? truncateText(rawExp) : null,
      actual_preview: showIo ? truncateText(execRes.stdout || "") : null,
    };
  }

  function makeCompileErrorReport(language, runMode, engine, selected, compileError, bundle) {
    const ceResults = selected.map((t, idx) => {
      const tier = TIER_ORDER.includes(t.tier) ? t.tier : "basic";
      const showIo = t.show_io !== undefined ? Boolean(t.show_io) : tier === "basic";
      return {
        id: Number(t.id || idx + 1),
        tier,
        weight: Number(t.weight || 10),
        label: String(t.label || `Test #${idx + 1}`),
        case_desc: String(t.case_desc || ""),
        thinking_nudge: String(t.thinking_nudge || ""),
        show_io: showIo,
        verdict: "CE",
        passed: false,
        earned: 0,
        time_ms: 0,
        stderr: "",
        diff_note: "Không thể chạy do lỗi biên dịch.",
        input_preview: showIo ? truncateText(String(t.input || "")) : null,
        expected_preview: showIo ? truncateText(String(t.expected_output || "")) : null,
        actual_preview: null,
      };
    });
    const tierScores = computeTierScores(ceResults);
    const diagnosis = buildDiagnosis({
      testResults: ceResults,
      mode: runMode,
      overallVerdict: "CE",
      score: 0,
      tierScores,
      bruteforceHint: bundle.bruteforce_hint || "",
      optimizationRoadmap: bundle.optimization_roadmap || "",
      edgeCaseChecklist: bundle.edge_case_checklist || [],
    });
    return {
      language,
      mode: runMode,
      engine,
      overall_verdict: "CE",
      compile_error: compileError,
      score: 0,
      earned_weight: 0,
      total_weight: ceResults.reduce((s, r) => s + r.weight, 0),
      passed_count: 0,
      total_count: ceResults.length,
      max_time_ms: 0,
      hint_unlocked: false,
      tier_scores: tierScores,
      tests: ceResults,
      diagnosis,
    };
  }

  async function runSubmission({
    mode,
    displayId,
    language,
    code,
    runMode = "full",
    timeLimitMs = 1000,
    judgeBundle = null,
    onProgress = null,
  }) {
    const notify = (text) => {
      if (typeof onProgress === "function") onProgress(text);
    };

    if (mode === "api") {
      notify(
        runMode === "sample"
          ? "Đang biên dịch & chạy nhóm test Cơ bản (Local)..."
          : "Đang biên dịch & chấm toàn bộ 10 test (Local)..."
      );
      const resp = await fetch(`./api/judge/${encodeURIComponent(displayId)}/run`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language, code, mode: runMode }),
      });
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

    // Static / GitHub Pages Mode
    const bundle = judgeBundle || (await loadJudgeBundle("static", displayId));
    const allTests = Array.isArray(bundle.tests) ? bundle.tests : [];
    if (!allTests.length) {
      throw new Error("Bài này chưa có bộ test Sandbox.");
    }

    let selected =
      runMode === "sample"
        ? allTests.filter((t) => String(t.tier || "").toLowerCase() === "basic")
        : allTests.slice();
    if (!selected.length) {
      selected = allTests.filter((t) => t.show_io);
      if (!selected.length) selected = allTests.slice(0, 3);
    }

    const tlMs = Math.max(200, Number(timeLimitMs || 1000));
    const results = new Array(selected.length);
    const engine = language === "python3" ? "pyodide" : "wandbox";

    if (language === "python3") {
      const timeoutMs = Math.max(2000, Math.round(tlMs * 3.0));
      await ensurePyWorkerReady((msg) => notify(msg));
      for (let i = 0; i < selected.length; i++) {
        notify(`Đang chấm test ${i + 1}/${selected.length} (Python 3 WASM)...`);
        const t = selected[i];
        const execRes = await runPyodideSingleTest(code, String(t.input || ""), timeoutMs, notify);
        if (i === 0 && execRes.isSyntaxError) {
          return makeCompileErrorReport(
            language,
            runMode,
            engine,
            selected,
            truncateText(execRes.stderr, MAX_ERR_CHARS),
            bundle
          );
        }
        results[i] = evaluateTestOutput(t, i, execRes, timeoutMs);
      }
    } else {
      // C++17 / C via Wandbox API: test #1 first to catch CE early
      const timeoutMs = Math.max(2000, Math.round(tlMs * 2.0));
      notify(`Đang biên dịch & chấm test 1/${selected.length} (Wandbox)...`);
      const firstRes = await runWandboxSingleTest(language, code, String(selected[0].input || ""), timeoutMs);
      if (firstRes.compileError) {
        return makeCompileErrorReport(language, runMode, engine, selected, firstRes.compileError, bundle);
      }
      results[0] = evaluateTestOutput(selected[0], 0, firstRes, timeoutMs);

      let completed = 1;
      for (let i = 1; i < selected.length; i += 2) {
        const batchIndices = [i];
        if (i + 1 < selected.length) batchIndices.push(i + 1);
        notify(
          `Đang chấm test ${Math.min(completed + 1, selected.length)}–${Math.min(
            completed + batchIndices.length,
            selected.length
          )}/${selected.length} (Wandbox)...`
        );
        const batchResults = await Promise.all(
          batchIndices.map(async (idx) => {
            const t = selected[idx];
            const r = await runWandboxSingleTest(language, code, String(t.input || ""), timeoutMs);
            return { idx, r };
          })
        );
        for (const { idx, r } of batchResults) {
          results[idx] = evaluateTestOutput(selected[idx], idx, r, timeoutMs);
          completed += 1;
        }
      }
    }

    const tierScores = computeTierScores(results);
    const earnedWeight = results.reduce((s, r) => s + r.earned, 0);
    const totalWeight = results.reduce((s, r) => s + r.weight, 0);
    const passedCount = results.filter((r) => r.passed).length;
    const totalCount = results.length;
    const maxTimeMs = Math.round(results.reduce((m, r) => Math.max(m, r.time_ms || 0), 0) * 10) / 10;

    let score = earnedWeight;
    if (runMode === "full") {
      score = totalWeight === 100 ? earnedWeight : totalWeight > 0 ? Math.round((earnedWeight / totalWeight) * 100) : 0;
    }

    let overallVerdict = "WA";
    if (totalCount > 0 && passedCount === totalCount) {
      overallVerdict = "AC";
    } else if (passedCount > 0) {
      overallVerdict = "PAC";
    } else if (results.some((r) => r.verdict === "RE")) {
      overallVerdict = "RE";
    } else if (results.some((r) => r.verdict === "TLE")) {
      overallVerdict = "TLE";
    }

    const hintUnlocked = Boolean(runMode === "full" && score >= 30);
    const diagnosis = buildDiagnosis({
      testResults: results,
      mode: runMode,
      overallVerdict,
      score,
      tierScores,
      bruteforceHint: bundle.bruteforce_hint || "",
      optimizationRoadmap: bundle.optimization_roadmap || "",
      edgeCaseChecklist: bundle.edge_case_checklist || [],
    });

    return {
      display_id: displayId,
      language,
      mode: runMode,
      engine,
      overall_verdict: overallVerdict,
      compile_error: "",
      score,
      earned_weight: earnedWeight,
      total_weight: totalWeight,
      passed_count: passedCount,
      total_count: totalCount,
      max_time_ms: maxTimeMs,
      hint_unlocked: hintUnlocked,
      tier_scores: tierScores,
      tests: results,
      diagnosis,
      reference_lang: bundle.reference_lang || "python3",
      reference_code: bundle.reference_code || "",
      edge_case_checklist: bundle.edge_case_checklist || [],
      optimization_roadmap: bundle.optimization_roadmap || "",
    };
  }

  window.PTITSandbox = {
    normalizeOutput,
    summarizeDiff,
    computeTierScores,
    buildDiagnosis,
    getStarterCode,
    loadJudgeBundle,
    runSubmission,
  };
})();
