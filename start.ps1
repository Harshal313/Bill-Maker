# Bill Maker - One Click Launcher (PowerShell)
# This script starts both backend and frontend servers

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$BackendDir = Join-Path $ScriptDir "backend"
$FrontendDir = Join-Path $ScriptDir "frontend"
$PythonExe = Join-Path $ScriptDir ".venv\Scripts\python.exe"

# Check if Python exists
if (-not (Test-Path $PythonExe)) {
    Write-Host "Error: Python virtual environment not found at $PythonExe" -ForegroundColor Red
    Write-Host "Please run:" -ForegroundColor Yellow
    Write-Host "  python -m venv .venv" -ForegroundColor Yellow
    Write-Host "  .venv\Scripts\pip install -r backend/requirements.txt" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

# Check if npm exists
$npmPath = & where.exe npm 2>$null
if (-not $npmPath) {
    Write-Host "Error: npm is not installed or not in PATH" -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org/" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

# Kill any existing Python or Node processes on these ports
Write-Host "Cleaning up previous processes..." -ForegroundColor Cyan
Get-Process python -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue

Write-Host ""
Write-Host "========================================"  -ForegroundColor Green
Write-Host " Bill Maker - Starting Application"      -ForegroundColor Green
Write-Host "========================================"  -ForegroundColor Green
Write-Host ""

Write-Host "Starting Backend Server..." -ForegroundColor Cyan
Write-Host "Backend will run on: http://127.0.0.1:8000" -ForegroundColor Yellow

# Start backend
$backendProcess = Start-Process -FilePath $PythonExe -ArgumentList "-m uvicorn server:app --host 127.0.0.1 --port 8000" `
    -WorkingDirectory $BackendDir -WindowStyle Normal -PassThru

Write-Host "Backend PID: $($backendProcess.Id)" -ForegroundColor Gray

# Wait for backend to start
Start-Sleep -Seconds 3

Write-Host ""
Write-Host "Starting Frontend Server..." -ForegroundColor Cyan
Write-Host "Frontend will run on: http://localhost:5174" -ForegroundColor Yellow

# Start frontend
$frontendProcess = Start-Process -FilePath "cmd.exe" -ArgumentList "/k npm run dev" `
    -WorkingDirectory $FrontendDir -WindowStyle Normal -PassThru

Write-Host "Frontend PID: $($frontendProcess.Id)" -ForegroundColor Gray

# Wait for frontend to start
Start-Sleep -Seconds 5

Write-Host ""
Write-Host "Opening application in browser..." -ForegroundColor Cyan
Start-Process "http://localhost:5174"

Write-Host ""
Write-Host "========================================"  -ForegroundColor Green
Write-Host " Application Started Successfully!"       -ForegroundColor Green
Write-Host "========================================"  -ForegroundColor Green
Write-Host ""
Write-Host "Backend:  http://127.0.0.1:8000"        -ForegroundColor Yellow
Write-Host "Frontend: http://localhost:5174"         -ForegroundColor Yellow
Write-Host ""
Write-Host "To stop the application, close both terminal windows." -ForegroundColor Gray
Write-Host ""
Write-Host "Press Enter to continue..." -ForegroundColor Gray
Read-Host | Out-Null

# Wait for processes to finish
Wait-Process -Id $backendProcess.Id, $frontendProcess.Id
