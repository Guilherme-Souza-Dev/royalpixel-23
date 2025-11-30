@echo off
echo ========================================
echo    PixelRoyal - Setup PHP + MySQL
echo ========================================
echo.

echo [INFO] Para usar o sistema completo, voce precisa:
echo.
echo 1. XAMPP ou WAMP instalado
echo 2. Apache e MySQL rodando
echo 3. Projeto na pasta htdocs (XAMPP) ou www (WAMP)
echo.

echo [1/3] Verificando estrutura de arquivos...
if exist "api\register.php" (
    echo ✅ API PHP encontrada
) else (
    echo ❌ API PHP nao encontrada
    pause
    exit /b 1
)

if exist "config\database.php" (
    echo ✅ Configuracao do banco encontrada
) else (
    echo ❌ Configuracao do banco nao encontrada
    pause
    exit /b 1
)

echo.
echo [2/3] Instrucoes de instalacao:
echo.
echo 1. Copie esta pasta para:
echo    - XAMPP: C:\xampp\htdocs\pixelroyal
echo    - WAMP: C:\wamp64\www\pixelroyal
echo.
echo 2. Inicie Apache e MySQL no painel de controle
echo.
echo 3. Acesse: http://localhost/pixelroyal
echo.

echo [3/3] Configuracao do banco:
echo.
echo - O banco sera criado automaticamente
echo - Nome: pixelroyal_db
echo - Usuario: root (sem senha)
echo.
echo Se precisar alterar, edite: config/database.php
echo.

echo ========================================
echo        Setup Concluido! 🎉
echo ========================================
echo.
echo Proximos passos:
echo 1. Mova para htdocs/www
echo 2. Inicie Apache + MySQL
echo 3. Acesse http://localhost/pixelroyal
echo.
pause