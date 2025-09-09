#!/bin/bash
# SIGUR - Script de Instalación Automatizada
# Sistema Integral de Gestión de Unidades Renales

echo "==========================================="
echo "  SIGUR - Instalación Automatizada"
echo "  Sistema Integral de Gestión de Unidades Renales"
echo "==========================================="

# Verificar Python
if ! command -v python3 &> /dev/null; then
    echo "❌ Error: Python 3 no está instalado"
    echo "Por favor instale Python 3.8 o superior"
    exit 1
fi

echo "✅ Python encontrado: $(python3 --version)"

# Verificar pip
if ! command -v pip3 &> /dev/null; then
    echo "❌ Error: pip3 no está instalado"
    exit 1
fi

echo "✅ pip3 encontrado"

# Crear entorno virtual
echo "📦 Creando entorno virtual..."
python3 -m venv venv

# Activar entorno virtual
echo "🔧 Activando entorno virtual..."
source venv/bin/activate || {
    echo "❌ Error activando entorno virtual"
    exit 1
}

# Actualizar pip
echo "⬆️  Actualizando pip..."
pip install --upgrade pip

# Instalar dependencias
echo "📚 Instalando dependencias..."
pip install -r requirements.txt || {
    echo "❌ Error instalando dependencias"
    exit 1
}

# Crear directorios necesarios
echo "📁 Creando directorios..."
mkdir -p uploads
mkdir -p models
mkdir -p logs

# Inicializar base de datos
echo "🗄️  Inicializando base de datos..."
python app.py &
sleep 5
kill $!

echo ""
echo "✅ ¡Instalación completada exitosamente!"
echo ""
echo "Para iniciar SIGUR:"
echo "  1. Activar entorno: source venv/bin/activate"
echo "  2. Ejecutar aplicación: python app.py"
echo "  3. Abrir navegador: http://localhost:5000"
echo ""
echo "Credenciales por defecto:"
echo "  Usuario: admin"
echo "  Contraseña: admin123"
echo ""
echo "==========================================="
echo "  SIGUR listo para usar"
echo "==========================================="
