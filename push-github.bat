@echo off
echo =================================
echo    NETTOYAGE ET PUSH GITHUB
echo =================================

echo.
echo 1. Verification de la configuration Git...
git remote -v

echo.
echo 2. Nettoyage des fichiers temporaires...
if exist .next\ (
    echo Suppression du cache .next/...
    git rm -r --cached .next/ >nul 2>&1
    rmdir /s /q .next >nul 2>&1
)

if exist node_modules\ (
    echo Suppression du cache node_modules/...
    git rm -r --cached node_modules/ >nul 2>&1
)

echo.
echo 3. Mise à jour du .gitignore...
findstr /c:".next/" .gitignore >nul 2>&1
if errorlevel 1 (
    echo # Build outputs >> .gitignore
    echo .next/ >> .gitignore
    echo out/ >> .gitignore
    echo.
    echo # Dependencies >> .gitignore
    echo node_modules/ >> .gitignore
    echo.
    echo # Logs >> .gitignore
    echo *.log >> .gitignore
    echo npm-debug.log* >> .gitignore
    echo yarn-debug.log* >> .gitignore
    echo yarn-error.log* >> .gitignore
    echo.
    echo # Environment >> .gitignore
    echo .env*.local >> .gitignore
    echo.
    echo # IDE >> .gitignore
    echo .vscode/ >> .gitignore
    echo .idea/ >> .gitignore
)

echo.
echo 4. Verification de la taille des fichiers...
for /f "tokens=*" %%a in ('git ls-files ^| head -20') do (
    for %%b in ("%%a") do (
        if %%~zb GTR 50000000 (
            echo ⚠️  Fichier volumineux detecte: %%a ^(%%~zb bytes^)
        )
    )
)

echo.
echo 5. Ajout des fichiers modifies...
git add .

echo.
echo 6. Status du repository:
git status --short

echo.
echo 7. Verification des commits recents...
git log --oneline -5

echo.
set /p "commit_msg=Message de commit (ou Entree pour message par defaut): "
if "%commit_msg%"=="" set "commit_msg=🧹 Nettoyage et mise à jour - %date% %time%"

echo.
echo 8. Commit avec le message: "%commit_msg%"
git commit -m "%commit_msg%"

echo.
echo 9. Test de connexion au repository distant...
git ls-remote origin > nul 2>&1
if errorlevel 1 (
    echo ❌ ERREUR: Repository distant non accessible
    echo.
    echo Solutions possibles:
    echo - Verifiez que le repository existe sur GitHub
    echo - Verifiez l'URL du repository: git remote -v
    echo - Creez le repository sur GitHub si necessaire
    echo.
    pause
    exit /b 1
)

echo.
echo 10. Push vers GitHub...
git push origin main

if errorlevel 1 (
    echo.
    echo ❌ Erreur lors du push. Tentatives alternatives...
    
    echo.
    echo Tentative 1: Push avec upstream...
    git push -u origin main
    
    if errorlevel 1 (
        echo.
        echo Tentative 2: Push avec force (ATTENTION: ecrase l'historique distant)...
        set /p "force_confirm=⚠️  Force push? Cela va ecraser l'historique distant! (y/N): "
        if /i "%force_confirm%"=="y" (
            git push --force origin main
        ) else (
            echo.
            echo ❌ Push echoue. Solutions manuelles:
            echo 1. Verifiez les parametres du repository GitHub
            echo 2. Verifiez vos permissions d'ecriture
            echo 3. Contactez l'administrateur du repository
        )
    )
)

echo.
echo ✅ Script terminé !
echo.
pause