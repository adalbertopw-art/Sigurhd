#!/usr/bin/env python3
"""
SIGUR - Sistema Integral de Gestión de Unidades Renales
Backend principal usando Flask
"""

import os
import json
import sqlite3
from datetime import datetime, timedelta
from functools import wraps
import logging

from flask import Flask, render_template, request, jsonify, session, redirect, url_for
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash

# Configuración de logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Inicializar Flask
app = Flask(__name__, template_folder='.')
app.config['SECRET_KEY'] = 'sigur-secret-key-2025'
app.config['UPLOAD_FOLDER'] = 'uploads'

# Habilitar CORS
CORS(app)

# Crear directorio de uploads si no existe
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

def init_database():
    """Inicializar base de datos SQLite"""
    conn = sqlite3.connect('sigur.db')
    cursor = conn.cursor()

    # Tabla de usuarios
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS usuarios (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username VARCHAR(50) UNIQUE NOT NULL,
            password_hash VARCHAR(200) NOT NULL,
            nombre_completo VARCHAR(200) NOT NULL,
            rol VARCHAR(50) NOT NULL,
            unidad_renal VARCHAR(100) NOT NULL,
            activo BOOLEAN DEFAULT TRUE
        )
    """)

    # Crear usuario administrador por defecto
    cursor.execute('SELECT id FROM usuarios WHERE username = ?', ('admin',))
    if not cursor.fetchone():
        admin_hash = generate_password_hash('admin123')
        cursor.execute("""
            INSERT INTO usuarios (username, password_hash, nombre_completo, rol, unidad_renal)
            VALUES (?, ?, ?, ?, ?)
        """, ('admin', admin_hash, 'Administrador SIGUR', 'admin', 'Central'))

        medico_hash = generate_password_hash('medico123')
        cursor.execute("""
            INSERT INTO usuarios (username, password_hash, nombre_completo, rol, unidad_renal)
            VALUES (?, ?, ?, ?, ?)
        """, ('medico', medico_hash, 'Dr. Nephrologo', 'medico', 'Unidad Central'))

    conn.commit()
    conn.close()
    logger.info("Base de datos inicializada correctamente")

def login_required(f):
    """Decorador para requerir login"""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'user_id' not in session:
            return redirect(url_for('login'))
        return f(*args, **kwargs)
    return decorated_function

@app.route('/')
def index():
    """Página principal"""
    if 'user_id' in session:
        return render_template('index.html')
    return redirect(url_for('login'))

@app.route('/login', methods=['GET', 'POST'])
def login():
    """Login de usuarios"""
    if request.method == 'POST':
        data = request.get_json() if request.is_json else request.form
        username = data.get('username')
        password = data.get('password')

        conn = sqlite3.connect('sigur.db')
        conn.row_factory = sqlite3.Row
        user = conn.execute(
            'SELECT * FROM usuarios WHERE username = ? AND activo = TRUE',
            (username,)
        ).fetchone()
        conn.close()

        if user and check_password_hash(user['password_hash'], password):
            session['user_id'] = user['id']
            session['username'] = user['username']
            session['user_name'] = user['nombre_completo']
            session['user_role'] = user['rol']
            session['user_unit'] = user['unidad_renal']

            logger.info(f"Usuario {username} logueado exitosamente")

            if request.is_json:
                return jsonify({'success': True, 'redirect': '/'})
            return redirect(url_for('index'))
        else:
            if request.is_json:
                return jsonify({'error': 'Credenciales inválidas'}), 401
            return render_login_page('Credenciales inválidas')

    return render_login_page()

def render_login_page(error=None):
    """Renderizar página de login"""
    return f"""
    <!DOCTYPE html>
    <html>
    <head>
        <title>SIGUR - Login</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
    </head>
    <body class="bg-light">
        <div class="container">
            <div class="row justify-content-center mt-5">
                <div class="col-md-6">
                    <div class="card">
                        <div class="card-header bg-primary text-white">
                            <h3 class="text-center mb-0">SIGUR - Login</h3>
                        </div>
                        <div class="card-body">
                            {f'<div class="alert alert-danger">{error}</div>' if error else ''}
                            <form method="post">
                                <div class="mb-3">
                                    <label class="form-label">Usuario</label>
                                    <input type="text" name="username" class="form-control" required>
                                </div>
                                <div class="mb-3">
                                    <label class="form-label">Contraseña</label>
                                    <input type="password" name="password" class="form-control" required>
                                </div>
                                <button type="submit" class="btn btn-primary w-100">Ingresar</button>
                            </form>
                            <div class="mt-3 text-center">
                                <small class="text-muted">
                                    Usuario: admin / Contraseña: admin123<br>
                                    Usuario: medico / Contraseña: medico123
                                </small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </body>
    </html>
    """

@app.route('/logout')
def logout():
    """Logout de usuarios"""
    username = session.get('username', 'Unknown')
    session.clear()
    logger.info(f"Usuario {username} cerró sesión")
    return redirect(url_for('login'))

# API ENDPOINTS

@app.route('/api/dashboard/kpis')
@login_required
def get_dashboard_kpis():
    """KPIs del dashboard"""
    return jsonify({
        'total_pacientes': 220,
        'ktv_cumplimiento': 92,
        'anemia_control': 87,
        'glosas_rips': 1.8
    })

@app.route('/api/pacientes')
@login_required
def get_pacientes():
    """Lista de pacientes"""
    return jsonify([
        {
            'id': 1,
            'nombre_completo': 'María Fernández Gómez',
            'documento': '12345678',
            'modalidad_terapia': 'DP',
            'turno': 'N/A',
            'ultima_consulta': '2025-09-08',
            'estado': 'Estable'
        },
        {
            'id': 2,
            'nombre_completo': 'Juan Pérez García',
            'documento': '87654321',
            'modalidad_terapia': 'HD',
            'turno': 'LMV',
            'ultima_consulta': '2025-09-07',
            'estado': 'Seguimiento'
        }
    ])

@app.route('/api/historia-clinica', methods=['POST'])
@login_required
def create_historia_clinica():
    """Crear historia clínica"""
    data = request.get_json()
    historia_id = 12345
    logger.info(f"Historia clínica creada (ID: {historia_id})")
    return jsonify({'id': historia_id, 'mensaje': 'Historia clínica guardada exitosamente'}), 201

@app.route('/api/ronda-medica')
@login_required
def get_ronda_medica():
    """Datos para ronda médica"""
    return jsonify([
        {
            'id': 1,
            'nombre': 'María Fernández',
            'modalidad': 'DP',
            'turno': 'N/A',
            'hb': 9.6,
            'tsat': 24,
            'ferritina': 220,
            'esa_total': 24000,
            'acceso_estado': 'Óptimo'
        }
    ])

@app.route('/api/enfermeria/pacientes')
@login_required
def get_enfermeria_patients():
    """Pacientes para enfermería"""
    return jsonify([
        {
            'id': 1,
            'nombre': 'María Fernández',
            'modalidad': 'DP',
            'peso_seco': 62.0,
            'ultimo_peso': 64.5,
            'ganancia': 2.5,
            'estado': 'stable',
            'alertas': 'Sin alertas'
        }
    ])

@app.route('/api/enfermeria/sesion', methods=['POST'])
@login_required
def create_sesion_dialisis():
    """Documentar sesión"""
    data = request.get_json()
    return jsonify({'id': 12345, 'mensaje': 'Sesión documentada exitosamente'}), 201

@app.route('/api/enfermeria/acceso-vascular', methods=['POST'])
@login_required
def create_evaluacion_acceso():
    """Evaluación acceso vascular"""
    data = request.get_json()
    return jsonify({
        'id': 12345,
        'score_riesgo': 0.3,
        'mensaje': 'Evaluación guardada exitosamente'
    }), 201

@app.route('/api/anemia/dashboard')
@login_required
def get_anemia_dashboard():
    """Dashboard de anemia"""
    return jsonify({
        'HD': {
            'LMV': [{'id': 1, 'nombre_completo': 'Juan Pérez', 'hemoglobina': 10.2}]
        },
        'DP': [{'id': 2, 'nombre_completo': 'María Fernández', 'hemoglobina': 9.6}]
    })

@app.route('/api/reportes/turno', methods=['POST'])
@login_required
def generate_turno_report():
    """Generar reporte por turno"""
    return jsonify({
        'mensaje': 'Reporte generado exitosamente',
        'filename': 'reporte_turno.xlsx'
    })

if __name__ == '__main__':
    init_database()
    logger.info("SIGUR iniciado exitosamente")
    app.run(host='0.0.0.0', port=5000, debug=True)
