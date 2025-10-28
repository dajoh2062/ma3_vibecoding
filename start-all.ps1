# Travel Assistant - PowerShell Startup Script

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Travel Assistant - Starting All Services" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "This will start both backend and frontend in separate windows." -ForegroundColor White
Write-Host ""

# Start Backend
Write-Host "Starting Backend Server..." -ForegroundColor Green
Start-Process cmd -ArgumentList "/k", "cd /d `"$PWD\backend`" && mvn spring-boot:run" -WindowStyle Normal

# Wait a bit before starting frontend
Start-Sleep -Seconds 3

# Start Frontend
Write-Host "Starting Frontend Server..." -ForegroundColor Green
Start-Process cmd -ArgumentList "/k", "cd /d `"$PWD\frontend`" && npm install && npm run dev" -WindowStyle Normal

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "Services are starting..." -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Backend will be available at: " -NoNewline -ForegroundColor White
Write-Host "http://localhost:8080" -ForegroundColor Cyan
Write-Host "Frontend will be available at: " -NoNewline -ForegroundColor White
Write-Host "http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Two command windows have opened:" -ForegroundColor Yellow
Write-Host "  - Backend window (Maven Spring Boot)" -ForegroundColor Yellow
Write-Host "  - Frontend window (Vite + React)" -ForegroundColor Yellow
Write-Host ""
Write-Host "First run will take 5-10 minutes to download dependencies." -ForegroundColor White
Write-Host "The browser will open automatically when ready." -ForegroundColor White
Write-Host ""
Write-Host "To stop the servers: Close both command windows" -ForegroundColor Cyan
Write-Host ""

