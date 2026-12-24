@echo off
title KRASH PROJECT - Turbo Engine Setup
cd /d "%~dp0"

echo ========================================================
echo  KRASH PROJECT // Tactical Aim Telemetry - Turbo Setup
echo ========================================================
echo.

:: 1. Check Python
where python >nul 2>nul
if errorlevel 1 (
    echo [1/3] Python not found. Installing Python 3 via winget...
    winget install -e --id Python.Python.3.12 --accept-package-agreements --accept-source-agreements
    echo.
    echo Please close this window, reopen setup_turbo.bat, and run it again
    echo so Windows refreshes your PATH for Python.
    pause
    exit /b 1
) else (
    echo [1/3] Python found.
)

:: 2. Install NumPy
echo.
echo [2/3] Installing NumPy...
python -m pip install --upgrade pip >nul 2>nul
python -m pip install numpy
if errorlevel 1 (
    echo Failed to install NumPy. Check your internet connection or Python install.
    pause
    exit /b 1
)

:: 3. Check / Install FFmpeg (includes ffprobe)
echo.
where ffmpeg >nul 2>nul
if errorlevel 1 (
    echo [3/3] FFmpeg not found. Installing FFmpeg via winget...
    winget install -e --id Gyan.FFmpeg --accept-package-agreements --accept-source-agreements
    echo.
    echo Done! Close this window and double-click launch.bat to start.
) else (
    echo [3/3] FFmpeg already installed.
    echo.
    echo All Turbo Engine requirements are ready! Run launch.bat to start.
)

pause
