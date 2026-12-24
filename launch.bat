@echo off
title KRASH FPS Clip Reviewer (TURBO Engine)
cd /d "%~dp0"

where python >nul 2>nul
if errorlevel 1 (
    echo Python is not installed. Run setup_turbo.bat first!
    pause
    exit /b 1
)

python -c "import numpy" >nul 2>nul
if errorlevel 1 (
    echo NumPy is missing. Run setup_turbo.bat first!
    pause
    exit /b 1
)

echo Starting KRASH FPS Clip Reviewer TURBO Engine (FFmpeg + NumPy) on http://localhost:8765 ...
start "" "http://localhost:8765/index.html"
python server.py
pause
