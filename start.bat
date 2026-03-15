@echo off
echo ========================================
echo  Account Management System - Startup
echo ========================================
echo.

REM Check if we're in the right directory
if not exist "backend\server.js" (
    echo Error: Please run this script from the project root directory
    pause
    exit /b 1
)

echo Starting Backend Server...
echo.
start cmd /k "cd backend && npm run dev"

timeout /t 3 /nobreak > nul

echo Starting Frontend Server...
echo.
start cmd /k "cd frontend && npm run dev"

echo.
echo ========================================
echo  Servers Starting...
echo ========================================
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Opening browser in 5 seconds...
echo.

timeout /t 5 /nobreak > nul

start http://localhost:3000

echo Done! Check the terminal windows for any errors.
pause
