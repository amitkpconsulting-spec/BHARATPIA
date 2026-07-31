export const SETUP_BAT_SCRIPT = `@echo off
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
:: STEP 1: Prerequisite Checks (Python & Node.js)
:: ----------------------------------------------------------------------------
echo [1/5] Checking System Prerequisites...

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
call .venv\\Scripts\\activate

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
`;

export const START_BAT_SCRIPT = `@echo off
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
if exist ".venv\\Scripts\\activate.bat" (
    call .venv\\Scripts\\activate.bat
)

echo [2/3] Booting Application Server...
echo Launching Local PIA Application on http://localhost:3000 ...
if exist "package.json" (
    start /B npm run dev > logs\\server.log 2>&1
) else (
    start /B node server.ts > logs\\server.log 2>&1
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
echo Status Logs: logs\\server.log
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
`;

export const SQLITE_SCHEMA_DDL = `-- ============================================================================
-- Local PIA Database Architecture (local_pia.db)
-- Engine: SQLite 3.x with WAL Concurrency & Foreign Key Integrity
-- ============================================================================

-- Enable Write-Ahead Logging for high-throughput concurrent reads/writes
PRAGMA journal_mode = WAL;

-- Enforce strict relational foreign key constraints
PRAGMA foreign_keys = ON;

-- Set default text encoding
PRAGMA encoding = "UTF-8";

-- ----------------------------------------------------------------------------
-- 1. USERS TABLE (System Roles & Authentication)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT UNIQUE NOT NULL, -- e.g., 'USR-AUD-001'
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL CHECK(role IN ('AUDITOR', 'FRONTEND_USER', 'ADMIN')),
    department TEXT,
    must_change_password INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- ----------------------------------------------------------------------------
-- 2. PIA_RECORDS TABLE (Assessment Master Records & Risk Scores)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS pia_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    fid TEXT UNIQUE NOT NULL, -- Frontend Server ID: e.g., 'PIA-FE-2026-A8F9K2L1'
    bid TEXT UNIQUE,          -- Backend Audit ID: e.g., 'PIA-BE-IN-2026-000412'
    project_name TEXT NOT NULL,
    industry_sector TEXT NOT NULL CHECK(industry_sector IN (
        'BANKING', 'HOSPITALS', 'RETAIL', 'CORPORATE', 'TRADE', 'AGRICULTURE', 'PHARMA'
    )),
    status TEXT NOT NULL CHECK(status IN (
        'DRAFT', 'SUBMITTED', 'IN_REVISION', 'APPROVED', 'REJECTED'
    )) DEFAULT 'DRAFT',
    created_by_user_id TEXT NOT NULL,
    current_version TEXT DEFAULT 'v1.0',
    impact_score REAL,
    likelihood_score REAL,
    total_risk_score REAL,
    overall_risk_rating TEXT CHECK(overall_risk_rating IN ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL')),
    sme_override_risk_rating TEXT CHECK(sme_override_risk_rating IN ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL')),
    sme_rationale TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by_user_id) REFERENCES users(user_id) ON DELETE RESTRICT
);

-- ----------------------------------------------------------------------------
-- 3. PIA_QUESTIONNAIRE_ANSWERS TABLE (Individual Questionnaire Responses)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS pia_questionnaire_answers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    fid TEXT NOT NULL,
    question_id TEXT NOT NULL, -- e.g., 'Q1_PI_TYPE', 'Q4_LOCATION_STORAGE'
    section TEXT NOT NULL,     -- e.g., 'SENSITIVITY', 'LAWFUL_BASIS', 'AI_USE_CASE'
    score_value INTEGER NOT NULL CHECK(score_value BETWEEN 1 AND 5),
    response_text TEXT,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (fid) REFERENCES pia_records(fid) ON DELETE CASCADE,
    UNIQUE(fid, question_id)
);

-- ----------------------------------------------------------------------------
-- 4. PROVENANCE_LOGS TABLE (Immutable Audit Lineage & SHA-256 Hashes)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS provenance_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    fid TEXT NOT NULL,
    bid TEXT,
    version TEXT NOT NULL,
    action TEXT NOT NULL CHECK(action IN (
        'INITIAL_SUBMISSION', 'SME_REVISION', 'REGULATORY_TAILORING', 'SIGN_OFF', 'DRAFT_SAVED'
    )),
    modified_by_user_id TEXT NOT NULL,
    delta_log_json TEXT NOT NULL, -- JSON delta log string
    sha256_hash TEXT NOT NULL,   -- Cryptographic verification hash
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (fid) REFERENCES pia_records(fid) ON DELETE CASCADE
);

-- ----------------------------------------------------------------------------
-- 5. REGULATORY_TAILORING TABLE (Framework Alignment & Compliance Notes)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS regulatory_tailoring (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    bid TEXT NOT NULL,
    framework_name TEXT NOT NULL CHECK(framework_name IN (
        'DPDP_ACT_2023', 'GDPR', 'ISO_42001', 'NIST_AI_RMF', 'PCI_DSS', 'HIPAA', 'GLBA'
    )),
    tailored_notes TEXT,
    override_risk_level TEXT CHECK(override_risk_level IN ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL')),
    auditor_signoff_by TEXT,
    applied_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (bid) REFERENCES pia_records(bid) ON DELETE CASCADE
);

-- ----------------------------------------------------------------------------
-- INDEXES FOR PERFORMANCE OPTIMIZATION
-- ----------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_pia_fid ON pia_records(fid);
CREATE INDEX IF NOT EXISTS idx_pia_bid ON pia_records(bid);
CREATE INDEX IF NOT EXISTS idx_pia_sector ON pia_records(industry_sector);
CREATE INDEX IF NOT EXISTS idx_pia_status ON pia_records(status);
CREATE INDEX IF NOT EXISTS idx_provenance_fid ON provenance_logs(fid);
CREATE INDEX IF NOT EXISTS idx_answers_fid ON pia_questionnaire_answers(fid);

-- ----------------------------------------------------------------------------
-- TRIGGERS FOR AUTO-UPDATING TIMESTAMP
-- ----------------------------------------------------------------------------
CREATE TRIGGER IF NOT EXISTS update_pia_records_timestamp 
AFTER UPDATE ON pia_records
BEGIN
    UPDATE pia_records SET updated_at = CURRENT_TIMESTAMP WHERE id = OLD.id;
END;

-- ----------------------------------------------------------------------------
-- INITIAL MASTER SEED DATA (Default Auditor & Admin)
-- ----------------------------------------------------------------------------
INSERT OR IGNORE INTO users (user_id, username, password_hash, role, department, must_change_password)
VALUES 
('USR-AUD-001', 'admin', 'pbkdf2:sha256:260000$admin_salt$admin_hash_placeholder', 'ADMIN', 'Data Governance', 0),
('USR-AUD-002', 'dpdp_auditor', 'pbkdf2:sha256:260000$sme_salt$sme_hash_placeholder', 'AUDITOR', 'Privacy Office', 0);
`;
