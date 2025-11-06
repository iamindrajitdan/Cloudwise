@echo off
echo Starting CloudWise Local Development...
echo.
echo Backend API will run on: http://localhost:3001
echo Frontend will run on: http://localhost:3000
echo.
start cmd /k "cd backend && npm run dev"
timeout /t 3 /nobreak >nul
start cmd /k "cd frontend && npm run dev"
echo.
echo Both servers starting...
echo Open http://localhost:3000 in your browser
