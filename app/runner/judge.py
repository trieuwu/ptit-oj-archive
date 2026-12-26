"""Local sandbox code compiler, runner, and tiered diagnostic judge.

Supports C++17 (`g++`), C (`gcc`), and Python 3 (`python`).
Executes submissions inside isolated temporary directories under `temp_run/`
and always cleans up temporary files.
"""

from __future__ import annotations

import os
import shutil
import subprocess
import sys
import tempfile
import time
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

ROOT_DIR = Path(__file__).resolve().parent.parent.parent
TEMP_ROOT = ROOT_DIR / "temp_run"

SUPPORTED_LANGUAGES = {"cpp17", "c", "python3"}
TIER_ORDER = ("basic", "edge", "stress")
TIER_LABELS = {
    "basic": "Cơ bản (Bruteforce)",
    "edge": "Edge Cases",
    "stress": "Giới hạn lớn (Stress)",
}

MAX_PREVIEW_CHARS = 2500
MAX_ERR_CHARS = 3000

_SUBPROCESS_FLAGS = getattr(subprocess, "CREATE_NO_WINDOW", 0) if os.name == "nt" else 0


def normalize_output(text: Optional[str]) -> str:
    """Normalize stdout for standard OJ comparison.

    - Converts CRLF / CR to LF.
    - Trims trailing whitespace on each line.
    - Removes trailing blank lines at end of output.
    """
    if not text:
        return ""
    norm = text.replace("\r\n", "\n").replace("\r", "\n")
    lines = [line.rstrip() for line in norm.split("\n")]
    while lines and lines[-1] == "":
        lines.pop()
    return "\n".join(lines)


def _truncate(text: Optional[str], limit: int = MAX_PREVIEW_CHARS) -> str:
    if not text:
        return ""
    if len(text) <= limit:
        return text
    omitted = len(text) - limit
    return f"{text[:limit]}\n... (đã rút gọn {omitted} ký tự)"


def _summarize_diff(expected_norm: str, actual_norm: str) -> str:
    """Return a concise Vietnamese hint about how actual output differs from expected."""
    if not actual_norm and expected_norm:
        return "Chương trình không in ra dữ liệu nào (output rỗng)."
    if actual_norm and not expected_norm:
        return "Chương trình in dư dữ liệu so với đáp án rỗng."

    exp_lines = expected_norm.split("\n")
    act_lines = actual_norm.split("\n")

    if len(exp_lines) != len(act_lines):
        first_diff = None
        for idx, (e_line, a_line) in enumerate(zip(exp_lines, act_lines), start=1):
            if e_line != a_line:
                first_diff = idx
                break
        if first_diff is not None:
            return (
                f"Khác số dòng (thực tế {len(act_lines)} dòng, kỳ vọng {len(exp_lines)} dòng) "
                f"và sai bắt đầu từ dòng {first_diff}."
            )
        return f"Khác số dòng (thực tế {len(act_lines)} dòng, kỳ vọng {len(exp_lines)} dòng)."

    for idx, (e_line, a_line) in enumerate(zip(exp_lines, act_lines), start=1):
        if e_line != a_line:
            if e_line.lower() == a_line.lower():
                return f"Dòng {idx}: sai chữ hoa/chữ thường so với định dạng yêu cầu."
            if e_line.split() == a_line.split():
                return f"Dòng {idx}: sai khoảng trắng giữa các phần tử."
            return f"Dòng {idx}: giá trị kết quả chưa khớp đáp án."

    return "Kết quả chưa khớp đáp án."


def _compute_tier_scores(test_results: List[Dict[str, Any]]) -> Dict[str, Dict[str, int]]:
    tiers: Dict[str, Dict[str, int]] = {
        t: {"earned": 0, "total": 0, "passed": 0, "count": 0} for t in TIER_ORDER
    }
    for tr in test_results:
        tier = tr.get("tier")
        if tier not in tiers:
            tier = "basic"
        weight = int(tr.get("weight") or 0)
        tiers[tier]["count"] += 1
        tiers[tier]["total"] += weight
        if tr.get("passed"):
            tiers[tier]["passed"] += 1
            tiers[tier]["earned"] += weight
    return tiers


def _build_diagnosis(
    *,
    test_results: List[Dict[str, Any]],
    mode: str,
    compile_error: str,
    overall_verdict: str,
    score: int,
    tier_scores: Dict[str, Dict[str, int]],
    bruteforce_hint: str,
    optimization_roadmap: str,
    edge_case_checklist: List[str],
) -> Dict[str, Any]:
    solved_capabilities: List[Dict[str, str]] = []
    next_steps: List[Dict[str, Any]] = []

    basic_s = tier_scores["basic"]
    edge_s = tier_scores["edge"]
    stress_s = tier_scores["stress"]

    # 1. What the user ALREADY solved
    if basic_s["count"] > 0 and basic_s["passed"] == basic_s["count"]:
        solved_capabilities.append(
            {
                "category": "tier",
                "tier": "basic",
                "title": f"Hoàn thành nhóm Cơ bản ({basic_s['earned']}/{basic_s['total']} điểm)",
                "detail": "Đọc/ghi đúng định dạng I/O và xử lý chuẩn thuật toán nền tảng trên các bộ test nhỏ/mẫu.",
            }
        )
    if edge_s["count"] > 0 and edge_s["passed"] == edge_s["count"]:
        solved_capabilities.append(
            {
                "category": "tier",
                "tier": "edge",
                "title": f"Vượt qua toàn bộ Edge Cases ({edge_s['earned']}/{edge_s['total']} điểm)",
                "detail": "Đã kiểm soát chính xác các trường hợp biên và bẫy đặc biệt của bài toán.",
            }
        )
    if stress_s["count"] > 0 and stress_s["passed"] == stress_s["count"]:
        solved_capabilities.append(
            {
                "category": "tier",
                "tier": "stress",
                "title": f"Đạt chuẩn Giới hạn tối đa ({stress_s['earned']}/{stress_s['total']} điểm)",
                "detail": "Độ phức tạp thời gian, bộ nhớ và kiểu dữ liệu đáp ứng trọn vẹn giới hạn lớn nhất.",
            }
        )

    for tr in test_results:
        if not tr["passed"]:
            continue
        tier = tr["tier"]
        # Always highlight passed edge/stress tests, plus passed basic tests if basic tier is partial
        if tier in ("edge", "stress") or basic_s["passed"] < basic_s["count"]:
            solved_capabilities.append(
                {
                    "category": tier,
                    "tier": tier,
                    "title": f"Test #{tr['id']}: {tr['label']}",
                    "detail": tr["case_desc"] or f"Đạt AC ({tr['time_ms']} ms).",
                }
            )

    # 2. Structured coaching for failing groups
    if overall_verdict == "CE":
        next_steps.append(
            {
                "stage": "compile",
                "severity": "error",
                "title": "Lỗi biên dịch (Compile Error)",
                "summary": "Mã nguồn chưa biên dịch được. Hãy sửa lỗi cú pháp/khai báo thư viện trước khi chạy test.",
                "hint": bruteforce_hint or "Kiểm tra lại #include, dấu chấm phẩy, kiểu dữ liệu và tên biến.",
                "failed_cases": [],
            }
        )
    else:
        failed_basic = [t for t in test_results if t["tier"] == "basic" and not t["passed"]]
        failed_edge = [t for t in test_results if t["tier"] == "edge" and not t["passed"]]
        failed_stress = [t for t in test_results if t["tier"] == "stress" and not t["passed"]]

        def _pack_failed(cases: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
            return [
                {
                    "id": c["id"],
                    "tier": c["tier"],
                    "label": c["label"],
                    "case_desc": c["case_desc"],
                    "verdict": c["verdict"],
                    "time_ms": c["time_ms"],
                    "thinking_nudge": c["thinking_nudge"],
                    "diff_note": c.get("diff_note") or "",
                }
                for c in cases
            ]

        if failed_basic or (mode == "full" and score < 30):
            first_v = failed_basic[0]["verdict"] if failed_basic else overall_verdict
            summary_parts = [
                f"Bài nộp mới qua {basic_s['passed']}/{basic_s['count']} test cơ bản."
            ]
            if first_v == "RE":
                summary_parts.append("Chương trình gặp lỗi thực thi (Runtime Error — kiểm tra chia 0, truy cập ngoài mảng hoặc đọc input).")
            elif first_v == "TLE":
                summary_parts.append("Chương trình bị quá thời gian ngay trên test nhỏ (kiểm tra vòng lặp vô hạn hoặc điều kiện dừng).")
            else:
                summary_parts.append("Kiểm tra lại logic nền tảng, cách đọc nhiều bộ test T và định dạng in kết quả.")
            next_steps.append(
                {
                    "stage": "basic",
                    "severity": "error",
                    "title": "Chưa đạt mốc Cơ bản (30% mở khóa gợi ý)",
                    "summary": " ".join(summary_parts),
                    "hint": bruteforce_hint or "Hãy xây dựng lời giải thẳng (bruteforce) vượt qua hết test mẫu trước.",
                    "failed_cases": _pack_failed(failed_basic),
                }
            )

        if failed_edge:
            next_steps.append(
                {
                    "stage": "edge",
                    "severity": "warn",
                    "title": f"Còn hụt {len(failed_edge)}/{edge_s['count']} trường hợp đặc biệt (Edge Cases)",
                    "summary": (
                        f"Bạn đã xử lý đúng {edge_s['passed']}/{edge_s['count']} edge case. "
                        "Hãy rà soát chính xác từng trường hợp đang sai dưới đây để hoàn thiện logic:"
                    ),
                    "hint": (
                        "Tập trung kiểm tra các điều kiện biên, giá trị cực tiểu/cực đại, tràn số và định dạng đầu vào đặc biệt."
                    ),
                    "failed_cases": _pack_failed(failed_edge),
                }
            )

        if failed_stress:
            has_tle = any(c["verdict"] == "TLE" for c in failed_stress)
            has_re = any(c["verdict"] == "RE" for c in failed_stress)
            if has_tle:
                stress_summary = (
                    "Logic cơ bản đã hoạt động nhưng bị quá thời gian (TLE) khi dữ liệu đạt giới hạn tối đa. "
                    "Cần giảm độ phức tạp thuật toán hoặc tối ưu I/O."
                )
            elif has_re:
                stress_summary = (
                    "Gặp lỗi thực thi (RE) ở dữ liệu lớn — thường do tràn ngăn xếp đệ quy, cấp phát mảng thiếu kích thước hoặc bộ nhớ."
                )
            else:
                stress_summary = (
                    "Sai kết quả (WA) khi dữ liệu lớn — thường do tràn số nguyên 32-bit (cần dùng long long / int64), "
                    "thiếu phép chia dư modulo hoặc sai số dấu phẩy động."
                )
            next_steps.append(
                {
                    "stage": "stress",
                    "severity": "warn",
                    "title": f"Cần tối ưu cho Giới hạn tối đa ({stress_s['passed']}/{stress_s['count']} Stress AC)",
                    "summary": stress_summary,
                    "hint": optimization_roadmap or "Đánh giá lại độ phức tạp thời gian/không gian theo ràng buộc lớn nhất của đề bài.",
                    "failed_cases": _pack_failed(failed_stress),
                }
            )

        if not next_steps:
            if mode == "full" and score >= 100:
                next_steps.append(
                    {
                        "stage": "mastered",
                        "severity": "success",
                        "title": "Hoàn thành xuất sắc 100% AC!",
                        "summary": (
                            "Bài nộp đã vượt qua trọn vẹn cả 3 tầng kiểm thử: "
                            "Cơ bản (30%) + Toàn bộ Edge Cases (40%) + Giới hạn tối đa (30%)."
                        ),
                        "hint": "Bạn có thể đối chiếu thêm với Lời giải tham khảo bên dưới để rút gọn cài đặt nếu cần.",
                        "failed_cases": [],
                    }
                )
            elif mode == "sample":
                next_steps.append(
                    {
                        "stage": "sample_ok",
                        "severity": "success",
                        "title": "Đã vượt qua toàn bộ test Cơ bản!",
                        "summary": "Code chạy đúng nhóm test cơ bản. Hãy bấm 'Chấm toàn bộ (10 test phân tầng)' để kiểm tra Edge Cases, Stress Tests và mở khóa gợi ý tối ưu.",
                        "hint": "",
                        "failed_cases": [],
                    }
                )

    if mode == "sample":
        milestone = (
            "Qua nhóm Cơ bản (Chạy thử)"
            if basic_s["count"] > 0 and basic_s["passed"] == basic_s["count"]
            else "Đang kiểm tra Cơ bản"
        )
    elif score >= 100:
        milestone = "Hoàn hảo 100% AC"
    elif score >= 70:
        milestone = "Vững Edge Cases (≥ 70%)"
    elif score >= 30:
        milestone = "Đã mở khóa gợi ý (≥ 30%)"
    else:
        milestone = "Chưa đạt mốc 30%"

    return {
        "milestone": milestone,
        "solved_capabilities": solved_capabilities,
        "next_steps": next_steps,
        "thinking_guidance": next_steps,
        "edge_case_count": len(edge_case_checklist),
    }


def _compile_source(
    language: str, code: str, tmpdir: Path
) -> Tuple[Optional[List[str]], str]:
    """Write source file and compile if needed. Returns (run_cmd, compile_error)."""
    if language == "python3":
        src = tmpdir / "main.py"
        src.write_text(code, encoding="utf-8")
        return [sys.executable, "-I", str(src)], ""

    exe_name = "main.exe" if os.name == "nt" else "main"
    exe_path = tmpdir / exe_name

    if language == "cpp17":
        compiler = shutil.which("g++")
        if not compiler:
            return None, "Không tìm thấy trình biên dịch g++ trong PATH của máy."
        src = tmpdir / "main.cpp"
        src.write_text(code, encoding="utf-8")
        compile_cmd = [compiler, "-O2", "-std=c++17", str(src), "-o", str(exe_path)]
    elif language == "c":
        compiler = shutil.which("gcc")
        if not compiler:
            return None, "Không tìm thấy trình biên dịch gcc trong PATH của máy."
        src = tmpdir / "main.c"
        src.write_text(code, encoding="utf-8")
        compile_cmd = [compiler, "-O2", str(src), "-o", str(exe_path)]
    else:
        return None, f"Ngôn ngữ không được hỗ trợ: {language}"

    try:
        proc = subprocess.run(
            compile_cmd,
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace",
            timeout=15.0,
            cwd=str(tmpdir),
            creationflags=_SUBPROCESS_FLAGS,
        )
    except subprocess.TimeoutExpired:
        return None, "Quá thời gian biên dịch (> 15 giây)."
    except Exception as exc:
        return None, f"Lỗi khi gọi trình biên dịch: {exc}"

    if proc.returncode != 0:
        err_out = (proc.stderr or proc.stdout or "Biên dịch thất bại.").strip()
        return None, _truncate(err_out, MAX_ERR_CHARS)

    return [str(exe_path)], ""


def _safe_cleanup(path: Path) -> None:
    if not path.exists():
        return
    for _ in range(3):
        try:
            shutil.rmtree(path, ignore_errors=False)
            return
        except Exception:
            time.sleep(0.05)
    shutil.rmtree(path, ignore_errors=True)


def evaluate_submission(
    *,
    language: str,
    code: str,
    tests: List[Dict[str, Any]],
    mode: str = "full",
    time_limit_ms: Optional[int] = 1000,
    bruteforce_hint: str = "",
    optimization_roadmap: str = "",
    edge_case_checklist: Optional[List[str]] = None,
) -> Dict[str, Any]:
    """Compile and execute code against tiered tests, returning detailed score and diagnosis."""
    lang = (language or "").strip().lower()
    if lang not in SUPPORTED_LANGUAGES:
        raise ValueError(f"Unsupported language: {language}")

    run_mode = "sample" if (mode or "").strip().lower() == "sample" else "full"
    checklist = list(edge_case_checklist or [])

    if run_mode == "sample":
        selected = [t for t in tests if str(t.get("tier", "")).lower() == "basic"]
        if not selected:
            selected = [t for t in tests if t.get("show_io")] or tests[:3]
    else:
        selected = list(tests)

    TEMP_ROOT.mkdir(parents=True, exist_ok=True)
    tmpdir = Path(tempfile.mkdtemp(prefix="ptit_judge_", dir=str(TEMP_ROOT)))

    try:
        run_cmd, compile_error = _compile_source(lang, code, tmpdir)

        if compile_error or run_cmd is None:
            ce_results: List[Dict[str, Any]] = []
            for idx, t in enumerate(selected, start=1):
                tier = str(t.get("tier") or "basic").lower()
                if tier not in TIER_ORDER:
                    tier = "basic"
                show_io = bool(t.get("show_io", tier == "basic"))
                ce_results.append(
                    {
                        "id": int(t.get("id") or idx),
                        "tier": tier,
                        "weight": int(t.get("weight") or 10),
                        "label": str(t.get("label") or f"Test #{idx}"),
                        "case_desc": str(t.get("case_desc") or ""),
                        "thinking_nudge": str(t.get("thinking_nudge") or ""),
                        "show_io": show_io,
                        "verdict": "CE",
                        "passed": False,
                        "earned": 0,
                        "time_ms": 0.0,
                        "stderr": "",
                        "diff_note": "Không thể chạy do lỗi biên dịch.",
                        "input_preview": _truncate(str(t.get("input", ""))) if show_io else None,
                        "expected_preview": _truncate(str(t.get("expected_output", ""))) if show_io else None,
                        "actual_preview": None,
                    }
                )

            tier_scores = _compute_tier_scores(ce_results)
            diagnosis = _build_diagnosis(
                test_results=ce_results,
                mode=run_mode,
                compile_error=compile_error,
                overall_verdict="CE",
                score=0,
                tier_scores=tier_scores,
                bruteforce_hint=bruteforce_hint,
                optimization_roadmap=optimization_roadmap,
                edge_case_checklist=checklist,
            )
            return {
                "language": lang,
                "mode": run_mode,
                "engine": "local",
                "overall_verdict": "CE",
                "compile_error": compile_error,
                "score": 0,
                "earned_weight": 0,
                "total_weight": sum(r["weight"] for r in ce_results),
                "passed_count": 0,
                "total_count": len(ce_results),
                "max_time_ms": 0.0,
                "hint_unlocked": False,
                "tier_scores": tier_scores,
                "tests": ce_results,
                "diagnosis": diagnosis,
            }

        tl_ms = max(200, int(time_limit_ms or 1000))
        timeout_s = max(1.5, (tl_ms / 1000.0) * (2.5 if lang == "python3" else 1.5))

        results: List[Dict[str, Any]] = []
        max_time_ms = 0.0

        for idx, t in enumerate(selected, start=1):
            tier = str(t.get("tier") or "basic").lower()
            if tier not in TIER_ORDER:
                tier = "basic"
            weight = int(t.get("weight") or 10)
            show_io = bool(t.get("show_io", tier == "basic"))
            raw_in = str(t.get("input") or "")
            raw_exp = str(t.get("expected_output") or "")
            exp_norm = normalize_output(raw_exp)

            verdict = "AC"
            stderr_out = ""
            actual_out = ""
            diff_note = ""

            t0 = time.perf_counter()
            try:
                proc = subprocess.run(
                    run_cmd,
                    input=raw_in,
                    capture_output=True,
                    text=True,
                    encoding="utf-8",
                    errors="replace",
                    timeout=timeout_s,
                    cwd=str(tmpdir),
                    creationflags=_SUBPROCESS_FLAGS,
                )
                elapsed_ms = round((time.perf_counter() - t0) * 1000.0, 1)
                actual_out = proc.stdout or ""
                stderr_out = (proc.stderr or "").strip()

                if proc.returncode != 0:
                    verdict = "RE"
                    diff_note = f"Chương trình thoát với mã lỗi {proc.returncode}."
                else:
                    act_norm = normalize_output(actual_out)
                    if act_norm == exp_norm:
                        verdict = "AC"
                    else:
                        verdict = "WA"
                        diff_note = _summarize_diff(exp_norm, act_norm)
            except subprocess.TimeoutExpired:
                elapsed_ms = round(timeout_s * 1000.0, 1)
                verdict = "TLE"
                diff_note = f"Vượt quá giới hạn thời gian ({timeout_s:.1f}s)."
            except Exception as exc:
                elapsed_ms = round((time.perf_counter() - t0) * 1000.0, 1)
                verdict = "RE"
                stderr_out = str(exc)
                diff_note = f"Lỗi thực thi: {exc}"

            if elapsed_ms > max_time_ms:
                max_time_ms = elapsed_ms

            passed = verdict == "AC"
            results.append(
                {
                    "id": int(t.get("id") or idx),
                    "tier": tier,
                    "weight": weight,
                    "label": str(t.get("label") or f"Test #{idx}"),
                    "case_desc": str(t.get("case_desc") or ""),
                    "thinking_nudge": str(t.get("thinking_nudge") or ""),
                    "show_io": show_io,
                    "verdict": verdict,
                    "passed": passed,
                    "earned": weight if passed else 0,
                    "time_ms": elapsed_ms,
                    "stderr": _truncate(stderr_out, 1200) if stderr_out else "",
                    "diff_note": diff_note,
                    "input_preview": _truncate(raw_in) if show_io else None,
                    "expected_preview": _truncate(raw_exp) if show_io else None,
                    "actual_preview": _truncate(actual_out) if show_io else None,
                }
            )

        tier_scores = _compute_tier_scores(results)
        earned_weight = sum(r["earned"] for r in results)
        total_weight = sum(r["weight"] for r in results)
        passed_count = sum(1 for r in results if r["passed"])
        total_count = len(results)

        if run_mode == "full":
            if total_weight == 100:
                score = earned_weight
            elif total_weight > 0:
                score = int(round((earned_weight / total_weight) * 100))
            else:
                score = 0
        else:
            score = earned_weight

        if total_count > 0 and passed_count == total_count:
            overall_verdict = "AC"
        elif passed_count > 0:
            overall_verdict = "PAC"
        else:
            verdicts = [r["verdict"] for r in results]
            if "RE" in verdicts:
                overall_verdict = "RE"
            elif "TLE" in verdicts:
                overall_verdict = "TLE"
            else:
                overall_verdict = "WA"

        hint_unlocked = bool(run_mode == "full" and score >= 30)
        diagnosis = _build_diagnosis(
            test_results=results,
            mode=run_mode,
            compile_error="",
            overall_verdict=overall_verdict,
            score=score,
            tier_scores=tier_scores,
            bruteforce_hint=bruteforce_hint,
            optimization_roadmap=optimization_roadmap,
            edge_case_checklist=checklist,
        )

        return {
            "language": lang,
            "mode": run_mode,
            "engine": "local",
            "overall_verdict": overall_verdict,
            "compile_error": "",
            "score": score,
            "earned_weight": earned_weight,
            "total_weight": total_weight,
            "passed_count": passed_count,
            "total_count": total_count,
            "max_time_ms": round(max_time_ms, 1),
            "hint_unlocked": hint_unlocked,
            "tier_scores": tier_scores,
            "tests": results,
            "diagnosis": diagnosis,
        }
    finally:
        _safe_cleanup(tmpdir)
