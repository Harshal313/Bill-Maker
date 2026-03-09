@echo off
REM Bill Maker - One Click Launcher
REM This script starts both backend and frontend servers

setlocal enabledelayedexpansion

REM Get the directory where this script is located
set SCRIPT_DIR=%~dp0

REM Define paths
set BACKEND_DIR=%SCRIPT_DIR%backend
set FRONTEND_DIR=%SCRIPT_DIR%frontend
set PYTHON_EXE=%SCRIPT_DIR%.venv\Scripts\python.exe

REM Check if Python executable exists
if not exist "!PYTHON_EXE!" (
    echo Error: Python virtual environment not found at !PYTHON_EXE!
    echo Please run: python -m venv .venv
    echo Then run: pip install -r backend/requirements.txt
    pause
    exit /b 1
)

REM Check if Node/npm exists
where npm >nul 2>&1
if errorlevel 1 (
    echo Error: npm is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo ========================================
echo  Bill Maker - Starting Application
echo ========================================
echo.
echo Starting Backend Server...
echo Backend will run on: http://127.0.0.1:8000
echo.

REM Start backend in a new window
cd /d "!BACKEND_DIR!"
start "Bill Maker - Backend" "!PYTHON_EXE!" -m uvicorn server:app --host 127.0.0.1 --port 8000

REM Wait for backend to start
timeout /t 3 /nobreak

echo.
echo Starting Frontend Server...
echo Frontend will run on: http://localhost:5174
echo.

REM Start frontend in a new window
cd /d "!FRONTEND_DIR!"
start "Bill Maker - Frontend" cmd /k npm run dev

REM Open browser
timeout /t 5 /nobreak
echo.
echo Opening application in browser...
start http://localhost:5174

echo.
echo ========================================
echo  Application Started Successfully!
echo ========================================
echo.
echo Backend:  http://127.0.0.1:8000
echo Frontend: http://localhost:5174
echo.
echo To stop the application, close both terminal windows.
echo.
pause
