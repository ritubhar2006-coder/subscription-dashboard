@echo off
echo ========================================================
echo   🥖 Levain ^& Crumb - Launching Full-Stack Services
echo ========================================================
echo Starting Backend (Port 5000)...
start "Levain Crumb Backend" cmd /k "cd backend && npm run dev"

echo Starting Frontend (Port 5173)...
start "Levain Crumb Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo Both servers started!
echo Frontend will be accessible at: http://localhost:5173
echo Backend API available at:       http://localhost:5000/api/health
echo ========================================================
