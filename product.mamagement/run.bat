@echo off
title ProductHub - Spring Boot
echo ============================================
echo   ProductHub - Starting Spring Boot App
echo ============================================
echo.

:: Set JAVA_HOME if not already set
if "%JAVA_HOME%"=="" (
    set "JAVA_HOME=C:\Program Files\Java"
)

echo JAVA_HOME = %JAVA_HOME%
echo.

:: Verify java exists
if not exist "%JAVA_HOME%\bin\java.exe" (
    echo [ERROR] java.exe not found at %JAVA_HOME%\bin\java.exe
    echo Please install JDK 17+ and update JAVA_HOME in this script.
    pause
    exit /b 1
)

:: Move to the script's own directory (project root)
cd /d "%~dp0"

echo Starting application...
echo Open browser at: http://localhost:8081
echo Press Ctrl+C to stop.
echo.

call mvnw.cmd spring-boot:run

pause
