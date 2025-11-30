@echo off
echo ========================================
echo    PixelRoyal - Setup Automatico
echo ========================================
echo.

echo [1/5] Verificando Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js nao encontrado!
    echo Por favor, instale o Node.js em: https://nodejs.org
    pause
    exit /b 1
)
echo ✅ Node.js encontrado!

echo.
echo [2/5] Instalando dependencias...
call npm install
if %errorlevel% neq 0 (
    echo ❌ Erro ao instalar dependencias!
    pause
    exit /b 1
)
echo ✅ Dependencias instaladas!

echo.
echo [3/5] Criando arquivo de configuracao...
if not exist .env (
    copy .env.example .env >nul
    echo ✅ Arquivo .env criado!
    echo ⚠️  Configure suas credenciais de email no arquivo .env
) else (
    echo ✅ Arquivo .env ja existe!
)

echo.
echo [4/5] Criando diretorios necessarios...
if not exist uploads mkdir uploads
if not exist images mkdir images
echo ✅ Diretorios criados!

echo.
echo [5/5] Testando servidor...
echo Iniciando servidor de teste...
timeout /t 2 >nul
start /b node server.js
timeout /t 3 >nul

echo.
echo ========================================
echo        Setup Concluido! 🎉
echo ========================================
echo.
echo Para iniciar o projeto:
echo   npm start
echo.
echo Para desenvolvimento:
echo   npm run dev
echo.
echo Acesse: http://localhost:3000
echo.
echo ⚠️  Nao esqueca de configurar o email no arquivo .env
echo.
pause