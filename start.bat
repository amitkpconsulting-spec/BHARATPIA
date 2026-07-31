@echo off
:: ============================================================================
:: Local PIA (Privacy Impact Assessment & Governance Engine)
:: Execution & Browser Launcher Script (start.bat)
:: ============================================================================

title Local PIA - Server Engine
color 0B
cls

echo ============================================================================
echo         STARTING LOCAL PIA - PRIVACY IMPACT ASSESSMENT ENGINE
echo ============================================================================
echo.
echo Select Execution Runtime Mode:
echo [1] Run application natively using Node.js / Express Server (Port 3000)
echo [2] Run application containerized using Docker (Port 3000)
echo.
set /p RUN_MODE="Enter choice [1 or 2]: "

if "%RUN_MODE%"=="2" goto DOCKER_MODE
goto NODE_MODE

:NODE_MODE
echo.
echo ============================================================================
echo [MODE] Starting Local PIA natively via Node.js / Express Engine...
echo ============================================================================
echo.

echo [1/3] Validating Environment...
if exist ".venv\Scripts\activate.bat" (
    call .venv\Scripts\activate.bat
)

echo [2/3] Booting Application Server...
echo Launching Local PIA Application on http://localhost:3000 ...
if exist "package.json" (
    start /B npm run dev > logs\server.log 2>&1
) else (
    start /B node server.ts > logs\server.log 2>&1
)

echo [3/3] Waiting 4 seconds for server initialization...
timeout /t 4 /nobreak >nul

echo Opening Local PIA Web Application in default browser...
start http://localhost:3000

color 0A
echo.
echo ============================================================================
echo Local PIA Server is currently RUNNING (Node.js Mode)!
echo Access Web Portal: http://localhost:3000
echo Status Logs: logs\server.log
echo.
echo [INSTRUCTIONS] Press Ctrl+C or close this window to stop Local PIA safely.
echo ============================================================================
echo.

:NODE_LOOP
timeout /t 10 /nobreak >nul
goto NODE_LOOP


:DOCKER_MODE
echo.
echo ============================================================================
echo [MODE] Starting Local PIA via Docker Container Engine...
echo ============================================================================
echo.

docker --version >nul 2>&1
if %errorlevel% neq 0 (
    color 0C
    echo [ERROR] Docker engine is not installed or not running in system PATH!
    echo Please install Docker Desktop from https://www.docker.com/ or use Option [1].
    echo.
    pause
    exit /b 1
)

echo Building & Launching Docker Container...
if exist "docker-compose.yml" (
    docker-compose up -d --build
) else (
    docker build -t local-pia-engine .
    docker run -d -p 3000:3000 --name local-pia-container local-pia-engine
)

echo [3/3] Waiting 4 seconds for container initialization...
timeout /t 4 /nobreak >nul

echo Opening Local PIA Web Application in default browser...
start http://localhost:3000

color 0A
echo.
echo ============================================================================
echo Local PIA Container is currently RUNNING (Docker Mode)!
echo Access Web Portal: http://localhost:3000
echo.
echo [INSTRUCTIONS] Run 'docker stop local-pia-container' to halt execution.
echo ============================================================================
echo.
pause
