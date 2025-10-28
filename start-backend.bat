@echo off
echo ========================================
echo Starting Travel Assistant Backend
echo ========================================
cd backend
echo Building the project...
call mvn clean install
if %ERRORLEVEL% NEQ 0 (
    echo Build failed!
    pause
    exit /b 1
)
echo Starting Spring Boot application...
call mvn spring-boot:run

