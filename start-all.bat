@echo off
echo ========================================
echo Travel Assistant - Starting All Services
echo ========================================
echo.
echo This will start both backend and frontend in separate windows.
echo Press any key to continue...
pause > nul

start "Travel Assistant - Backend" cmd /k "cd backend && mvn spring-boot:run"
timeout /t 5 > nul
start "Travel Assistant - Frontend" cmd /k "cd frontend && npm install && npm run dev"

echo.
echo ========================================
echo Services are starting...
echo ========================================
echo Backend will be available at: http://localhost:8080
echo Frontend will be available at: http://localhost:3000
echo.
echo Press any key to exit this window (services will continue running)
pause > nul

