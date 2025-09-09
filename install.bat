@echo off
REM SIGUR - Script de Instalación para Windows
REM Sistema Integral de Gestión de Unidades Renales

echo ==========================================
echo   SIGUR - Instalación Automatizada
echo   Sistema Integral de Gestión de Unidades Renales
echo ==========================================

REM Verificar Python
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Error: Python no está instalado
    echo Por favor instale Python 3.8 o superior
    pause
    exit /b 1
)

echo ✅ Python encontrado
python --version

REM Crear entorno virtual
echo 📦 Creando entorno virtual...
python -m venv venv

REM Activar entorno virtual
echo 🔧 Activando entorno virtual...
call venv\Scripts\activate

REM Actualizar pip
echo ⬆️  Actualizando pip...
python -m pip install --upgrade pip

REM Instalar dependencias
echo 📚 Instalando dependencias...
pip install -r requirements.txt
if errorlevel 1 (
    echo ❌ Error instalando dependencias
    pause
    exit /b 1
)

REM Crear directorios necesarios
echo 📁 Creando directorios...
if not exist "uploads" mkdir uploads
if not exist "models" mkdir models
if not exist "logs" mkdir logs

echo.
echo ✅ ¡Instalación completada exitosamente!
echo.
echo Para iniciar SIGUR:
echo   1. Activar entorno: venv\Scripts\activate
echo   2. Ejecutar aplicación: python app.py
echo   3. Abrir navegador: http://localhost:5000
echo.
echo Credenciales por defecto:
echo   Usuario: admin
echo   Contraseña: admin123
echo.
echo ==========================================
echo   SIGUR listo para usar
echo ==========================================
pause
