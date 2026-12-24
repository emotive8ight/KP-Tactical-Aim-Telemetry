#!/usr/bin/env python3
"""
KRASH FPS Clip Reviewer — Turbo Native Engine (FFmpeg + NumPy)
Serves the local web UI on http://localhost:8765 and accelerates 60/120 FPS
analysis 30x–60x via sequential FFmpeg hardware/SIMD decoding + vectorized
NumPy 2D FFT Phase Correlation optical flow & DSP gunshot-vs-music isolation.
Zero external pip packages required beyond NumPy (already installed).
"""

import json
import math
import os
import shutil
import subprocess
import tempfile
import threading
import time
import uuid
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

import numpy as np

PORT = 8765
ROOT_DIR = Path(__file__).resolve().parent
TEMP_DIR = Path(tempfile.gettempdir()) / "krash_fps_reviewer_cache"
TEMP_DIR.mkdir(parents=True, exist_ok=True)

UPLOADED_FILES = {}  # file_id -> {"path": Path, "name": str, "size": int}
JOBS = {}            # job_id -> dict


def clamp(v, lo, hi):
    return lo if v < lo else (hi if v > hi else v)


def resolution_label(w, h):
    if h >= 2100 or w >= 3800:
        return "4K UHD"
    if h >= 1400 or w >= 2500:
        return "1440p QHD"
    if h >= 1040 or w >= 1900:
        return "1080p FHD"
    if h >= 700 or w >= 1240:
        return "720p HD"
    return f"{w}x{h}"


# =========================================================================
# 1. EXACT MEDIA PROBE (ffprobe)
# =========================================================================
def probe_video(video_path: Path):
    cmd = [
        "ffprobe", "-v", "error",
        "-select_streams", "v:0",
        "-show_entries", "stream=width,height,r_frame_rate,avg_frame_rate,duration:format=duration",
        "-of", "json",
        str(video_path),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, check=True)
    data = json.loads(res.stdout)
    stream = (data.get("streams") or [{}])[0]
    fmt = data.get("format") or {}

    w = int(stream.get("width") or 1920)
    h = int(stream.get("height") or 1080)
    dur = float(stream.get("duration") or fmt.get("duration") or 0.0)

    def parse_rate(r):
        if not r or r == "0/0":
            return 60.0
        if "/" in r:
            a, b = r.split("/", 1)
            return float(a) / max(1.0, float(b))
        return float(r)

    r_fps = parse_rate(stream.get("r_frame_rate"))
    avg_fps = parse_rate(stream.get("avg_frame_rate"))
    fps = round(avg_fps) if 15 <= avg_fps <= 240 else (round(r_fps) if 15 <= r_fps <= 240 else 60)
    fps_locked = abs(r_fps - avg_fps) < 1.2 if (r_fps > 0 and avg_fps > 0) else True

    g = math.gcd(w, h) or 1
    return {
        "width": w,
        "height": h,
        "resLabel": resolution_label(w, h),
        "aspect": f"{w // g}:{h // g}",
        "normScaleTo1080": 1080.0 / max(1.0, float(h)),
        "detectedFps": int(fps),
        "rawAvgFps": round(avg_fps, 2),
        "fpsLocked": bool(fps_locked),
        "fpsJitterPct": round(abs(r_fps - avg_fps) / max(1.0, r_fps) * 100.0, 2) if r_fps > 0 else 0.0,
        "duplicateFramePct": 0.0,
        "duration": dur,
    }


# =========================================================================
# 2. ULTRA-FAST AUTO CROSSHAIR DETECTOR (1 FFmpeg pass + NumPy variance)
# =========================================================================
def detect_crosshair_fast(video_path: Path, specs: dict, preset: dict):
    vw, vh = specs["width"], specs["height"]
    dur = max(0.5, specs["duration"])
    roi_size = 96
    sample_count = min(14, max(6, int(dur * 1.5)))
    src_side = max(32, int(min(vw, vh) * 0.14))
    off_y = float(preset.get("crosshairOffsetY", 0.0))
    sx = max(0, int(vw * 0.5 - src_side * 0.5))
    sy = max(0, int(vh * (0.5 + off_y) - src_side * 0.5))

    # Extract evenly spaced center crops using fast keyframe-friendly fps filter
    sample_rate = sample_count / max(1.0, dur)
    vf = f"fps={sample_rate:.5f},crop={src_side}:{src_side}:{sx}:{sy},scale={roi_size}:{roi_size}:flags=fast_bilinear"
    cmd = [
        "ffmpeg", "-v", "error", "-hwaccel", "auto",
        "-i", str(video_path),
        "-vf", vf,
        "-frames:v", str(sample_count),
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-"
    ]
    proc = subprocess.run(cmd, capture_output=True)
    raw = proc.stdout
    frame_bytes = roi_size * roi_size * 3
    n_frames = len(raw) // frame_bytes

    default_mask = float(preset.get("crosshairMaskRadius", 20)) / 1080.0
    if n_frames < 3:
        return {
            "detected": False, "cxNorm": 0.5, "cyNorm": 0.5 + off_y,
            "offsetPxX": 0, "offsetPxY": 0, "style": "Dynamic / Center-Locked",
            "colorHex": "#22d3ee", "maskRadiusNorm": default_mask, "confidence": 0.45,
        }

    arr = np.frombuffer(raw[:n_frames * frame_bytes], dtype=np.uint8).reshape(n_frames, roi_size, roi_size, 3).astype(np.float32)
    luma = 0.299 * arr[..., 0] + 0.587 * arr[..., 1] + 0.114 * arr[..., 2]
    mean_rgb = arr.mean(axis=0)
    mean_l = luma.mean(axis=0)
    std_l = luma.std(axis=0)

    bg_std = float(np.median(std_l))
    ring = (
        np.roll(mean_l, 3, axis=0) + np.roll(mean_l, -3, axis=0) +
        np.roll(mean_l, 3, axis=1) + np.roll(mean_l, -3, axis=1)
    ) * 0.25
    contrast = np.abs(mean_l - ring)

    yy, xx = np.mgrid[0:roi_size, 0:roi_size]
    half = roi_size * 0.5
    dist = np.hypot(xx - half, yy - half)
    valid = (
        (yy >= 3) & (yy < roi_size - 3) &
        (xx >= 3) & (xx < roi_size - 3) &
        (dist <= roi_size * 0.42) &
        (std_l < max(14.0, bg_std * 0.45)) &
        (contrast > 26.0)
    )

    ch_pixels = int(valid.sum())
    if ch_pixels < 4:
        return {
            "detected": False, "cxNorm": 0.5, "cyNorm": 0.5 + off_y,
            "offsetPxX": 0, "offsetPxY": 0, "style": "Dynamic / Center-Locked",
            "colorHex": "#22d3ee", "maskRadiusNorm": default_mask, "confidence": 0.45,
        }

    weights = contrast[valid] / (1.0 + dist[valid] * 0.08)
    w_sum = float(weights.sum())
    local_cx = float((xx[valid] * weights).sum() / w_sum)
    local_cy = float((yy[valid] * weights).sum() / w_sum)

    native_cx = sx + (local_cx / roi_size) * src_side
    native_cy = sy + (local_cy / roi_size) * src_side
    cx_norm = clamp(native_cx / vw, 0.42, 0.58)
    cy_norm = clamp(native_cy / vh, 0.42, 0.58)

    avg_r = int(clamp((mean_rgb[..., 0][valid] * weights).sum() / w_sum, 0, 255))
    avg_g = int(clamp((mean_rgb[..., 1][valid] * weights).sum() / w_sum, 0, 255))
    avg_b = int(clamp((mean_rgb[..., 2][valid] * weights).sum() / w_sum, 0, 255))
    color_hex = f"#{avg_r:02x}{avg_g:02x}{avg_b:02x}"

    max_dist = float(dist[valid].max())
    center_hits = int((dist[valid] < 4.0).sum())
    if max_dist <= 7.0 and center_hits >= 2:
        style = "Center Dot"
    elif center_hits == 0 and ch_pixels >= 10:
        style = "Gap Crosshair"
    elif ch_pixels >= 16:
        style = "Static Cross"
    else:
        style = "Micro Reticle"

    det_r = ((max_dist + 5.0) / roi_size) * src_side
    mask_r_norm = clamp(det_r / min(vw, vh), 0.015, 0.06)
    conf = clamp(0.55 + min(ch_pixels, 40) / 90.0, 0.55, 0.98)

    return {
        "detected": True,
        "cxNorm": cx_norm,
        "cyNorm": cy_norm,
        "offsetPxX": int(round((cx_norm - 0.5) * vw)),
        "offsetPxY": int(round((cy_norm - 0.5) * vh)),
        "style": style,
        "colorHex": color_hex,
        "maskRadiusNorm": mask_r_norm,
        "confidence": conf,
    }


# =========================================================================
# 3. ULTRA-FAST DSP GUNSHOT-VS-MUSIC ISOLATION (FFmpeg C filters + NumPy)
# =========================================================================
def strip_metronomic_beats(times):
    if len(times) < 5:
        return times, 0
    is_beat = [False] * len(times)
    n = len(times)
    for i in range(n - 3):
        if is_beat[i]:
            continue
        for j in range(i + 1, min(n, i + 4)):
            period = times[j] - times[i]
            if period < 0.27 or period > 1.15:
                continue
            chain = [i, j]
            expected = times[j] + period
            k = j + 1
            while k < n and times[k] <= expected + 0.032:
                if abs(times[k] - expected) <= 0.028:
                    chain.append(k)
                    expected = times[k] + period
                k += 1
            if len(chain) >= 4:
                for idx in chain:
                    is_beat[idx] = True
                break
    kept = [t for idx, t in enumerate(times) if not is_beat[idx]]
    return kept, sum(1 for b in is_beat if b)


def extract_audio_shots_fast(video_path: Path, filter_music: bool = True):
    empty = {"shotTimes": [], "musicDetected": False, "musicRatioPct": 0, "bassRejected": 0, "beatsRejected": 0}
    sr = 22050

    def decode_filtered(af_chain):
        cmd = ["ffmpeg", "-v", "error", "-i", str(video_path), "-vn", "-ac", "1", "-ar", str(sr)]
        if af_chain:
            cmd += ["-af", af_chain]
        cmd += ["-f", "f32le", "-"]
        p = subprocess.run(cmd, capture_output=True)
        if not p.stdout:
            return np.zeros(0, dtype=np.float32)
        return np.frombuffer(p.stdout, dtype=np.float32)

    # Decode crack band (1.8–9.2 kHz) and bass band (<320 Hz) via FFmpeg native C filters!
    crack_pcm = decode_filtered("highpass=f=1800,lowpass=f=9200")
    if crack_pcm.size < 1024:
        return empty
    bass_pcm = decode_filtered("lowpass=f=320")
    n = min(crack_pcm.size, bass_pcm.size) if bass_pcm.size else crack_pcm.size
    crack_pcm = crack_pcm[:n]
    bass_pcm = bass_pcm[:n] if bass_pcm.size >= n else np.zeros(n, dtype=np.float32)

    win = max(128, int(sr * 0.015))  # 15ms bins
    bins = n // win
    if bins < 10:
        return empty

    c_mat = crack_pcm[:bins * win].reshape(bins, win)
    b_mat = bass_pcm[:bins * win].reshape(bins, win)

    crack_rms = np.sqrt(np.mean(c_mat * c_mat, axis=1))
    bass_rms = np.sqrt(np.mean(b_mat * b_mat, axis=1))
    peak_crack = np.max(np.abs(c_mat), axis=1)
    crest = np.where(crack_rms > 1e-5, peak_crack / np.maximum(crack_rms, 1e-5), 0.0)
    zcr = np.mean((c_mat[:, 1:] * c_mat[:, :-1]) < 0, axis=1)

    full_proxy = np.hypot(crack_rms, bass_rms)
    active_full = full_proxy[full_proxy > 0.01]
    music_bins = int(np.sum((bass_rms > 0.045) & (bass_rms > crack_rms * 1.15)))
    music_ratio_pct = int(round((music_bins / max(1, bins)) * 100))
    med_full = float(np.median(active_full)) if active_full.size else 0.0
    max_full = float(np.max(active_full)) if active_full.size else 0.001
    music_detected = music_ratio_pct >= 18 or ((med_full / max(0.001, max_full)) > 0.24 and music_ratio_pct >= 10)

    # Vectorized 1.5s rolling floor via cumulative sum
    half_w = 50
    csum = np.concatenate([[0.0], np.cumsum(crack_rms, dtype=np.float64)])
    idx_arr = np.arange(bins)
    lo = np.maximum(0, idx_arr - half_w)
    hi = np.minimum(bins, idx_arr + half_w + 1)
    local_floor = (csum[hi] - csum[lo]) / np.maximum(1, hi - lo)

    med_crack = float(np.median(crack_rms))
    max_crack = float(np.max(crack_rms)) if bins else 0.001
    # Balanced close-up player gunshot floor: catches all ~10-15 real gunfights while rejecting footsteps/UI clicks
    global_min = max(med_crack * (3.1 if music_detected else 2.8), max_crack * 0.25, 0.036)

    raw_candidates = []
    bass_rejected = 0
    last_shot = -10
    floor_mult = 2.45 if music_detected else 2.25

    for b in range(2, bins - 2):
        c = float(crack_rms[b])
        prev_c = min(float(crack_rms[b - 1]), float(crack_rms[b - 2]))
        rise = c - prev_c
        thresh = max(global_min, float(local_floor[b]) * floor_mult)
        if c > thresh and rise > thresh * 0.38 and c >= float(crack_rms[b + 1]) and (b - last_shot) >= 5:
            if filter_music:
                bass_dom = float(bass_rms[b]) > c * (1.55 if music_detected else 2.2) and float(crest[b]) < 4.8
                sustained = float(crest[b]) < 2.65 and float(crack_rms[b + 2]) > c * 0.82
                tonal = float(zcr[b]) < 0.09 and float(crest[b]) < 3.6
                if bass_dom or sustained or tonal:
                    bass_rejected += 1
                    continue
            raw_candidates.append((b * win) / sr)
            last_shot = b

    shot_times = raw_candidates
    beats_rejected = 0
    if filter_music and (music_detected or len(raw_candidates) >= 8):
        shot_times, beats_rejected = strip_metronomic_beats(raw_candidates)

    return {
        "shotTimes": shot_times,
        "musicDetected": bool(music_detected),
        "musicRatioPct": music_ratio_pct,
        "bassRejected": bass_rejected,
        "beatsRejected": beats_rejected,
    }


# =========================================================================
# 4. ALIVE-POV / CHARACTER PORTRAIT & SPECTATOR CLASSIFIER (Vectorized NumPy)
# =========================================================================
def region_stats_np(frame_rgb: np.ndarray, rx: float, ry: float, rw: float, rh: float):
    h, w, _ = frame_rgb.shape
    x0 = int(clamp(math.floor(rx * w), 0, w - 1))
    y0 = int(clamp(math.floor(ry * h), 0, h - 1))
    x1 = int(clamp(math.ceil((rx + rw) * w), x0 + 1, w))
    y1 = int(clamp(math.ceil((ry + rh) * h), y0 + 1, h))
    patch = frame_rgb[y0:y1, x0:x1].astype(np.float32)

    r, g, b = patch[..., 0], patch[..., 1], patch[..., 2]
    luma = 0.299 * r + 0.587 * g + 0.114 * b
    mx = np.maximum(np.maximum(r, g), b)
    mn = np.minimum(np.minimum(r, g), b)
    sat = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1.0), 0.0)

    edges = np.abs(luma[:, 1:] - luma[:, :-1]) > 22.0 if luma.shape[1] > 1 else np.zeros((1, 1), dtype=bool)

    # 4x3 spatial luminance + RGB color bins
    ph, pw = luma.shape
    bins = np.zeros(12, dtype=np.float32)
    rgb_bins = np.zeros(36, dtype=np.float32)
    for by in range(3):
        ys = int(by * ph / 3)
        ye = max(ys + 1, int((by + 1) * ph / 3))
        for bx in range(4):
            xs = int(bx * pw / 4)
            xe = max(xs + 1, int((bx + 1) * pw / 4))
            bi = by * 4 + bx
            bins[bi] = float(luma[ys:ye, xs:xe].mean())
            rgb_bins[bi * 3:bi * 3 + 3] = patch[ys:ye, xs:xe].mean(axis=(0, 1))

    return {
        "meanL": float(luma.mean()),
        "stdL": float(luma.std()),
        "sat": float(sat.mean()),
        "edgeDensity": float(edges.mean()),
        "darkRatio": float((luma < 35.0).mean()),
        "brightRatio": float((luma > 185.0).mean()),
        "bins": bins,
        "rgbBins": rgb_bins,
    }


def extract_pov_sig(frame_rgb: np.ndarray, ch: dict, preset: dict):
    h, w, _ = frame_rgb.shape
    cx = int(clamp(round(ch["cxNorm"] * w), 4, w - 5))
    cy = int(clamp(round(ch["cyNorm"] * h), 4, h - 5))
    ch_patch = frame_rgb[cy - 2:cy + 3, cx - 2:cx + 3].astype(np.float32).reshape(-1)

    hl = preset.get("hudLeftZone") or {"x": 0.01, "y": 0.80, "w": 0.26, "h": 0.19}
    hr = preset.get("hudRightZone") or {"x": 0.72, "y": 0.80, "w": 0.27, "h": 0.19}
    rz = preset.get("topRosterZone") or {"x": 0.24, "y": 0.0, "w": 0.52, "h": 0.085}

    hud_bl = region_stats_np(frame_rgb, hl["x"], hl["y"], hl["w"], hl["h"])
    hud_br = region_stats_np(frame_rgb, hr["x"], hr["y"], hr["w"], hr["h"])
    spec_top = region_stats_np(frame_rgb, 0.30, 0.07, 0.40, 0.10)
    spec_bot = region_stats_np(frame_rgb, 0.28, 0.78, 0.44, 0.16)
    top_roster = region_stats_np(frame_rgb, rz["x"], rz["y"], rz["w"], rz["h"])
    full = region_stats_np(frame_rgb, 0.08, 0.10, 0.84, 0.78)

    sub = frame_rgb[::2, ::2].astype(np.float32)
    red_excess = float(np.maximum(0.0, sub[..., 0] - (sub[..., 1] + sub[..., 2]) * 0.5).mean())

    return {
        "chPatch": ch_patch, "hudBL": hud_bl, "hudBR": hud_br,
        "specTop": spec_top, "specBot": spec_bot, "topRoster": top_roster,
        "full": full, "redExcess": red_excess,
    }


def cosine_sim(a, b):
    na = float(np.linalg.norm(a))
    nb = float(np.linalg.norm(b))
    return float(np.dot(a, b) / (na * nb)) if (na > 0 and nb > 0) else 0.0


def rgb_sim(a, b):
    return clamp(1.0 - float(np.abs(a - b).mean()) / 85.0, 0.0, 1.0)


def classify_pov(sig, refs, preset):
    primary = refs[0] if refs else None
    if sig["full"]["meanL"] < 14.0 or sig["full"]["stdL"] < 8.0:
        return {"isYou": False, "status": "DEAD/MENU", "reason": "Black screen / fade", "score": 0.05}
    if sig["redExcess"] > 52.0:
        return {"isYou": False, "status": "DEAD/MENU", "reason": "Red death flash", "score": 0.10}
    if primary and primary["full"]["sat"] > 0.12 and sig["full"]["sat"] < primary["full"]["sat"] * 0.38:
        return {"isYou": False, "status": "DEAD/MENU", "reason": "Desaturated death/killcam", "score": 0.15}
    if not refs:
        return {"isYou": True, "status": "YOU", "reason": "Unfiltered", "score": 0.85}

    is_duality = int(preset.get("dualityBodies", 1)) >= 2
    best = None
    for idx, ref in enumerate(refs):
        ch_sim = clamp(1.0 - float(np.abs(sig["chPatch"] - ref["chPatch"]).mean()) / 72.0, 0.0, 1.0)
        bl_port = cosine_sim(sig["hudBL"]["bins"], ref["hudBL"]["bins"]) * 0.45 + rgb_sim(sig["hudBL"]["rgbBins"], ref["hudBL"]["rgbBins"]) * 0.55
        br_sim = cosine_sim(sig["hudBR"]["bins"], ref["hudBR"]["bins"]) * 0.60 + rgb_sim(sig["hudBR"]["rgbBins"], ref["hudBR"]["rgbBins"]) * 0.40
        hud_sim = bl_port * 0.62 + br_sim * 0.38

        bot_jump = max(0.0, sig["specBot"]["darkRatio"] - ref["specBot"]["darkRatio"]) * 0.65 + max(0.0, sig["specBot"]["edgeDensity"] - ref["specBot"]["edgeDensity"]) * 1.4
        top_jump = max(0.0, sig["specTop"]["darkRatio"] - ref["specTop"]["darkRatio"]) * 0.55 + max(0.0, sig["specTop"]["edgeDensity"] - ref["specTop"]["edgeDensity"]) * 1.2
        spec_banner = max(bot_jump, top_jump)

        r_br = ref["topRoster"]["brightRatio"]
        roster_drop = clamp((r_br - sig["topRoster"]["brightRatio"]) / max(0.05, r_br), 0.0, 1.0) if r_br > 0.05 else 0.0
        bl_sat_drop = ref["hudBL"]["sat"] > 0.14 and sig["hudBL"]["sat"] < ref["hudBL"]["sat"] * 0.45

        score = ch_sim * 0.28 + bl_port * 0.34 + br_sim * 0.18 + (1.0 - clamp(spec_banner, 0.0, 1.0)) * 0.20
        if spec_banner > 0.35 and hud_sim < 0.85:
            score -= 0.25
        if bl_sat_drop and spec_banner > 0.20:
            score -= 0.22
        if is_duality and roster_drop > 0.35 and spec_banner > 0.24:
            score -= 0.22
        score = clamp(score, 0.0, 1.0)

        thresh = 0.57 if ref.get("lockedManually") else 0.49
        if score >= thresh:
            reason = f"YOU (Body {idx + 1} Match)" if len(refs) > 1 else ("YOU (Body 2 / Active)" if is_duality and roster_drop > 0.12 else "Portrait & HUD match")
            res = {"isYou": True, "status": "YOU", "reason": reason, "score": score}
        else:
            reason = (
                "Spectator banner detected" if spec_banner > 0.28 else
                "Different character / death HUD" if bl_port < 0.62 else
                "HUD shifted (Spectating / Menu)" if hud_sim < 0.72 else
                "Crosshair mismatch / Dead"
            )
            res = {"isYou": False, "status": "SPEC" if (spec_banner > 0.25 or bl_port < 0.65) else "DEAD/MENU", "reason": reason, "score": score}
        if best is None or res["score"] > best["score"]:
            best = res
    return best


def grab_single_frame(video_path: Path, t: float, work_w: int, work_h: int):
    cmd = [
        "ffmpeg", "-v", "error", "-ss", f"{max(0.0, t):.3f}",
        "-i", str(video_path),
        "-vf", f"scale={work_w}:{work_h}:flags=fast_bilinear",
        "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"
    ]
    p = subprocess.run(cmd, capture_output=True)
    need = work_w * work_h * 3
    if len(p.stdout) < need:
        return None
    return np.frombuffer(p.stdout[:need], dtype=np.uint8).reshape(work_h, work_w, 3)


# =========================================================================
# 5. VECTORIZED 2D FFT PHASE-CORRELATION OPTICAL FLOW (~1,000+ FPS in NumPy!)
# =========================================================================
def build_flow_mask(work_w: int, work_h: int, preset: dict, ch: dict):
    mask = np.ones((work_h, work_w), dtype=np.float32)
    # Mask preset HUD / viewmodel boxes so static overlays never pull camera velocity to 0
    for m in preset.get("hudMasks", []):
        x0 = int(clamp(m["x"] * work_w, 0, work_w))
        y0 = int(clamp(m["y"] * work_h, 0, work_h))
        x1 = int(clamp((m["x"] + m["w"]) * work_w, 0, work_w))
        y1 = int(clamp((m["y"] + m["h"]) * work_h, 0, work_h))
        mask[y0:y1, x0:x1] = 0.0
    # Mask crosshair center ring
    yy, xx = np.mgrid[0:work_h, 0:work_w]
    cx = ch["cxNorm"] * work_w
    cy = ch["cyNorm"] * work_h
    r = max(4.0, ch["maskRadiusNorm"] * min(work_w, work_h) * 1.45)
    mask[np.hypot(xx - cx, yy - cy) < r] = 0.0

    # Smooth 2D Hann window prevents wrap-around FFT edge artifacts
    hann = np.outer(np.hanning(work_h), np.hanning(work_w)).astype(np.float32)
    return mask * hann, (mask > 0.5)


def phase_corr_motion(prev_gray: np.ndarray, curr_gray: np.ndarray, window_mask: np.ndarray, valid_bool: np.ndarray):
    h, w = prev_gray.shape
    m1 = float(prev_gray[valid_bool].mean()) if valid_bool.any() else float(prev_gray.mean())
    m2 = float(curr_gray[valid_bool].mean()) if valid_bool.any() else float(curr_gray.mean())

    g1 = (prev_gray - m1) * window_mask
    g2 = (curr_gray - m2) * window_mask

    f1 = np.fft.rfft2(g1)
    f2 = np.fft.rfft2(g2)
    cross = f1 * np.conj(f2)
    mag = np.abs(cross)
    R = cross / (mag + 1e-3 * float(mag.mean()) + 1e-6)
    cc = np.fft.irfft2(R, s=(h, w))

    flat_idx = int(np.argmax(cc))
    py, px = divmod(flat_idx, w)
    peak_val = float(cc[py, px])

    c_l = float(cc[py, (px - 1) % w])
    c_r = float(cc[py, (px + 1) % w])
    c_u = float(cc[(py - 1) % h, px])
    c_d = float(cc[(py + 1) % h, px])

    denom_x = c_l - 2.0 * peak_val + c_r
    denom_y = c_u - 2.0 * peak_val + c_d
    sub_x = clamp(0.5 * (c_l - c_r) / denom_x, -0.5, 0.5) if abs(denom_x) > 1e-7 else 0.0
    sub_y = clamp(0.5 * (c_u - c_d) / denom_y, -0.5, 0.5) if abs(denom_y) > 1e-7 else 0.0

    shift_x = (px if px <= w // 2 else px - w) + sub_x
    shift_y = (py if py <= h // 2 else py - h) + sub_y

    if peak_val < 0.025:
        return 0.0, 0.0, 0.0, 0.0, 0.0

    cam_dx = shift_x
    cam_dy = shift_y

    # Warp prev by global camera pan to isolate:
    # (1) Foreground enemy motion (fg_motion),
    # (2) Radial Zoom pulse (zoom_delta -> ADS-in vs ADS-out detection!),
    # (3) Lower-plane parallax residual (move_energy -> walking/strafing vs counter-strafed dead stop!)
    ix = int(round(cam_dx))
    iy = int(round(cam_dy))
    fg_motion = 0.0
    zoom_delta = 0.0
    move_energy = 0.0
    if abs(ix) < w // 3 and abs(iy) < h // 3:
        warped_prev = np.roll(np.roll(prev_gray, -iy, axis=0), -ix, axis=1)
        diff = np.abs(curr_gray - warped_prev)
        inner = diff[8:-8, 8:-8]
        inner_mask = valid_bool[8:-8, 8:-8]
        if inner_mask.any():
            vals = inner[inner_mask]
            fg_motion = float(np.mean(vals > 26.0)) * 22.0

        # Radial zoom indicator: compare signed spatial gradient * temporal diff projected onto radial vector from center
        dt_img = curr_gray - warped_prev
        gx = np.zeros_like(curr_gray)
        gy = np.zeros_like(curr_gray)
        gx[:, 1:-1] = 0.5 * (curr_gray[:, 2:] - curr_gray[:, :-2])
        gy[1:-1, :] = 0.5 * (curr_gray[2:, :] - curr_gray[:-2, :])

        # Normalized radial vector from center (computed fast on 4x4 strided grid)
        ys = (np.arange(0, h, 4, dtype=np.float32) - h * 0.5) / (h * 0.5)
        xs = (np.arange(0, w, 4, dtype=np.float32) - w * 0.5) / (w * 0.5)
        ry, rx = np.meshgrid(ys, xs, indexing="ij")
        rad_grad = rx * gx[::4, ::4] + ry * gy[::4, ::4]
        vm = valid_bool[::4, ::4]
        if vm.any():
            # Optical flow expansion: dI/dt + v·grad(I) = 0 => outward zoom has -dI/dt aligned with +rad_grad
            num = float(np.sum((-dt_img[::4, ::4][vm]) * rad_grad[vm]))
            den = float(np.sum(rad_grad[vm] * rad_grad[vm]) + 1e-4)
            zoom_delta = clamp(num / den, -4.0, 4.0)

        # Lower-edge parallax (floor/foreground moves faster than sky/horizon when player is strafing!)
        mid_y = h // 2
        low_mask = valid_bool[mid_y:h - 8, 8:-8]
        top_mask = valid_bool[8:mid_y, 8:-8]
        if low_mask.any() and top_mask.any():
            low_diff = float(diff[mid_y:h - 8, 8:-8][low_mask].mean())
            top_diff = float(diff[8:mid_y, 8:-8][top_mask].mean())
            move_energy = max(0.0, low_diff - top_diff * 0.65)

    return float(cam_dx), float(cam_dy), fg_motion, float(zoom_delta), float(move_energy)


# =========================================================================
# 6. FULL TURBO ANALYSIS PIPELINE
# =========================================================================
def run_turbo_job(job_id: str, params: dict):
    job = JOBS[job_id]
    t0_all = time.perf_counter()

    def set_prog(pct, label, detail):
        job["pct"] = pct
        job["label"] = label
        job["detail"] = detail

    try:
        finfo = UPLOADED_FILES.get(params["fileId"])
        if not finfo or not finfo["path"].exists():
            raise RuntimeError("Uploaded video file not found in local cache.")
        video_path = finfo["path"]
        preset = params["preset"]
        scan_mode = params.get("scanMode", "auto")
        scan_rate = params.get("scanRate", "native")
        filter_spec = bool(params.get("filterSpec", True))
        filter_music = bool(params.get("filterMusic", True))
        range_in = params.get("rangeIn")
        range_out = params.get("rangeOut")
        current_time = float(params.get("currentTime") or 0.0)
        locked_pov_times = params.get("lockedPovTimes") or []

        # Step 1: Exact FFprobe specs
        set_prog(4, "Step 1/5: Probing Exact Resolution & Native FPS", "Reading container metadata via ffprobe...")
        specs = probe_video(video_path)
        dur = specs["duration"]
        native_fps = specs["detectedFps"]
        target_fps = min(30, native_fps) if scan_rate == "30" else native_fps

        # Step 2: Fast Crosshair detection
        set_prog(10, "Step 2/5: Detecting Crosshair & Reticle Mask", f"{specs['resLabel']} @ {native_fps} FPS • Variance scanning center ROI...")
        ch = detect_crosshair_fast(video_path, specs, preset)

        # Step 3: Fast FFmpeg+NumPy DSP Gunshot-vs-Music Isolation
        set_prog(18, "Step 3/5: DSP Gunshot Isolation (Filtering Music & Beats)", "Running native C 1.8–9.2 kHz bandpass + BPM beat stripper...")
        audio_data = extract_audio_shots_fast(video_path, filter_music)
        shot_times = audio_data["shotTimes"]

        if job.get("cancel"):
            job["status"] = "cancelled"
            return

        work_w = 224
        work_h = max(96, int(round((work_w * specs["height"]) / max(1, specs["width"]))))
        if work_h % 2:
            work_h += 1

        # Build Alive-POV Reference(s)
        pov_refs = []
        if filter_spec:
            set_prog(26, "Step 3/5: Locking Alive-POV Character & HUD Fingerprint", "Building RGB portrait + active HUD + crosshair template...")
            if locked_pov_times:
                for lt in locked_pov_times[:2]:
                    fr = grab_single_frame(video_path, float(lt), work_w, work_h)
                    if fr is not None:
                        sig = extract_pov_sig(fr, ch, preset)
                        sig["lockedManually"] = True
                        sig["lockedAt"] = float(lt)
                        pov_refs.append(sig)
            if not pov_refs:
                probe_t = clamp(shot_times[0] - 0.5, 0.2, max(0.2, dur - 0.2)) if shot_times else dur * 0.15
                fr = grab_single_frame(video_path, probe_t, work_w, work_h)
                if fr is not None:
                    sig = extract_pov_sig(fr, ch, preset)
                    sig["lockedManually"] = False
                    sig["lockedAt"] = probe_t
                    pov_refs.append(sig)

        # Build Windows (All Alive Fights w/ -5s pre-roll OR Full Video / 15s / Range)
        set_prog(32, "Step 3/5: Screening All Fights for Alive POV (-5s Pre-Roll)", "Filtering non-gunshot downtime & spectator rounds...")
        skipped_windows = []
        if scan_mode == "full":
            windows = [{"start": 0.0, "end": dur, "label": "Entire Video", "povStatus": "YOU", "povScore": 1.0, "skipped": False}]
            mode_label = f"Full Video @ {target_fps} FPS (Turbo)"
        elif scan_mode == "window15":
            s = clamp(current_time - 5.0, 0.0, max(0.0, dur - 1.0))
            e = clamp(s + 15.0, min(dur, s + 1.0), dur)
            windows = [{"start": s, "end": e, "label": "15s Playhead Window", "povStatus": "YOU", "povScore": 1.0, "skipped": False}]
            mode_label = f"15s Window @ {target_fps} FPS (Turbo)"
        elif scan_mode == "range" and range_in is not None and range_out is not None and float(range_out) > float(range_in) + 0.5:
            s = clamp(float(range_in), 0.0, dur)
            e = clamp(float(range_out), s + 0.5, dur)
            windows = [{"start": s, "end": e, "label": "Custom In/Out Range", "povStatus": "YOU", "povScore": 1.0, "skipped": False}]
            mode_label = f"Custom Range ({e - s:.1f}s @ {target_fps} FPS)"
        elif dur <= 22.0 or not shot_times:
            windows = [{"start": 0.0, "end": dur, "label": "Full Clip", "povStatus": "YOU", "povScore": 1.0, "skipped": False}]
            mode_label = f"Full Clip ({dur:.1f}s @ {target_fps} FPS)"
        else:
            # Cluster real gunshots tightly (<=2.8s gap) and rewind EXACTLY 5.0s BEFORE first gunshot!
            clusters = []
            cur = {"start": shot_times[0], "end": shot_times[0], "count": 1}
            for st in shot_times[1:]:
                if st - cur["end"] <= 2.8:
                    cur["end"] = st
                    cur["count"] += 1
                else:
                    clusters.append(cur)
                    cur = {"start": st, "end": st, "count": 1}
            clusters.append(cur)
            multi = [c for c in clusters if c["count"] >= 2]
            active_clusters = multi if multi else clusters

            candidates = []
            for cl in active_clusters:
                first_shot = cl["start"]
                last_shot = cl["end"]
                s = clamp(first_shot - 5.0, 0.0, max(0.0, dur - 1.0))
                e = clamp(last_shot + 2.0, s + 2.0, dur)
                if candidates and s <= candidates[-1]["end"] + 0.5:
                    candidates[-1]["end"] = min(dur, max(candidates[-1]["end"], e))
                    candidates[-1]["lastShot"] = max(candidates[-1]["lastShot"], last_shot)
                    candidates[-1]["count"] += cl["count"]
                    candidates[-1]["label"] = f"Fight ({candidates[-1]['count']} shots)"
                else:
                    candidates.append({
                        "start": s,
                        "end": e,
                        "firstShot": first_shot,
                        "lastShot": last_shot,
                        "count": cl["count"],
                        "label": f"Fight ({cl['count']} shots)",
                    })

            kept = []
            if filter_spec and pov_refs:
                for cand in candidates:
                    if job.get("cancel"):
                        break
                    combat_start = min(cand["end"] - 0.5, cand["start"] + 4.5)
                    t1 = clamp(combat_start + (cand["end"] - combat_start) * 0.25, cand["start"], cand["end"])
                    t2 = clamp(combat_start + (cand["end"] - combat_start) * 0.65, cand["start"], cand["end"])
                    f1 = grab_single_frame(video_path, t1, work_w, work_h)
                    f2 = grab_single_frame(video_path, t2, work_w, work_h)
                    r1 = classify_pov(extract_pov_sig(f1, ch, preset), pov_refs, preset) if f1 is not None else {"isYou": True, "status": "YOU", "reason": "OK", "score": 0.8}
                    r2 = classify_pov(extract_pov_sig(f2, ch, preset), pov_refs, preset) if f2 is not None else {"isYou": True, "status": "YOU", "reason": "OK", "score": 0.8}
                    is_alive = r1["isYou"] or r2["isYou"]
                    cand["povScore"] = (r1["score"] + r2["score"]) * 0.5
                    cand["povStatus"] = "YOU" if is_alive else r1["status"]
                    cand["povReason"] = (r1["reason"] if r1["isYou"] else r2["reason"]) if is_alive else r1["reason"]
                    if is_alive:
                        cand["skipped"] = False
                        kept.append(cand)
                    else:
                        cand["skipped"] = True
                        skipped_windows.append(cand)
            else:
                for cand in candidates:
                    cand.update({"povStatus": "YOU", "povScore": 0.9, "povReason": "Filter off", "skipped": False})
                    kept.append(cand)

            windows = kept if kept else [dict(c, povStatus="YOU", povScore=0.5, povReason="Fallback", skipped=False) for c in candidates]
            mode_label = f"All {len(windows)} Alive Fights (-5s Pre-Roll @ {target_fps} FPS)"

        plan = {"windows": windows, "skippedWindows": skipped_windows, "modeLabel": mode_label}
        total_expected_frames = max(1, int(sum((w["end"] - w["start"]) * target_fps for w in windows)))

        # Step 4: BLAZING-FAST SEQUENTIAL FFMPEG STREAMING + NUMPY 2D FFT PHASE CORRELATION!
        window_mask, valid_bool = build_flow_mask(work_w, work_h, preset, ch)
        deg_per_px = float(preset["fov"]) / work_w
        norm1080_per_px = (1080.0 * (work_w / work_h)) / work_w
        cx_w = int(round(ch["cxNorm"] * work_w))
        cy_w = int(round(ch["cyNorm"] * work_h))
        cbox = max(5, int(round(ch["maskRadiusNorm"] * work_w * 1.4)))
        cy0, cy1 = max(0, cy_w - cbox), min(work_h, cy_w + cbox + 1)
        cx0, cx1 = max(0, cx_w - cbox), min(work_w, cx_w + cbox + 1)
        dt = 1.0 / target_fps

        frames_out = []
        duplicate_frames = 0
        moving_pairs = 0
        spec_rejected = 0
        frame_bytes = work_w * work_h * 3
        stream_t0 = time.perf_counter()

        for w_idx, win in enumerate(windows):
            if job.get("cancel"):
                break
            win_len = max(0.2, win["end"] - win["start"])
            # Hybrid fast + frame-exact seek: jump to 3s before window, then accurate-seek to exact millisecond!
            fast_ss = max(0.0, win["start"] - 3.0)
            fine_ss = max(0.0, win["start"] - fast_ss)
            cmd = [
                "ffmpeg", "-v", "error", "-hwaccel", "auto",
                "-ss", f"{fast_ss:.3f}",
                "-i", str(video_path),
                "-ss", f"{fine_ss:.3f}",
                "-t", f"{win_len:.3f}",
                "-vf", f"fps={target_fps},scale={work_w}:{work_h}:flags=fast_bilinear",
                "-f", "rawvideo", "-pix_fmt", "rgb24", "-"
            ]
            proc = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, bufsize=frame_bytes * 8)

            prev_gray = None
            prev_c_luma = None
            prev_c_red = None
            local_i = 0
            last_pov = {"isYou": True, "status": "YOU", "reason": "Alive", "score": 1.0}

            while True:
                if job.get("cancel"):
                    proc.terminate()
                    break
                buf = proc.stdout.read(frame_bytes)
                if len(buf) < frame_bytes:
                    break

                rgb = np.frombuffer(buf, dtype=np.uint8).reshape(work_h, work_w, 3)
                t_sec = win["start"] + local_i * dt

                # Per-frame Alive-POV check (every 6th frame @ 60Hz = 10Hz, plus boundaries)
                if filter_spec and pov_refs:
                    if local_i == 0 or local_i % 6 == 0 or not last_pov["isYou"]:
                        last_pov = classify_pov(extract_pov_sig(rgb, ch, preset), pov_refs, preset)
                    if not last_pov["isYou"]:
                        spec_rejected += 1
                is_you = last_pov["isYou"]

                gray = (0.299 * rgb[..., 0] + 0.587 * rgb[..., 1] + 0.114 * rgb[..., 2]).astype(np.float32)

                # Center reticle flash / hitmarker cues
                c_patch = rgb[cy0:cy1, cx0:cx1].astype(np.float32)
                c_luma = float((0.299 * c_patch[..., 0] + 0.587 * c_patch[..., 1] + 0.114 * c_patch[..., 2]).mean())
                c_red = float(np.maximum(0.0, c_patch[..., 0] - (c_patch[..., 1] + c_patch[..., 2]) * 0.5).mean())

                dx = dy = fg_motion = zoom_delta = move_energy = 0.0
                if prev_gray is not None and is_you:
                    dx, dy, fg_motion, zoom_delta, move_energy = phase_corr_motion(prev_gray, gray, window_mask, valid_bool)
                    prev_spd = frames_out[-1]["speedDegSec"] if (frames_out and frames_out[-1]["windowIdx"] == w_idx) else 0.0
                    if prev_spd > 18.0 or math.hypot(dx, dy) > 0.35:
                        moving_pairs += 1
                        if float(np.abs(gray[::2, ::2] - prev_gray[::2, ::2]).mean()) < 0.22:
                            duplicate_frames += 1

                spd_work = math.hypot(dx, dy)
                spd_deg = spd_work * deg_per_px * target_fps
                spd_1080 = spd_work * norm1080_per_px * target_fps
                c_flash = max(0.0, c_luma - prev_c_luma) if prev_c_luma is not None else 0.0
                hit_spike = max(0.0, c_red - prev_c_red) if prev_c_red is not None else 0.0

                frames_out.append({
                    "idx": len(frames_out),
                    "windowIdx": w_idx,
                    "isWindowStart": (local_i == 0) or (not is_you),
                    "isYou": is_you,
                    "povStatus": last_pov["status"],
                    "povReason": last_pov["reason"],
                    "povScore": round(last_pov["score"], 3),
                    "t": round(t_sec, 4),
                    "dx": round(dx, 3),
                    "dy": round(dy, 3),
                    "vx": round(dx * norm1080_per_px * target_fps, 1),
                    "vy": round(dy * norm1080_per_px * target_fps, 1),
                    "speedDegSec": round(spd_deg, 2),
                    "speed1080PxSec": round(spd_1080, 1),
                    "fgMotion": round(fg_motion, 3),
                    "zoomDelta": round(zoom_delta, 3),
                    "moveEnergy": round(move_energy, 3),
                    "meanDiff": 0.0,
                    "centerFlash": round(c_flash, 2),
                    "hitColorSpike": round(hit_spike, 2),
                    "isFlick": False,
                    "isTracking": False,
                    "isShot": False,
                    "isHitCue": False,
                })

                prev_gray = gray if is_you else None
                prev_c_luma = c_luma if is_you else None
                prev_c_red = c_red if is_you else None
                local_i += 1

                if len(frames_out) % 30 == 0:
                    elapsed = max(0.05, time.perf_counter() - stream_t0)
                    pfps = len(frames_out) / elapsed
                    pct = int(clamp(35 + (len(frames_out) / total_expected_frames) * 60, 35, 95))
                    eta = max(0, int((total_expected_frames - len(frames_out)) / max(1.0, pfps)))
                    set_prog(
                        pct,
                        f"TURBO 60Hz Flow: Fight {w_idx + 1}/{len(windows)} ({len(frames_out)} frames)",
                        f"FFmpeg+NumPy @ {pfps:.0f} frames/sec • ETA {eta}s • Skipped {len(skipped_windows)} spec fights"
                    )

            proc.wait()

        dup_pct = (duplicate_frames / moving_pairs * 100.0) if moving_pairs > 10 else 0.0
        specs["duplicateFramePct"] = round(dup_pct, 2)
        if dup_pct >= 14.0:
            specs["fpsLocked"] = False

        elapsed_total = round(time.perf_counter() - t0_all, 2)
        set_prog(100, f"Turbo Analysis Done in {elapsed_total}s!", f"Processed {len(frames_out)} frames @ {target_fps} FPS ({len(frames_out) / max(0.1, elapsed_total):.0f} f/s)")

        job["result"] = {
            "engine": "TURBO (FFmpeg + NumPy 2D FFT)",
            "elapsedSec": elapsed_total,
            "targetSampleFps": target_fps,
            "dt": dt,
            "workW": work_w,
            "workH": work_h,
            "videoSpecs": specs,
            "crosshair": ch,
            "audioMeta": {
                "musicDetected": audio_data["musicDetected"],
                "musicRatioPct": audio_data["musicRatioPct"],
                "bassRejected": audio_data["bassRejected"],
                "beatsRejected": audio_data["beatsRejected"],
                "filterMusic": filter_music,
            },
            "shotTimes": shot_times,
            "plan": plan,
            "frames": frames_out,
            "specFramesRejected": spec_rejected,
        }
        job["status"] = "done"
    except Exception as exc:
        job["status"] = "error"
        job["error"] = str(exc)


# =========================================================================
# 7. HTTP SERVER (Static Web App + Local Turbo API)
# =========================================================================
class TurboHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT_DIR), **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        super().end_headers()

    def log_message(self, fmt, *args):
        # Keep console clean
        pass

    def _send_json(self, payload, status=200):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/health":
            self._send_json({"ok": True, "engine": "FFmpeg + NumPy Turbo", "numpy": np.__version__})
            return
        if parsed.path.startswith("/api/status/"):
            job_id = parsed.path.split("/")[-1]
            job = JOBS.get(job_id)
            if not job:
                self._send_json({"error": "Job not found"}, 404)
                return
            resp = {
                "status": job["status"],
                "pct": job["pct"],
                "label": job["label"],
                "detail": job["detail"],
                "error": job.get("error"),
            }
            if job["status"] == "done":
                resp["result"] = job["result"]
            self._send_json(resp)
            return
        super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/upload":
            length = int(self.headers.get("Content-Length", "0"))
            filename = self.headers.get("X-File-Name", "clip.mp4")
            ext = Path(filename).suffix or ".mp4"
            file_id = uuid.uuid4().hex
            dest = TEMP_DIR / f"{file_id}{ext}"

            remaining = length
            with open(dest, "wb") as f:
                while remaining > 0:
                    chunk = self.rfile.read(min(remaining, 1024 * 1024))
                    if not chunk:
                        break
                    f.write(chunk)
                    remaining -= len(chunk)

            UPLOADED_FILES[file_id] = {"path": dest, "name": filename, "size": length}
            self._send_json({"fileId": file_id, "size": length})
            return

        if parsed.path == "/api/analyze":
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(length)
            params = json.loads(raw.decode("utf-8"))
            job_id = uuid.uuid4().hex
            JOBS[job_id] = {
                "status": "running",
                "pct": 1,
                "label": "Starting Turbo Engine...",
                "detail": "Initializing FFmpeg + NumPy pipeline...",
                "cancel": False,
                "result": None,
            }
            threading.Thread(target=run_turbo_job, args=(job_id, params), daemon=True).start()
            self._send_json({"jobId": job_id})
            return

        if parsed.path.startswith("/api/cancel/"):
            job_id = parsed.path.split("/")[-1]
            if job_id in JOBS:
                JOBS[job_id]["cancel"] = True
            self._send_json({"ok": True})
            return

        self.send_error(HTTPStatus.NOT_FOUND)


def cleanup_temp():
    try:
        shutil.rmtree(TEMP_DIR, ignore_errors=True)
    except Exception:
        pass


if __name__ == "__main__":
    print(f"KRASH FPS Clip Reviewer — TURBO ENGINE (FFmpeg + NumPy {np.__version__})")
    print(f"Open in browser: http://localhost:{PORT}/index.html")
    print("Press Ctrl+C to stop.")
    server = ThreadingHTTPServer(("127.0.0.1", PORT), TurboHandler)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down Turbo Engine...")
    finally:
        server.server_close()
        cleanup_temp()
