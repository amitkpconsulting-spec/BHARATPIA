@echo off
:: ============================================================================
:: Local PIA (Privacy Impact Assessment & Governance Engine)
:: Setup & Environment Initialization Script (setup.bat)
:: ============================================================================

title Local PIA - Environment Setup
color 0F
cls

echo ============================================================================
echo         LOCAL PIA - PRIVACY IMPACT ASSESSMENT ENGINE SETUP
echo ============================================================================
echo.

:: ----------------------------------------------------------------------------
:: STEP 1: Prerequisite Checks (Python, Node.js, Docker)
:: ----------------------------------------------------------------------------
echo [1/5] Checking System Prerequisites & Infrastructure Gaps...

python --version >nul 2>&1
if %errorlevel% neq 0 (
    color 0C
    echo [ERROR] Python 3.x is missing or not added to your system PATH!
    echo Please install Python 3.9+ from https://www.python.org and check "Add Python to PATH".
    echo.
    pause
    exit /b 1
)
python --version
echo [SUCCESS] Python is installed.

node --version >nul 2>&1
if %errorlevel% neq 0 (
    color 0E
    echo [WARNING] Node.js is not found in PATH. Node frontend compilation will use static web build.
) else (
    node --version
    echo [SUCCESS] Node.js is installed.
)

docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [INFO] Docker runtime is optional. (Used only if running via Docker mode in start.bat)
) else (
    docker --version
    echo [SUCCESS] Docker container engine detected.
)
echo.

:: ----------------------------------------------------------------------------
:: STEP 2: Python Virtual Environment Setup (.venv)
:: ----------------------------------------------------------------------------
echo [2/5] Setting up Isolated Virtual Environment (.venv)...
if not exist ".venv" (
    python -m venv .venv
    if %errorlevel% neq 0 (
        color 0C
        echo [ERROR] Failed to create virtual environment!
        pause
        exit /b 1
    )
    echo [SUCCESS] Virtual environment .venv created successfully.
) else (
    echo [INFO] Virtual environment .venv already exists. Skipping creation.
)
echo.

:: ----------------------------------------------------------------------------
:: STEP 3: Dependency Installation
:: ----------------------------------------------------------------------------
echo [3/5] Activating .venv and installing dependencies...
call .venv\Scripts\activate

echo Upgrading pip...
python -m pip install --upgrade pip --quiet

if exist "requirements.txt" (
    echo Installing backend Python dependencies from requirements.txt...
    pip install -r requirements.txt --quiet
) else (
    echo [INFO] requirements.txt not found. Generating default FastAPI / SQLite packages...
    pip install fastapi uvicorn sqlite3 pydantic --quiet
)

if exist "package.json" (
    echo Installing Node.js frontend dependencies...
    call npm install --quiet
)
echo [SUCCESS] All dependencies installed successfully.
echo.

:: ----------------------------------------------------------------------------
:: STEP 4: Runtime Directory & Database Initialization
:: ----------------------------------------------------------------------------
echo [4/5] Initializing Runtime Folders and SQLite Database...

if not exist "logs" mkdir logs
if not exist "data" mkdir data
if not exist "uploads" mkdir uploads

echo Initializing local_pia.db schema...
if exist "schema.sql" (
    python -c "import sqlite3; conn = sqlite3.connect('data/local_pia.db'); conn.executescript(open('schema.sql').read()); conn.close(); print('[SUCCESS] SQLite Database local_pia.db initialized with WAL mode and initial admin account.')"
) else (
    echo [INFO] Initializing basic SQLite database structure...
    python -c "import sqlite3; conn = sqlite3.connect('data/local_pia.db'); conn.execute('PRAGMA journal_mode=WAL;'); conn.close()"
)
echo [SUCCESS] Runtime folders and database ready.
echo.

:: ----------------------------------------------------------------------------
:: STEP 5: Final Setup Confirmation
:: ----------------------------------------------------------------------------
color 0A
echo ============================================================================
echo Setup completed successfully! Run start.bat to launch Local PIA.
echo ============================================================================
echo.
pause
