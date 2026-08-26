@echo off
REM ============================================================
REM  PuchoXBI - One-click startup
REM  Starts PostgreSQL + Backend + Frontend, then opens browser
REM ============================================================
title PuchoXBI Startup

set PGBIN=C:\Program Files\PostgreSQL\17\bin
set PGDATA=C:\Users\ehsuser\postgresql-data
set ROOT=C:\Users\ehsuser\Desktop\PUCHOMAGENTA\puchoxbi

echo.
echo [1/4] Starting PostgreSQL...
"%PGBIN%\pg_ctl.exe" -D "%PGDATA%" status >nul 2>&1
if errorlevel 1 (
    "%PGBIN%\pg_ctl.exe" -D "%PGDATA%" -l "%PGDATA%\logfile" -o "-p 5433" start
) else (
    echo   PostgreSQL is already running.
)

echo.
echo [2/4] Starting Backend...
netstat -ano | findstr ":3001" | findstr "LISTENING" >nul 2>&1
if errorlevel 1 (
    start "PuchoXBI Backend" cmd /c "cd /d %ROOT%\backend && npm run dev"
    echo   Backend starting on http://localhost:3001 ...
) else (
    echo   Backend is already running.
)

echo.
echo [3/4] Starting Frontend...
netstat -ano | findstr ":5173" | findstr "LISTENING" >nul 2>&1
if errorlevel 1 (
    start "PuchoXBI Frontend" cmd /c "cd /d %ROOT%\frontend && npm run dev"
    echo   Frontend starting on http://localhost:5173 ...
) else (
    echo   Frontend is already running.
)

echo.
echo [4/4] Opening browser in 6 seconds...
timeout /t 6 /nobreak >nul
start http://localhost:5173

echo.
echo ============================================================
echo  LOGIN:  admin@puchoxbi.com  /  admin123
echo ============================================================
echo.
echo Keep this window open. Close the "Backend" and "Frontend"
echo windows to stop the app.
echo.
pause
