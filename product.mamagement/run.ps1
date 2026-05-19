# ProductHub - Spring Boot launcher (PowerShell)
# Run this from ANY location - it always finds the project root automatically.

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $projectRoot

# Set JAVA_HOME for this session if missing
if (-not $env:JAVA_HOME) {
    $env:JAVA_HOME = "C:\Program Files\Java"
    Write-Host "JAVA_HOME set to: $env:JAVA_HOME" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "============================================" -ForegroundColor Cyan
Write-Host "  ProductHub - Spring Boot" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host "  Project : $projectRoot" -ForegroundColor Gray
Write-Host "  JAVA_HOME: $env:JAVA_HOME" -ForegroundColor Gray
Write-Host "  URL      : http://localhost:8081" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

# Verify mvnw.cmd exists
if (-not (Test-Path "$projectRoot\mvnw.cmd")) {
    Write-Host "[ERROR] mvnw.cmd not found in $projectRoot" -ForegroundColor Red
    Write-Host "Make sure you are running this from the project root." -ForegroundColor Red
    exit 1
}

# Verify java
if (-not (Test-Path "$env:JAVA_HOME\bin\java.exe")) {
    Write-Host "[ERROR] java.exe not found at $env:JAVA_HOME\bin\java.exe" -ForegroundColor Red
    Write-Host "Please install JDK 17+ and set JAVA_HOME correctly." -ForegroundColor Red
    exit 1
}

Write-Host "Starting... (first run downloads Maven ~10MB)" -ForegroundColor Yellow
Write-Host ""

& ".\mvnw.cmd" spring-boot:run
