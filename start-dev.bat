@echo off
echo Starting Patient Health Record Management System...
echo.

echo 1. Starting Backend (Spring Boot)...
start "Backend" cmd /k "cd backend && mvn spring-boot:run"

echo 2. Waiting for backend to start...
timeout /t 10 /nobreak > nul

echo 3. Starting Frontend (React + Vite)...
start "Frontend" cmd /k "npm run dev"

echo.
echo Both servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Demo credentials:
echo Username: admin
echo Password: admin123
echo.
pause
