@echo off
title KRASH FPS Clip Reviewer (TURBO Engine)
cd /d "%~dp0"
echo Starting KRASH FPS Clip Reviewer TURBO Engine (FFmpeg + NumPy) on http://localhost:8765 ...
start "" "http://localhost:8765/index.html"
python server.py
pause
