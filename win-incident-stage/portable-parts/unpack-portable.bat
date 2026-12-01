@echo off
setlocal EnableDelayedExpansion
cd /d "%~dp0"

set "PART_LIST="
for %%F in (win-incident-stage-portable.zip.0*) do (
  if defined PART_LIST (
    set "PART_LIST=!PART_LIST!+"%%F""
  ) else (
    set "PART_LIST="%%F""
  )
)

if not defined PART_LIST (
  echo [ERROR] No split archive parts found in "%~dp0".
  pause
  exit /b 1
)

if not exist "..\release" mkdir "..\release"
set "MERGED_ZIP=..\release\win-incident-stage-portable.zip"
set "TARGET_DIR=..\release\win-incident-stage-portable"

echo [1/3] Merging split parts...
copy /b %PART_LIST% "%MERGED_ZIP%" >nul
if errorlevel 1 (
  echo [ERROR] Failed to merge archive parts.
  pause
  exit /b 1
)

echo [2/3] Extracting portable app to "%TARGET_DIR%"...
if not exist "%TARGET_DIR%" mkdir "%TARGET_DIR%"
tar.exe -xf "%MERGED_ZIP%" -C "%TARGET_DIR%"
if errorlevel 1 (
  echo [ERROR] Failed to extract "%MERGED_ZIP%".
  echo You can also extract win-incident-stage-portable.zip.001 with 7-Zip or Bandizip.
  pause
  exit /b 1
)

echo [3/3] Cleaning temporary merged archive...
del /f /q "%MERGED_ZIP%" >nul 2>&1

if not exist "%TARGET_DIR%\IncidentStage.exe" (
  echo [ERROR] IncidentStage.exe was not found after extraction.
  pause
  exit /b 1
)

echo [OK] Portable app is ready: "%TARGET_DIR%\IncidentStage.exe"
echo You can now run "..\start-desktop-silent.vbs" or "%TARGET_DIR%\IncidentStage.exe".
pause
exit /b 0
