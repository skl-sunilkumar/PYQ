@echo off
REM PYQ Website Server Launcher for Windows
REM This script automatically opens the website in your default browser

cls
echo.
echo ╔════════════════════════════════════════╗
echo ║   PYQ Website Server - Quick Start     ║
echo ╚════════════════════════════════════════╝
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ ERROR: Python is not installed or not in PATH
    echo.
    echo Please install Python from: https://www.python.org
    echo Make sure to check "Add Python to PATH" during installation
    echo.
    pause
    exit /b 1
)

REM Get Python version
for /f "tokens=2" %%i in ('python --version 2^>^&1') do set PYTHON_VERSION=%%i
echo ✓ Python %PYTHON_VERSION% found
echo.

REM Create a simple server if needed
echo 📁 Place your PDF files in this folder
echo 📍 Starting server on http://localhost:8000
echo.
echo Preparing to start... (Press Ctrl+C to stop)
echo.

REM Start the Python server
python server.py

if errorlevel 1 (
    echo.
    echo ❌ Server failed to start
    echo Try running: python -m http.server 8000
    pause
    exit /b 1
)

pause
