# KRASH PROJECT // Tactical Aim Telemetry

A local-first combat-footage analysis tool for measuring individual aiming mechanics directly from recorded gameplay clips, with zero cloud uploads required. It pairs a browser computer-vision fallback with an optional Python Turbo engine (`server.py`) powered by FFmpeg decoding, vectorized NumPy 2D FFT phase-correlation optical flow, and DSP gunshot-vs-music isolation.

## Scientific Substrate (Rogers et al., 2024)
Grounded in **Rogers, Trotter, Johnson, Desbrow & King (2024)**, *"KovaaK's aim trainer as a reliable metrics platform for assessing shooting proficiency in esports players: a pilot study"* (*Frontiers in Sports and Active Living* 6:1309991, DOI: `10.3389/fspor.2024.1309991`), which reported good-to-excellent reliability (`ICC = 0.947–0.995`) across four core shooting domains:
- **Micro Flicking** (small static target acquisitions)
- **Macro Flicking** (wide target transitions)
- **Strafe Tracking** (sustained moving-target tracking)
- **Wall Peeking** (movement-and-peek shooting synchronization)

Because raw K/D, W/L, and rank mix in extrinsic team factors—and live matches carry higher cognitive load than controlled aim-trainer drills—the tool separates auto-CV estimates from frame-verified markers (`1–7`) and supports multi-fight averages, SDs, and 95% confidence intervals.

## Stripping Game Interference Without Erasing Game Identity
- **Universal Unbiased Scoring Standard (`UNIVERSAL_STANDARD`)**: Every game and player is graded on the same weight and threshold ruler so presets do not artificially curve or inflate grades.
- **Objective Engine Presets (`GAME_PRESETS`)**: Game entries (such as *Titanfall 2*, *Apex Legends*, *Counter-Strike 2*, *Valorant*, *Spectre Divide*, and *ARC Raiders*) supply objective engine geometry—FOV, crosshair offset/mask radius, HUD exclusion boxes, counter-strafe relevance, and dual-body context—while normalizing motion into 1080p and degree-per-second units.
- **HUD, Reticle & POV Isolation**: Static reticle variance masking and HUD/viewmodel masks keep overlays from pulling camera-pan estimates toward zero, while POV/portrait fingerprinting and manual `[P]` locks filter out spectating, death flashes, killcams, and menus (with per-window exclusion controls).
- **Audio & Cut Filtering**: Bandpass crack isolation (`1.8–9.2 kHz` vs. `<320 Hz` bass), BPM beat rejection, and 1-frame teleport/cut rejection keep music drops and camera swaps from polluting shot counts, flick peaks, or recoil metrics.

## First-Time Setup (Turbo Engine)
The Turbo backend (`server.py`) uses **Python 3**, **NumPy**, and **FFmpeg** (`ffmpeg` + `ffprobe`).
1. Click **Code -> Download ZIP** on GitHub and **extract/unzip** the folder (do not run from inside the zip preview).
2. Double-click **`setup_turbo.bat`** once to automatically install Python (if missing), NumPy, and FFmpeg via `winget`.
   *(If Windows SmartScreen pops up on the `.bat` file, click **More info -> Run anyway**.)*
3. Double-click **`launch.bat`** to start the tool at `http://localhost:8765/index.html`.
