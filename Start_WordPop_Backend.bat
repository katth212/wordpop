@echo off
title WordPop Backend

echo ========================================
echo       WORDPOP - BACKEND STARTER
echo ========================================
echo.

cd /d "%~dp0backend"

if not exist "server.js" (
    echo [ERROR] Cannot find server.js in backend folder.
    pause
    exit /b
)

echo Starting WordPop backend...
echo.

npm.cmd start

echo.
echo Backend has stopped.
pause