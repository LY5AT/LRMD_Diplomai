@echo off
REM ============================================================
REM  LRMD WAL Contest diplomai - paleidimas
REM  Dukart paspausk siaja faila kad pradeti.
REM ============================================================

cd /d "%~dp0"

where python >nul 2>nul
if %errorlevel% neq 0 (
    echo.
    echo  ====================================================
    echo  Python neirastas!
    echo  ====================================================
    echo.
    echo  Atsisiusk ir idiek Python 3 nuo:
    echo  https://www.python.org/downloads/
    echo.
    echo  Diegimo metu pazymek "Add Python to PATH".
    echo.
    pause
    exit /b 1
)

echo.
echo  ====================================================
echo  LRMD WAL Contest diplomai
echo  ====================================================
echo.
echo  Serveris paleidziamas: http://localhost:8765
echo.
echo  Po keliu sekundziu atsidarys narsykle.
echo  Norint sustabdyti server'i - uzdaryk si langa.
echo.

REM Atidaryti narsykle po 2 sekundziu (kad serveris spetu pasileisti)
start "" /B cmd /c "timeout /t 2 /nobreak >nul && start http://localhost:8765/"

REM Paleisti serveri (uzblokuoja, kol langas atviras)
python -m http.server 8765
