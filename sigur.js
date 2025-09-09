// SIGUR - Sistema Integral de Gestión de Unidades Renales
// JavaScript Principal

// Variables globales
let currentUser = {
    id: 1,
    name: "Dr. Nephrologo",
    role: "medico",
    unit: "Unidad Central"
};

let currentPatient = null;
let speechRecognition = null;
let isRecording = false;

// Inicialización cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadDashboard();
    initializeSpeechRecognition();
});

// Inicializar aplicación
function initializeApp() {
    console.log('Inicializando SIGUR...');

    // Configurar eventos de navegación
    setupNavigation();

    // Configurar formularios
    setupForms();

    // Cargar datos iniciales
    loadInitialData();

    // Configurar auto-guardado
    setupAutoSave();
}

// Configurar navegación
function setupNavigation() {
    const navButtons = document.querySelectorAll('[data-bs-toggle="pill"]');
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-bs-target').substring(1);
            loadModuleData(targetId);
        });
    });
}

// Configurar formularios
function setupForms() {
    // Historia Clínica
    const historiaForm = document.getElementById('form-historia-clinica');
    if (historiaForm) {
        historiaForm.addEventListener('submit', handleHistoriaClinicaSubmit);
    }

    // Campos dinámicos
    const generoField = document.getElementById('genero');
    const edadField = document.getElementById('edad');

    if (generoField) {
        generoField.addEventListener('change', updateComorbilidades);
    }

    if (edadField) {
        edadField.addEventListener('change', updateComorbilidades);
    }

    // Modalidad de terapia
    const modalidadField = document.getElementById('modalidad-terapia');
    if (modalidadField) {
        modalidadField.addEventListener('change', mostrarCamposModalidad);
    }
}

// Cargar datos iniciales
function loadInitialData() {
    // Simular carga de pacientes
    loadPatientsList();

    // Cargar KPIs del dashboard
    loadDashboardKPIs();

    // Cargar medicamentos internos
    loadMedicamentosInternos();
}

// Dashboard Functions
function loadDashboard() {
    loadDashboardKPIs();
    createModalityChart();
    createQualityTrendChart();
}

function loadDashboardKPIs() {
    // Simular datos KPI
    const kpis = {
        totalPacientes: 220,
        ktvCumplimiento: 92,
        anemiaControl: 87,
        glosasRips: 1.8
    };

    document.getElementById('total-pacientes').textContent = kpis.totalPacientes;
    document.getElementById('ktv-cumplimiento').textContent = kpis.ktvCumplimiento + '%';
    document.getElementById('anemia-control').textContent = kpis.anemiaControl + '%';
    document.getElementById('glosas-rips').textContent = kpis.glosasRips + '%';
}

function createModalityChart() {
    const ctx = document.getElementById('modalityChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Hemodiálisis', 'Diálisis Peritoneal'],
            datasets: [{
                data: [140, 80],
                backgroundColor: ['#1e40af', '#059669'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

function createQualityTrendChart() {
    const ctx = document.getElementById('qualityTrendChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
            datasets: [{
                label: 'Kt/V Adecuado',
                data: [88, 89, 91, 90, 92, 92],
                borderColor: '#1e40af',
                tension: 0.4
            }, {
                label: 'Hb en Rango',
                data: [82, 84, 85, 87, 86, 87],
                borderColor: '#059669',
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: false,
                    min: 80,
                    max: 100
                }
            }
        }
    });
}

function refreshDashboard() {
    showLoading();
    setTimeout(() => {
        loadDashboard();
        hideLoading();
        showNotification('Dashboard actualizado correctamente', 'success');
    }, 1500);
}

// Historia Clínica Functions
function nuevaHistoriaClinica() {
    document.getElementById('historia-clinica-form').style.display = 'block';
    document.getElementById('paciente-seleccionado').textContent = 'Nuevo Paciente';
    limpiarFormulario();
}

function mostrarCamposModalidad() {
    const modalidad = document.getElementById('modalidad-terapia').value;
    const camposHD = document.getElementById('campos-hd');
    const camposDP = document.getElementById('campos-dp');
    const examenHD = document.getElementById('examen-hd');
    const examenDP = document.getElementById('examen-dp');

    if (modalidad === 'HD') {
        camposHD.style.display = 'block';
        camposDP.style.display = 'none';
        examenHD.style.display = 'block';
        examenDP.style.display = 'none';
    } else if (modalidad === 'DP') {
        camposHD.style.display = 'none';
        camposDP.style.display = 'block';
        examenHD.style.display = 'none';
        examenDP.style.display = 'block';
    } else {
        camposHD.style.display = 'none';
        camposDP.style.display = 'none';
        examenHD.style.display = 'none';
        examenDP.style.display = 'none';
    }
}

function updateComorbilidades() {
    const genero = document.getElementById('genero').value;
    const edad = parseInt(document.getElementById('edad').value) || 0;

    const comorbFemeninas = document.getElementById('comorbilidades-femeninas');
    const comorbMasculinas = document.getElementById('comorbilidades-masculinas');
    const sugerenciasEstudios = document.getElementById('sugerencias-estudios');

    // Mostrar campos específicos por género
    if (genero === 'F') {
        comorbFemeninas.style.display = 'block';
        comorbMasculinas.style.display = 'none';
    } else if (genero === 'M') {
        comorbFemeninas.style.display = 'none';
        comorbMasculinas.style.display = 'block';
    } else {
        comorbFemeninas.style.display = 'none';
        comorbMasculinas.style.display = 'none';
    }

    // Generar sugerencias de estudios por IA
    let sugerencias = [];

    if (genero === 'F' && edad > 50) {
        sugerencias.push('Densitometría ósea', 'Ca 125 (marcador tumoral)');
    }

    if (genero === 'M' && edad > 50) {
        sugerencias.push('PSA', 'Ecografía prostática');
    }

    if (edad > 40) {
        sugerencias.push('Perfil lipídico', 'HbA1c', 'TSH');
    }

    if (edad > 65) {
        sugerencias.push('Evaluación geriátrica', 'Vitamina B12', 'Ácido fólico');
    }

    if (sugerencias.length > 0) {
        sugerenciasEstudios.innerHTML = '<strong>Sugerencias IA:</strong><br>' + sugerencias.join(', ');
        sugerenciasEstudios.parentElement.className = 'alert alert-info';
    } else {
        sugerenciasEstudios.innerHTML = 'Seleccione género y edad para ver sugerencias automáticas';
        sugerenciasEstudios.parentElement.className = 'alert alert-info';
    }
}

function handleHistoriaClinicaSubmit(event) {
    event.preventDefault();

    if (!validateHistoriaClinica()) {
        showNotification('Por favor complete todos los campos obligatorios', 'warning');
        return;
    }

    const formData = collectHistoriaClinicaData();

    showLoading();

    // Simular guardado
    setTimeout(() => {
        saveHistoriaClinica(formData);
        hideLoading();
        showNotification('Historia clínica guardada correctamente', 'success');
        updateGlobalAnemiaModule(formData);
    }, 2000);
}

function validateHistoriaClinica() {
    const requiredFields = [
        'nombre-completo',
        'documento',
        'modalidad-terapia',
        'motivo-consulta',
        'diagnostico-principal',
        'plan-terapeutico'
    ];

    return requiredFields.every(fieldId => {
        const field = document.getElementById(fieldId);
        return field && field.value.trim() !== '';
    });
}

function collectHistoriaClinicaData() {
    const formData = {};

    // Recopilar todos los campos del formulario
    const form = document.getElementById('form-historia-clinica');
    const inputs = form.querySelectorAll('input, textarea, select');

    inputs.forEach(input => {
        if (input.type === 'checkbox') {
            formData[input.id] = input.checked;
        } else {
            formData[input.id] = input.value;
        }
    });

    formData.timestamp = new Date().toISOString();
    formData.medico = currentUser.name;
    formData.unidad = currentUser.unit;

    return formData;
}

function saveHistoriaClinica(data) {
    // En implementación real, esto sería una llamada API
    console.log('Guardando historia clínica:', data);

    // Actualizar lista de pacientes
    addPatientToList(data);

    // Limpiar formulario
    limpiarFormulario();
}

function updateGlobalAnemiaModule(data) {
    // Si se prescribió medicación interna para anemia, actualizar el módulo global
    const medicamentosInternos = data.medicamentosInternos || [];
    const hasAnemiatreatment = medicamentosInternos.some(med => 
        med.includes('eritropoyetina') || med.includes('hierro')
    );

    if (hasAnemiatreatment) {
        console.log('Actualizando módulo global de anemia...');
        // Aquí se actualizaría el dashboard global de anemia
    }
}

function limpiarFormulario() {
    const form = document.getElementById('form-historia-clinica');
    if (form) {
        form.reset();
        document.getElementById('historia-clinica-form').style.display = 'none';

        // Ocultar campos condicionales
        document.getElementById('campos-hd').style.display = 'none';
        document.getElementById('campos-dp').style.display = 'none';
        document.getElementById('comorbilidades-femeninas').style.display = 'none';
        document.getElementById('comorbilidades-masculinas').style.display = 'none';
    }
}

// Transcripción de Voz con IA
function initializeSpeechRecognition() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        speechRecognition = new SpeechRecognition();

        speechRecognition.continuous = true;
        speechRecognition.interimResults = true;
        speechRecognition.lang = 'es-ES';

        speechRecognition.onresult = function(event) {
            let transcript = '';
            for (let i = event.resultIndex; i < event.results.length; i++) {
                if (event.results[i].isFinal) {
                    transcript += event.results[i][0].transcript;
                }
            }

            if (transcript) {
                processVoiceTranscription(transcript);
            }
        };

        speechRecognition.onerror = function(event) {
            console.error('Error en transcripción de voz:', event.error);
            showNotification('Error en transcripción de voz', 'error');
            isRecording = false;
            updateTranscriptionButton();
        };
    }
}

function transcripcionVoz() {
    if (!speechRecognition) {
        showNotification('Transcripción de voz no disponible en este navegador', 'warning');
        return;
    }

    if (isRecording) {
        speechRecognition.stop();
        isRecording = false;
        showNotification('Transcripción detenida', 'info');
    } else {
        speechRecognition.start();
        isRecording = true;
        showNotification('Transcripción iniciada. Hable ahora...', 'success');
    }

    updateTranscriptionButton();
}

function updateTranscriptionButton() {
    const button = document.querySelector('button[onclick="transcripcionVoz()"]');
    if (button) {
        if (isRecording) {
            button.innerHTML = '<i class="fas fa-stop me-1"></i>Detener IA';
            button.className = 'btn btn-danger btn-sm';
        } else {
            button.innerHTML = '<i class="fas fa-microphone me-1"></i>Transcripción IA';
            button.className = 'btn btn-success btn-sm';
        }
    }
}

function processVoiceTranscription(transcript) {
    // Procesar con IA para generar SOAP estructurado
    const processedText = analyzeTranscriptionWithAI(transcript);

    // Llenar campos automáticamente
    fillFieldsFromTranscription(processedText);

    showNotification('Transcripción procesada con IA', 'success');
}

function analyzeTranscriptionWithAI(transcript) {
    // Simulación de procesamiento IA
    const processed = {
        motivoConsulta: '',
        examenFisico: '',
        diagnosticos: '',
        plan: ''
    };

    // Análisis básico por palabras clave
    if (transcript.toLowerCase().includes('dolor') || transcript.toLowerCase().includes('molestia')) {
        processed.motivoConsulta = transcript;
    }

    if (transcript.toLowerCase().includes('presión') || transcript.toLowerCase().includes('corazón')) {
        processed.examenFisico = transcript;
    }

    return processed;
}

function fillFieldsFromTranscription(processedText) {
    if (processedText.motivoConsulta) {
        const motivoField = document.getElementById('motivo-consulta');
        if (motivoField) {
            motivoField.value = processedText.motivoConsulta;
        }
    }

    if (processedText.examenFisico) {
        const examenField = document.getElementById('examen-cardiovascular');
        if (examenField) {
            examenField.value = processedText.examenFisico;
        }
    }
}

// Ronda Médica Functions
function filtrarPacientesRonda() {
    const turno = document.getElementById('filtro-turno-ronda').value;
    const modalidad = document.getElementById('filtro-modalidad-ronda').value;
    const horario = document.getElementById('filtro-horario-ronda').value;

    showLoading();

    setTimeout(() => {
        loadRondaMedicaData(turno, modalidad, horario);
        hideLoading();
    }, 1000);
}

function loadRondaMedicaData(turno = '', modalidad = '', horario = '') {
    // Simular datos de pacientes para ronda médica
    const pacientes = generateRondaMedicaPatients(turno, modalidad, horario);

    const tbody = document.getElementById('lista-ronda-medica');
    if (!tbody) return;

    tbody.innerHTML = '';

    pacientes.forEach(paciente => {
        const row = createRondaMedicaRow(paciente);
        tbody.appendChild(row);
    });
}

function generateRondaMedicaPatients(turno, modalidad, horario) {
    // Datos simulados de pacientes
    const basePatients = [
        { nombre: 'María Fernández', modalidad: 'DP', turno: 'N/A' },
        { nombre: 'Juan Pérez', modalidad: 'HD', turno: 'LMV' },
        { nombre: 'Ana García', modalidad: 'HD', turno: 'MJS' },
        { nombre: 'Carlos López', modalidad: 'HD', turno: 'LMV' },
        { nombre: 'Laura Martínez', modalidad: 'DP', turno: 'N/A' }
    ];

    return basePatients.filter(patient => {
        let matches = true;

        if (modalidad && patient.modalidad !== modalidad) matches = false;
        if (turno && patient.turno !== turno && patient.turno !== 'N/A') matches = false;

        return matches;
    }).map(patient => ({
        ...patient,
        labUltimos: '05/09/25',
        hb: 9.6 + Math.random() * 2,
        tsat: 15 + Math.random() * 15,
        ferritina: 180 + Math.random() * 80,
        ca: 8.5 + Math.random() * 1,
        p: 4.5 + Math.random() * 2,
        pth: 200 + Math.random() * 150,
        esaTotal: 20000 + Math.random() * 15000,
        hierroTotal: 300 + Math.random() * 200,
        accesoEstado: Math.random() > 0.3 ? 'Óptimo' : 'Atención'
    }));
}

function createRondaMedicaRow(paciente) {
    const row = document.createElement('tr');
    row.className = 'ronda-medica-row';

    row.innerHTML = `
        <td><strong>${paciente.nombre}</strong></td>
        <td><span class="badge bg-primary">${paciente.turno}</span></td>
        <td><span class="badge ${paciente.modalidad === 'HD' ? 'bg-info' : 'bg-success'}">${paciente.modalidad}</span></td>
        <td><small>${paciente.labUltimos}</small></td>
        <td>
            <span class="lab-value ${paciente.hb >= 10 && paciente.hb <= 11.5 ? 'normal' : 'abnormal'}">
                Hb: ${paciente.hb.toFixed(1)}
            </span>
        </td>
        <td>
            Ca: ${paciente.ca.toFixed(1)}<br>
            P: ${paciente.p.toFixed(1)}<br>
            PTH: ${Math.round(paciente.pth)}
        </td>
        <td>
            <span class="lab-value ${paciente.tsat >= 20 ? 'normal' : 'abnormal'}">
                TSAT: ${Math.round(paciente.tsat)}%
            </span>
        </td>
        <td><small>Evaluar</small></td>
        <td>
            ESA: ${Math.round(paciente.esaTotal)} UI<br>
            Fe: ${Math.round(paciente.hierroTotal)} mg
        </td>
        <td>
            <span class="patient-status-badge ${paciente.accesoEstado === 'Óptimo' ? 'stable' : 'attention'}">
                ${paciente.accesoEstado}
            </span>
        </td>
        <td>
            <button class="btn btn-sm btn-outline-primary" onclick="verDetallePaciente('${paciente.nombre}')">
                <i class="fas fa-eye"></i>
            </button>
        </td>
    `;

    return row;
}

function verDetallePaciente(nombre) {
    // Mostrar modal con detalles del paciente
    const modal = new bootstrap.Modal(document.getElementById('modalDetallePacienteRonda'));

    // Cargar datos del paciente
    loadPacienteDetalles(nombre);

    modal.show();
}

function loadPacienteDetalles(nombre) {
    // Simular datos de laboratorios de 6 meses
    const labData = generateLabData6Months();
    const sesionesData = generateSesionesHD();
    const medicamentosData = generateMedicamentosActuales();

    // Llenar tabla de laboratorios
    const labTbody = document.getElementById('detalle-laboratorios-6meses');
    if (labTbody) {
        labTbody.innerHTML = labData.map(lab => `
            <tr>
                <td>${lab.mes}</td>
                <td class="lab-value ${lab.hb >= 10 && lab.hb <= 11.5 ? 'normal' : 'abnormal'}">${lab.hb}</td>
                <td class="lab-value ${lab.tsat >= 20 ? 'normal' : 'abnormal'}">${lab.tsat}</td>
                <td>${lab.ferritina}</td>
                <td>${lab.ca}</td>
                <td>${lab.p}</td>
                <td>${lab.pth}</td>
            </tr>
        `).join('');
    }

    // Llenar tabla de sesiones HD
    const sesionesTbody = document.getElementById('detalle-sesiones-hd');
    if (sesionesTbody) {
        sesionesTbody.innerHTML = sesionesData.map(sesion => `
            <tr>
                <td>${sesion.fecha}</td>
                <td>${sesion.pesoPre}</td>
                <td>${sesion.pesoPost}</td>
                <td>${sesion.uf}</td>
                <td>${sesion.ktv}</td>
            </tr>
        `).join('');
    }

    // Mostrar medicamentos actuales
    const medicamentosDiv = document.getElementById('detalle-medicamentos-actual');
    if (medicamentosDiv) {
        medicamentosDiv.innerHTML = medicamentosData.map(med => `
            <div class="medication-item ${med.tipo === 'interno' ? 'medication-internal' : 'medication-external'}">
                <strong>${med.nombre}</strong> - ${med.dosis}<br>
                <small class="text-muted">${med.tipo === 'interno' ? 'Medicamento Interno' : 'Medicamento Externo'}</small>
            </div>
        `).join('');
    }
}

function generateLabData6Months() {
    const meses = ['Abr 25', 'May 25', 'Jun 25', 'Jul 25', 'Ago 25', 'Sep 25'];
    return meses.map(mes => ({
        mes,
        hb: (9 + Math.random() * 3).toFixed(1),
        tsat: Math.round(15 + Math.random() * 15),
        ferritina: Math.round(180 + Math.random() * 80),
        ca: (8.5 + Math.random() * 1).toFixed(1),
        p: (4.5 + Math.random() * 2).toFixed(1),
        pth: Math.round(200 + Math.random() * 150)
    }));
}

function generateSesionesHD() {
    return [
        { fecha: '05/09/25', pesoPre: '70.0', pesoPost: '67.5', uf: '2500', ktv: '1.35' },
        { fecha: '07/09/25', pesoPre: '69.8', pesoPost: '67.4', uf: '2400', ktv: '1.40' },
        { fecha: '09/09/25', pesoPre: '69.5', pesoPost: '67.2', uf: '2300', ktv: '1.30' }
    ];
}

function generateMedicamentosActuales() {
    return [
        { nombre: 'Eritropoyetina alfa', dosis: '8000 UI/semana', tipo: 'interno' },
        { nombre: 'Hierro sacarosa', dosis: '100 mg semanal', tipo: 'interno' },
        { nombre: 'Amlodipino', dosis: '10 mg diario', tipo: 'externo' },
        { nombre: 'Sevelamer', dosis: '800 mg TID', tipo: 'externo' }
    ];
}

// Enfermería Functions
function filtrarPacientesEnfermeria() {
    const modalidad = document.getElementById('filtro-modalidad-enfermeria').value;
    const turno = document.getElementById('filtro-turno-enfermeria').value;

    showLoading();

    setTimeout(() => {
        loadEnfermeriaPatients(modalidad, turno);
        hideLoading();
    }, 1000);
}

function loadEnfermeriaPatients(modalidad = '', turno = '') {
    // Simular pacientes para enfermería
    const pacientes = generateEnfermeriaPatients(modalidad, turno);

    const tbody = document.getElementById('lista-pacientes-enfermeria');
    if (!tbody) return;

    tbody.innerHTML = '';

    pacientes.forEach(paciente => {
        const row = createEnfermeriaRow(paciente);
        tbody.appendChild(row);
    });
}

function generateEnfermeriaPatients(modalidad, turno) {
    const basePatients = [
        { nombre: 'María Fernández', modalidad: 'DP', turno: 'N/A', pesoSeco: 62, ultimoPeso: 64.5, acceso: 'Catéter DP' },
        { nombre: 'Juan Pérez', modalidad: 'HD', turno: 'mañana', pesoSeco: 68, ultimoPeso: 70.2, acceso: 'FAV izq' },
        { nombre: 'Ana García', modalidad: 'HD', turno: 'tarde', pesoSeco: 55, ultimoPeso: 57.8, acceso: 'Injerto' },
        { nombre: 'Carlos López', modalidad: 'HD', turno: 'mañana', pesoSeco: 75, ultimoPeso: 78.1, acceso: 'FAV der' }
    ];

    return basePatients.filter(patient => {
        let matches = true;

        if (modalidad && patient.modalidad !== modalidad) matches = false;
        if (turno && patient.turno !== turno && patient.turno !== 'N/A') matches = false;

        return matches;
    }).map(patient => ({
        ...patient,
        ganancia: patient.ultimoPeso - patient.pesoSeco,
        estado: Math.random() > 0.7 ? 'attention' : 'stable',
        alertas: Math.random() > 0.8 ? 'Ganancia >3kg' : 'Sin alertas'
    }));
}

function createEnfermeriaRow(paciente) {
    const row = document.createElement('tr');

    const gananciaClass = paciente.ganancia > 3 ? 'text-danger fw-bold' : 
                         paciente.ganancia > 2 ? 'text-warning fw-bold' : 'text-success';

    row.innerHTML = `
        <td><strong>${paciente.nombre}</strong></td>
        <td><span class="badge ${paciente.modalidad === 'HD' ? 'bg-info' : 'bg-success'}">${paciente.modalidad}</span></td>
        <td>${paciente.turno}</td>
        <td>${paciente.pesoSeco} kg</td>
        <td>${paciente.ultimoPeso} kg</td>
        <td class="${gananciaClass}">+${paciente.ganancia.toFixed(1)} kg</td>
        <td>${paciente.acceso}</td>
        <td>
            <span class="patient-status-badge ${paciente.estado}">
                ${paciente.alertas}
            </span>
        </td>
        <td>
            <div class="btn-group">
                <button class="btn btn-sm btn-primary" onclick="documentarSesion('${paciente.nombre}')">
                    <i class="fas fa-notes-medical"></i>
                </button>
                <button class="btn btn-sm btn-info" onclick="evaluarAcceso('${paciente.nombre}')">
                    <i class="fas fa-search"></i>
                </button>
            </div>
        </td>
    `;

    return row;
}

function documentarSesion(nombrePaciente) {
    currentPatient = nombrePaciente;
    const modal = new bootstrap.Modal(document.getElementById('modalDocumentarSesion'));

    // Pre-cargar datos si es necesario
    prepareSessionForm(nombrePaciente);

    modal.show();
}

function prepareSessionForm(nombrePaciente) {
    // Limpiar formulario
    document.getElementById('form-documentar-sesion').reset();

    // Configurar campos según modalidad del paciente
    // En implementación real, obtendríamos los datos del paciente
    const modalidadPaciente = 'HD'; // Simular

    if (modalidadPaciente === 'HD') {
        document.getElementById('campos-hemodialisis').style.display = 'block';
        document.getElementById('campos-dialisis-peritoneal').style.display = 'none';
    } else {
        document.getElementById('campos-hemodialisis').style.display = 'none';
        document.getElementById('campos-dialisis-peritoneal').style.display = 'block';
    }
}

function guardarSesionDialisis() {
    const formData = new FormData(document.getElementById('form-documentar-sesion'));

    // Validar campos requeridos
    const pesoPreSesion = document.getElementById('peso-pre-sesion').value;
    const pesoPostSesion = document.getElementById('peso-post-sesion').value;

    if (!pesoPreSesion || !pesoPostSesion) {
        showNotification('Complete los campos obligatorios', 'warning');
        return;
    }

    showLoading();

    setTimeout(() => {
        // Simular guardado
        console.log('Guardando sesión para:', currentPatient);

        // Cerrar modal
        bootstrap.Modal.getInstance(document.getElementById('modalDocumentarSesion')).hide();

        hideLoading();
        showNotification('Sesión documentada correctamente', 'success');

        // Actualizar lista de pacientes
        filtrarPacientesEnfermeria();
    }, 1500);
}

function evaluarAcceso(nombrePaciente) {
    currentPatient = nombrePaciente;
    const modal = new bootstrap.Modal(document.getElementById('modalEvaluacionAcceso'));

    // Limpiar formulario
    document.getElementById('form-evaluacion-acceso').reset();

    // Configurar eventos para cálculo automático
    setupAccessEvaluationCalculations();

    modal.show();
}

function setupAccessEvaluationCalculations() {
    // Configurar cálculo automático de recirculación
    const muestraArterial = document.getElementById('muestra-arterial');
    const muestraVenosa = document.getElementById('muestra-venosa');
    const recirculacionCalculada = document.getElementById('recirculacion-calculada');

    function calcularRecirculacion() {
        const m1 = parseFloat(muestraArterial.value) || 0;
        const m2 = parseFloat(muestraVenosa.value) || 0;

        if (m1 > 0) {
            const recirculacion = ((m1 - m2) / m1) * 100;
            recirculacionCalculada.value = Math.max(0, recirculacion).toFixed(1);

            // Actualizar score de riesgo
            updateRiskScore();
        }
    }

    muestraArterial.addEventListener('input', calcularRecirculacion);
    muestraVenosa.addEventListener('input', calcularRecirculacion);

    // Configurar actualización del score para otros campos
    const riskFields = ['thrill', 'soplo', 'tiempo-llenado', 'presion-venosa'];
    riskFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
            field.addEventListener('change', updateRiskScore);
        }
    });
}

function updateRiskScore() {
    // Calcular score de riesgo basado en los test
    let score = 0;
    let factors = [];

    // Test de thrill
    const thrill = document.getElementById('thrill').value;
    if (thrill === 'debil') {
        score += 0.2;
        factors.push('Thrill débil');
    } else if (thrill === 'ausente') {
        score += 0.4;
        factors.push('Thrill ausente');
    }

    // Test de soplo
    const soplo = document.getElementById('soplo').value;
    if (soplo === 'disminuido') {
        score += 0.2;
        factors.push('Soplo disminuido');
    } else if (soplo === 'ausente') {
        score += 0.4;
        factors.push('Soplo ausente');
    }

    // Recirculación
    const recirculacion = parseFloat(document.getElementById('recirculacion-calculada').value) || 0;
    if (recirculacion > 15) {
        score += 0.3;
        factors.push('Recirculación >15%');
    }

    // Tiempo de llenado
    const tiempoLlenado = parseFloat(document.getElementById('tiempo-llenado').value) || 0;
    if (tiempoLlenado > 5) {
        score += 0.2;
        factors.push('Llenado lento');
    }

    // Actualizar display del score
    const scoreElement = document.getElementById('score-riesgo-acceso');
    const interpretacionElement = document.getElementById('interpretacion-score');

    if (scoreElement && interpretacionElement) {
        scoreElement.textContent = score.toFixed(2);

        let interpretacion = '';
        let alertClass = 'alert-success';

        if (score < 0.3) {
            interpretacion = 'Riesgo Bajo - Acceso funcional';
            alertClass = 'alert-success';
        } else if (score < 0.7) {
            interpretacion = 'Riesgo Medio - Seguimiento cercano';
            alertClass = 'alert-warning';
        } else {
            interpretacion = 'Riesgo Alto - Interconsulta vascular';
            alertClass = 'alert-danger';
        }

        if (factors.length > 0) {
            interpretacion += '<br><small>Factores: ' + factors.join(', ') + '</small>';
        }

        interpretacionElement.innerHTML = interpretacion;
        interpretacionElement.parentElement.className = `alert ${alertClass}`;
    }
}

function guardarEvaluacionAcceso() {
    const formData = new FormData(document.getElementById('form-evaluacion-acceso'));
    const score = parseFloat(document.getElementById('score-riesgo-acceso').textContent) || 0;

    showLoading();

    setTimeout(() => {
        console.log('Guardando evaluación de acceso para:', currentPatient);
        console.log('Score de riesgo:', score);

        // Si score es alto, generar alerta para el médico
        if (score >= 0.7) {
            showNotification('Alerta: Score de riesgo alto - Se notificó al equipo médico', 'warning');
        } else {
            showNotification('Evaluación de acceso guardada correctamente', 'success');
        }

        // Cerrar modal
        bootstrap.Modal.getInstance(document.getElementById('modalEvaluacionAcceso')).hide();

        hideLoading();

        // Actualizar lista de pacientes
        filtrarPacientesEnfermeria();
    }, 1500);
}

// Medicamentos Functions
function agregarMedicamentoInterno() {
    const select = document.getElementById('medicamento-interno');
    const medicamento = select.value;

    if (!medicamento) {
        showNotification('Seleccione un medicamento', 'warning');
        return;
    }

    const lista = document.getElementById('lista-medicamentos-internos');
    const medicamentoDiv = document.createElement('div');
    medicamentoDiv.className = 'medication-item medication-internal mb-2';
    medicamentoDiv.innerHTML = `
        <strong>${medicamento}</strong>
        <button type="button" class="btn btn-sm btn-outline-danger float-end" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
        <div class="mt-1">
            <input type="text" class="form-control form-control-sm" placeholder="Dosis y frecuencia" name="dosis-${medicamento}">
        </div>
    `;

    lista.appendChild(medicamentoDiv);
    select.value = '';
}

function agregarMedicamentoExterno() {
    const medicamento = document.getElementById('medicamento-externo').value;
    const dosis = document.getElementById('dosis-externa').value;

    if (!medicamento || !dosis) {
        showNotification('Complete medicamento y dosis', 'warning');
        return;
    }

    const lista = document.getElementById('lista-medicamentos-externos');
    const medicamentoDiv = document.createElement('div');
    medicamentoDiv.className = 'medication-item medication-external mb-2';
    medicamentoDiv.innerHTML = `
        <strong>${medicamento}</strong> - ${dosis}
        <button type="button" class="btn btn-sm btn-outline-danger float-end" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
        <small class="text-muted d-block">Medicamento externo - Requiere autorización EPS</small>
    `;

    lista.appendChild(medicamentoDiv);
    document.getElementById('medicamento-externo').value = '';
    document.getElementById('dosis-externa').value = '';
}

function loadMedicamentosInternos() {
    // Simular carga de medicamentos disponibles internamente
    const medicamentos = [
        'Eritropoyetina alfa',
        'Eritropoyetina beta',
        'Darbepoetina alfa',
        'Hierro sacarosa',
        'Hierro carboximaltosa',
        'Heparina sódica',
        'Calcio carbonato',
        'Amlodipino'
    ];

    const select = document.getElementById('medicamento-interno');
    if (select) {
        medicamentos.forEach(med => {
            const option = document.createElement('option');
            option.value = med;
            option.textContent = med;
            select.appendChild(option);
        });
    }
}

// Reportes Functions
function generarReporteTurno() {
    const turno = prompt('Ingrese el turno (LMV, MJS):');
    if (!turno) return;

    showLoading();

    setTimeout(() => {
        // Simular generación de reporte
        const reportData = generateTurnoReport(turno);
        downloadReport(reportData, `reporte-turno-${turno}-${new Date().toISOString().split('T')[0]}.xlsx`);
        hideLoading();
        showNotification('Reporte por turno generado correctamente', 'success');
    }, 2000);
}

function generarReportePaciente() {
    const paciente = prompt('Ingrese el nombre del paciente:');
    if (!paciente) return;

    showLoading();

    setTimeout(() => {
        // Simular generación de reporte individual
        const reportData = generatePacienteReport(paciente);
        downloadReport(reportData, `reporte-individual-${paciente.replace(' ', '-')}-${new Date().toISOString().split('T')[0]}.pdf`);
        hideLoading();
        showNotification('Reporte individual generado correctamente', 'success');
    }, 2000);
}

function generateTurnoReport(turno) {
    // Simular datos del reporte
    return {
        turno: turno,
        fecha: new Date().toISOString().split('T')[0],
        pacientes: [
            {
                nombre: 'María Fernández',
                hb: 9.6,
                tsat: 24,
                ferritina: 220,
                esa: 24000,
                hierro: 400
            }
        ]
    };
}

function generatePacienteReport(paciente) {
    // Simular datos del reporte individual
    return {
        paciente: paciente,
        fecha: new Date().toISOString().split('T')[0],
        laboratorios6meses: generateLabData6Months(),
        sesiones: generateSesionesHD(),
        medicamentos: generateMedicamentosActuales()
    };
}

function downloadReport(data, filename) {
    // Simular descarga de reporte
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Utility Functions
function showLoading() {
    // Crear overlay de loading si no existe
    let overlay = document.getElementById('loading-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'loading-overlay';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
        `;
        overlay.innerHTML = `
            <div class="text-center text-white">
                <div class="loading-spinner mb-3"></div>
                <h5>Procesando...</h5>
            </div>
        `;
        document.body.appendChild(overlay);
    }
    overlay.style.display = 'flex';
}

function hideLoading() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) {
        overlay.style.display = 'none';
    }
}

function showNotification(message, type = 'info') {
    // Crear notificación toast
    const toast = document.createElement('div');
    toast.className = `alert alert-${type} position-fixed`;
    toast.style.cssText = `
        top: 20px;
        right: 20px;
        z-index: 10000;
        min-width: 300px;
        animation: slideIn 0.3s ease-out;
    `;
    toast.innerHTML = `
        ${message}
        <button type="button" class="btn-close float-end" onclick="this.parentElement.remove()"></button>
    `;

    document.body.appendChild(toast);

    // Auto-remover después de 5 segundos
    setTimeout(() => {
        if (toast.parentElement) {
            toast.remove();
        }
    }, 5000);
}

function loadModuleData(moduleId) {
    console.log('Cargando datos para módulo:', moduleId);

    switch (moduleId) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'ronda-medica':
            loadRondaMedicaData();
            break;
        case 'enfermeria':
            loadEnfermeriaPatients();
            break;
        // Agregar más módulos según sea necesario
    }
}

function loadPatientsList() {
    // Simular carga de lista de pacientes
    const pacientes = [
        {
            nombre: 'María Fernández',
            documento: '12345678',
            modalidad: 'DP',
            ultimaConsulta: '2025-09-08',
            estado: 'Estable'
        },
        {
            nombre: 'Juan Pérez',
            documento: '87654321',
            modalidad: 'HD',
            ultimaConsulta: '2025-09-07',
            estado: 'Seguimiento'
        }
    ];

    const tbody = document.getElementById('lista-pacientes');
    if (tbody) {
        tbody.innerHTML = pacientes.map(p => `
            <tr>
                <td>${p.nombre}</td>
                <td>${p.documento}</td>
                <td><span class="badge ${p.modalidad === 'HD' ? 'bg-info' : 'bg-success'}">${p.modalidad}</span></td>
                <td>${p.ultimaConsulta}</td>
                <td><span class="patient-status-badge stable">${p.estado}</span></td>
                <td>
                    <button class="btn btn-sm btn-outline-primary" onclick="editarPaciente('${p.documento}')">
                        <i class="fas fa-edit"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    }
}

function addPatientToList(data) {
    // Agregar paciente a la lista
    const tbody = document.getElementById('lista-pacientes');
    if (tbody) {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${data['nombre-completo']}</td>
            <td>${data.documento}</td>
            <td><span class="badge ${data['modalidad-terapia'] === 'HD' ? 'bg-info' : 'bg-success'}">${data['modalidad-terapia']}</span></td>
            <td>${new Date().toLocaleDateString()}</td>
            <td><span class="patient-status-badge stable">Nuevo</span></td>
            <td>
                <button class="btn btn-sm btn-outline-primary" onclick="editarPaciente('${data.documento}')">
                    <i class="fas fa-edit"></i>
                </button>
            </td>
        `;
        tbody.insertBefore(row, tbody.firstChild);
    }
}

function buscarPacientes() {
    const termino = document.getElementById('buscar-paciente').value;
    const modalidad = document.getElementById('filtro-modalidad').value;

    if (!termino.trim()) {
        showNotification('Ingrese un término de búsqueda', 'warning');
        return;
    }

    showLoading();

    setTimeout(() => {
        // Simular búsqueda
        console.log('Buscando pacientes:', termino, modalidad);
        hideLoading();
        showNotification('Búsqueda completada', 'success');
    }, 1000);
}

function setupAutoSave() {
    // Configurar auto-guardado cada 30 segundos para formularios activos
    setInterval(() => {
        const activeForm = document.querySelector('form:not([data-auto-saved])');
        if (activeForm && hasFormChanges(activeForm)) {
            autoSaveForm(activeForm);
        }
    }, 30000);
}

function hasFormChanges(form) {
    // Verificar si el formulario tiene cambios
    const inputs = form.querySelectorAll('input, textarea, select');
    return Array.from(inputs).some(input => input.value.trim() !== '');
}

function autoSaveForm(form) {
    // Auto-guardar formulario
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // Guardar en localStorage como respaldo
    localStorage.setItem('sigur-autosave-' + form.id, JSON.stringify({
        data: data,
        timestamp: new Date().toISOString()
    }));

    form.setAttribute('data-auto-saved', 'true');

    // Mostrar indicador de auto-guardado
    const indicator = document.createElement('small');
    indicator.className = 'text-muted';
    indicator.textContent = 'Auto-guardado: ' + new Date().toLocaleTimeString();

    // Remover indicador anterior si existe
    const existingIndicator = form.querySelector('.autosave-indicator');
    if (existingIndicator) {
        existingIndicator.remove();
    }

    indicator.className += ' autosave-indicator';
    form.appendChild(indicator);

    setTimeout(() => {
        if (indicator.parentElement) {
            indicator.remove();
        }
    }, 3000);
}

function logout() {
    if (confirm('¿Está seguro de que desea cerrar sesión?')) {
        // Limpiar datos locales
        localStorage.clear();

        // Redirigir a login
        window.location.href = '/login';
    }
}

// Funciones adicionales para PDF y RIPS
function generarPDF() {
    if (!validateHistoriaClinica()) {
        showNotification('Complete todos los campos obligatorios antes de generar PDF', 'warning');
        return;
    }

    showLoading();

    setTimeout(() => {
        // Simular generación de PDF
        const formData = collectHistoriaClinicaData();
        downloadReport(formData, `historia-clinica-${formData.documento}-${new Date().toISOString().split('T')[0]}.pdf`);
        hideLoading();
        showNotification('PDF generado correctamente', 'success');
    }, 2000);
}

function generarRIPS() {
    if (!validateHistoriaClinica()) {
        showNotification('Complete todos los campos obligatorios antes de generar RIPS', 'warning');
        return;
    }

    showLoading();

    setTimeout(() => {
        // Simular generación de RIPS
        const formData = collectHistoriaClinicaData();
        const ripsData = convertToRIPS(formData);
        downloadReport(ripsData, `rips-${formData.documento}-${new Date().toISOString().split('T')[0]}.txt`);
        hideLoading();
        showNotification('RIPS generado correctamente', 'success');
    }, 2000);
}

function convertToRIPS(data) {
    // Convertir datos a formato RIPS
    return {
        AC: `01|${data.documento}|${data['nombre-completo']}|${new Date().toISOString().split('T')[0]}`,
        AF: `01|${data.documento}|${data['diagnostico-principal']}|1`,
        // ... más líneas RIPS según normativa
    };
}

// Funciones específicas para módulos adicionales
function nuevaSesionDialisis() {
    // Resetear y mostrar modal de nueva sesión
    document.getElementById('form-documentar-sesion').reset();
    const modal = new bootstrap.Modal(document.getElementById('modalDocumentarSesion'));
    modal.show();
}

function exportarRondaMedica() {
    showLoading();

    setTimeout(() => {
        // Generar datos de exportación
        const data = {
            turno: document.getElementById('filtro-turno-ronda').value || 'Todos',
            fecha: new Date().toISOString().split('T')[0],
            pacientes: generateRondaMedicaPatients()
        };

        downloadReport(data, `ronda-medica-${new Date().toISOString().split('T')[0]}.xlsx`);
        hideLoading();
        showNotification('Ronda médica exportada correctamente', 'success');
    }, 2000);
}

// Event listeners adicionales
document.addEventListener('keydown', function(event) {
    // Atajos de teclado
    if (event.ctrlKey) {
        switch(event.key) {
            case 's':
                event.preventDefault();
                // Guardar formulario activo
                const activeForm = document.querySelector('form:visible');
                if (activeForm) {
                    activeForm.dispatchEvent(new Event('submit'));
                }
                break;
            case 'f':
                event.preventDefault();
                // Enfocar búsqueda
                const searchInput = document.querySelector('input[type="text"]:visible');
                if (searchInput) {
                    searchInput.focus();
                }
                break;
        }
    }
});

// Inicializar tooltips de Bootstrap
document.addEventListener('DOMContentLoaded', function() {
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});