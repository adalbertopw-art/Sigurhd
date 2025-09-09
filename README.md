# SIGUR - Sistema Integral de Gestión de Unidades Renales

## Descripción

SIGUR es un sistema web integral desarrollado específicamente para la gestión completa de unidades renales en Colombia. Integra inteligencia artificial, automatización de procesos clínicos y cumplimiento con normativas nacionales (CAC, RIPS) para ofrecer una plataforma de atención nefrológica de vanguardia.

## Características Principales

### 🏥 Módulos Clínicos Integrados
- **Historia Clínica Médica** con IA para transcripción automática
- **Anemia IA** con predicciones de hemoglobina y optimización de ESA/hierro
- **Enfermería Especializada** para HD y DP con evaluación de acceso vascular
- **Ronda Médica Digital** con consolidado de 6 meses por turnos
- **Módulo de Psicología** con escalas validadas (GAD-7, PHQ-9)
- **Trabajo Social** con scoring de adherencia y conveniencia de turnos
- **Trasplante (CAC)** con gestión completa del proceso

### 🤖 Inteligencia Artificial
- Predicción de hemoglobina a 4 y 12 semanas
- Recomendaciones automáticas de dosificación ESA/hierro según KDIGO 2025
- Transcripción de voz a texto médico estructurado (SOAP)
- Scoring de riesgo de acceso vascular
- Análisis predictivo de adherencia terapéutica

### 📊 Reportes y Analytics
- Dashboard ejecutivo con KPIs en tiempo real
- Indicadores CAC automatizados
- Reportes por turno exportables (Excel/PDF)
- Reportes individuales consolidados de 6 meses
- Dashboard nacional para gerencia médica
- Análisis de costos de medicamentos ESA/hierro

### 🔒 Seguridad y Cumplimiento
- Autenticación segura con roles granulares
- Cumplimiento HIPAA y normativas colombianas
- Encriptación de datos sensibles
- Auditoría completa de acciones
- Backup automático con versionado

## Arquitectura Técnica

### Frontend
- **HTML5, CSS3, JavaScript** moderno
- **Bootstrap 5** para diseño responsive
- **Chart.js** para visualizaciones
- **Web Speech API** para transcripción de voz

### Backend
- **Flask/Python** como servidor principal
- **SQLite/PostgreSQL** para base de datos
- **scikit-learn** para modelos de machine learning
- **pandas/numpy** para análisis de datos
- **API REST** para integración

### Integración
- **HL7 FHIR** para laboratorios externos
- **RIPS** automático para facturación
- **APIs EPS** para autorizaciones
- **Estándares CAC** para trasplantes

## Instalación

### Prerrequisitos
- Python 3.8+
- Node.js 16+ (opcional, para desarrollo frontend)
- Git

### Instalación Rápida

1. **Clonar el repositorio**
```bash
git clone https://github.com/your-org/sigur.git
cd sigur/sigur_webapp
```

2. **Crear entorno virtual**
```bash
python -m venv venv
source venv/bin/activate  # En Windows: venv\Scripts\activate
```

3. **Instalar dependencias**
```bash
pip install -r requirements.txt
```

4. **Configurar base de datos**
```bash
python app.py  # Inicializa la base de datos automáticamente
```

5. **Ejecutar la aplicación**
```bash
python app.py
```

6. **Acceder a la aplicación**
```
URL: http://localhost:5000
Usuario: admin
Contraseña: admin123
```

### Usuarios Predeterminados

| Usuario | Contraseña | Rol | Descripción |
|---------|------------|-----|-------------|
| admin | admin123 | Administrador | Acceso completo al sistema |
| medico | medico123 | Médico | Historia clínica, ronda médica, prescripciones |
| enfermera | enfermera123 | Enfermería | Sesiones HD/DP, acceso vascular |

## Estructura del Proyecto

```
sigur_webapp/
├── app.py                 # Aplicación principal Flask
├── requirements.txt       # Dependencias Python
├── config/
│   ├── __init__.py
│   └── config.py         # Configuraciones del sistema
├── static/
│   ├── css/
│   │   └── sigur.css     # Estilos principales
│   ├── js/
│   │   └── sigur.js      # JavaScript principal
│   └── img/              # Imágenes y recursos
├── templates/
│   └── index.html        # Plantilla principal
├── api/                  # Endpoints de API
├── models/               # Modelos de datos
├── utils/                # Utilidades y helpers
└── uploads/              # Archivos subidos
```

## Uso del Sistema

### Dashboard Principal
El dashboard muestra KPIs clave:
- Total de pacientes por modalidad (HD/DP)
- Cumplimiento Kt/V (meta ≥85%)
- Control de anemia (Hb 10.0-11.5 g/dL)
- Glosas RIPS (meta <2%)

### Historia Clínica Médica
1. **Crear nueva historia:** Botón "Nueva Historia"
2. **Transcripción IA:** Botón "Transcripción IA" para dictado automático
3. **Campos dinámicos:** Se adaptan según género, edad y modalidad
4. **Validación en tiempo real:** Verifica completitud de campos
5. **Auto-guardado:** Cada 30 segundos como respaldo
6. **Export:** PDF y RIPS automático

### Ronda Médica
1. **Filtrar turnos:** L-M-V, M-J-S, o modalidades HD/DP
2. **Vista consolidada:** Laboratorios de 6 meses por paciente
3. **Evaluación integral:**
   - Anemia (Hb, TSAT, ferritina)
   - Mineral óseo (Ca, P, PTH)
   - Riesgo cardiovascular
   - Control diabético (HbA1c, glucosa)
4. **Medicación actual:** ESA, hierro, fármacos espaciados

### Módulo de Enfermería
1. **Dashboard por turnos:** Organización visual por modalidad
2. **Documentar sesión:**
   - Signos vitales pre/post
   - Parámetros HD (UF, QB, Kt/V)
   - Parámetros DP (volumen, UF neta)
3. **Evaluación acceso vascular:**
   - 7 tests validados (thrill, soplo, recirculación, etc.)
   - Score de riesgo IA automático
   - Alertas para interconsulta vascular

### Anemia con IA
1. **Predicciones:** Automáticas basadas en laboratorios
2. **Recomendaciones:** ESA y hierro según KDIGO 2025
3. **Dashboard nacional:** Para gerente médico
4. **Análisis de costos:** Por unidad y a nivel nacional
5. **Alertas proactivas:** Pacientes fuera de rango

## API Endpoints

### Autenticación
```
POST /login          # Iniciar sesión
GET  /logout         # Cerrar sesión
```

### Pacientes
```
GET  /api/pacientes                    # Lista de pacientes
POST /api/pacientes                    # Crear paciente
GET  /api/pacientes/<id>               # Obtener paciente específico
```

### Historia Clínica
```
POST /api/historia-clinica             # Crear historia clínica
GET  /api/historia-clinica/<patient_id> # Obtener historias del paciente
```

### Laboratorios
```
GET  /api/laboratorios/<patient_id>    # Laboratorios del paciente
POST /api/laboratorios                 # Crear registro de laboratorio
```

### Anemia IA
```
GET  /api/anemia/prediccion/<patient_id> # Predicción de anemia
GET  /api/anemia/dashboard               # Dashboard de anemia
GET  /api/anemia/costos                 # Análisis de costos
```

### Enfermería
```
GET  /api/enfermeria/pacientes         # Pacientes para enfermería
POST /api/enfermeria/sesion            # Documentar sesión
POST /api/enfermeria/acceso-vascular   # Evaluación de acceso
```

### Reportes
```
POST /api/reportes/turno               # Generar reporte por turno
GET  /api/reportes/paciente/<id>       # Reporte individual
GET  /api/download/<filename>          # Descargar archivo
```

## Configuración Avanzada

### Variables de Entorno
```bash
export SECRET_KEY="your-secret-key"
export DATABASE_URL="postgresql://user:pass@localhost/sigur"
export LOG_LEVEL="INFO"
export FLASK_ENV="production"
```

### Base de Datos en Producción
Para PostgreSQL:
```python
# En config.py
SQLALCHEMY_DATABASE_URI = 'postgresql://user:password@localhost/sigur_prod'
```

### Configuración de IA
```python
# En config.py
ENABLE_AI_PREDICTIONS = True
MODEL_PATH = '/path/to/models'
AI_CONFIDENCE_THRESHOLD = 0.8
```

## Despliegue en Producción

### Usando Docker
```dockerfile
FROM python:3.9-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .
EXPOSE 5000

CMD ["gunicorn", "--bind", "0.0.0.0:5000", "app:app"]
```

### Usando Nginx + Gunicorn
```nginx
server {
    listen 80;
    server_name sigur.hospital.com;

    location / {
        proxy_pass http://127.0.0.1:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## Contribución

### Guías de Desarrollo
1. Fork del repositorio
2. Crear rama feature: `git checkout -b feature/nueva-funcionalidad`
3. Commit cambios: `git commit -am 'Agregar nueva funcionalidad'`
4. Push a la rama: `git push origin feature/nueva-funcionalidad`
5. Crear Pull Request

### Estándares de Código
- PEP 8 para Python
- ESLint para JavaScript
- Documentación en español
- Tests unitarios obligatorios

## Testing

```bash
# Ejecutar tests
pytest

# Con coverage
pytest --cov=app

# Tests específicos
pytest tests/test_anemia_ai.py
```

## Roadmap

### Versión 2.0 (Q1 2026)
- [ ] Módulo de Investigación Clínica
- [ ] Integración con dispositivos IoT
- [ ] App móvil para pacientes
- [ ] API GraphQL

### Versión 2.1 (Q2 2026)
- [ ] Telemedicina integrada
- [ ] IA para diagnóstico por imágenes
- [ ] Blockchain para trazabilidad
- [ ] Multi-idioma (inglés, portugués)

## Soporte

### Documentación
- [Manual de Usuario](docs/manual-usuario.md)
- [Guía Técnica](docs/guia-tecnica.md)
- [API Reference](docs/api-reference.md)

### Contacto
- **Email:** soporte@sigur.co
- **WhatsApp:** +57 300 123 4567
- **Portal:** https://soporte.sigur.co

## Licencia

Copyright (c) 2025 SIGUR Development Team

Este software está protegido por derechos de autor. El uso, reproducción y distribución está restringido según los términos de la licencia comercial.

## Créditos

### Equipo de Desarrollo
- **Lead Developer:** Nephrology AI Specialist
- **Medical Advisor:** Dr. Especialista en Nefrología
- **UI/UX Designer:** Healthcare Design Expert
- **DevOps Engineer:** Cloud Infrastructure Specialist

### Agradecimientos
- Sociedad Colombiana de Nefrología
- Cuenta Alto Costo (CAC)
- Pacientes y profesionales que contribuyeron con feedback

---

**SIGUR - Transformando la Nefrología con Inteligencia Artificial**

Para más información, visite: https://www.sigur.co
