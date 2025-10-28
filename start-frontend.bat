@echo off
echo ========================================
echo Starting Travel Assistant Frontend
echo ========================================
cd frontend
echo Installing dependencies...
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo Installation failed!
    pause
    exit /b 1
)
echo Starting development server...
call npm run dev

