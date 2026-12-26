/* ==========================================================================
   PTIT OJ Archive — Pyodide Python 3 Sandbox Web Worker
   Runs untrusted user Python code in an isolated worker thread so TLE can
   be terminated cleanly without freezing the browser UI.
   ========================================================================== */

"use strict";

const PYODIDE_INDEX_URL = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";

let pyodideInstance = null;
let initPromise = null;

const RUNNER_BOOTSTRAP = `
import io
import sys
import traceback

def __ptit_exec_submission__(user_code, stdin_text):
    old_stdin, old_stdout, old_stderr = sys.stdin, sys.stdout, sys.stderr
    in_buf = io.StringIO(stdin_text)
    out_buf = io.StringIO()
    err_buf = io.StringIO()
    sys.stdin = in_buf
    sys.stdout = out_buf
    sys.stderr = err_buf
    ok = True
    is_syntax_err = False
    try:
        try:
            sys.setrecursionlimit(200000)
        except Exception:
            pass
        compiled = compile(user_code, "main.py", "exec")
        ns = {"__name__": "__main__"}
        exec(compiled, ns)
    except SyntaxError:
        ok = False
        is_syntax_err = True
        traceback.print_exc(file=err_buf)
    except SystemExit as exc:
        code = exc.code
        if code not in (None, 0):
            ok = False
            err_buf.write(f"SystemExit: {code}\\n")
    except Exception:
        ok = False
        traceback.print_exc(file=err_buf)
    finally:
        sys.stdin, sys.stdout, sys.stderr = old_stdin, old_stdout, old_stderr
    return (ok, is_syntax_err, out_buf.getvalue(), err_buf.getvalue())
`;

async function ensurePyodide() {
  if (pyodideInstance) return pyodideInstance;
  if (!initPromise) {
    initPromise = (async () => {
      self.postMessage({
        type: "status",
        message: "Đang nạp Python Sandbox (Pyodide lần đầu)...",
      });
      importScripts(PYODIDE_INDEX_URL + "pyodide.js");
      const py = await loadPyodide({ indexURL: PYODIDE_INDEX_URL });
      py.runPython(RUNNER_BOOTSTRAP);
      pyodideInstance = py;
      self.postMessage({ type: "ready" });
      return py;
    })().catch((err) => {
      initPromise = null;
      throw err;
    });
  }
  return initPromise;
}

self.onmessage = async (event) => {
  const msg = event.data || {};
  if (msg.type === "init") {
    try {
      await ensurePyodide();
      self.postMessage({ type: "init_ok", reqId: msg.reqId });
    } catch (err) {
      self.postMessage({
        type: "init_error",
        reqId: msg.reqId,
        error: String(err && err.message ? err.message : err),
      });
    }
    return;
  }

  if (msg.type === "run") {
    const reqId = msg.reqId;
    try {
      const py = await ensurePyodide();
      const execFn = py.globals.get("__ptit_exec_submission__");
      const t0 = performance.now();
      const proxy = execFn(String(msg.code || ""), String(msg.stdin || ""));
      const elapsedMs = Math.round((performance.now() - t0) * 10) / 10;
      const result = proxy.toJs();
      proxy.destroy();
      execFn.destroy();
      self.postMessage({
        type: "result",
        reqId,
        ok: Boolean(result[0]),
        isSyntaxError: Boolean(result[1]),
        stdout: String(result[2] || ""),
        stderr: String(result[3] || ""),
        time_ms: elapsedMs,
      });
    } catch (err) {
      self.postMessage({
        type: "result",
        reqId,
        ok: false,
        isSyntaxError: false,
        stdout: "",
        stderr: String(err && err.message ? err.message : err),
        time_ms: 0,
      });
    }
  }
};
