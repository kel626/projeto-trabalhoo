// --- CONFIGURAÇÃO DE DADOS DO APLICATIVO ---

const machineConfig = {
    'EXCAVATOR': {
        name: 'Escavadeira',
        models: [
            { id: 'HX220', name: 'HX220' },
            { id: 'HX150', name: 'HX150' },
            { id: 'HX260', name: 'HX260' }, 
            { id: 'RB220', name: 'RB220' },
            { id: 'RB150', name: 'RB150' }, 
            { id: 'DX220', name: 'DX220' },
            { id: 'DX260', name: 'DX260' },
            { id: 'DX180', name: 'DX180' }, 
        ],
        parts: [
            { id: 1, name: 'P1 - BUCKET' },
            { id: 2, name: 'P2 - ARM' },
            { id: 3, name: 'P3 - BOOM' },
            { id: 4, name: 'P4 - UPPER FRAME' },
            { id: 5, name: 'P5 - LOWER FRAME' },
            { id: 6, name: 'P6 - CABINE' },
            { id: 7, name: 'P7 - COWL' },
            { id: 8, name: 'P8 - TANK COVER' },
            { id: 9, name: 'P9 - COUNTERWEIGHT' },
            { id: 10, name: 'P10 - ENGINE HOOD' },
            { id: 11, name: 'P11 - TOOL BOX' },
            { id: 12, name: 'P12 - OUTRAS PARTES' },
            { id: 13, name: 'P13 - OUTRAS PARTES' },
            { id: 14, name: 'P14 - OUTRAS PARTES' },
            { id: 15, name: 'P15 - OUTRAS PARTES' },
            { id: 16, name: 'P16 - OUTRAS PARTES' }
        ]
    },
    'LOADER': {
        name: 'Pá Carregadeira',
        models: [
            { id: 'HL745', name: 'HL745' },
            { id: 'HL757', name: 'HL757' },
            { id: 'HL760', name: 'HL760' },
        ],
        parts: [
            { id: 1, name: 'P1 - BUCKET' },
            { id: 2, name: 'P2 - ARM' },
            { id: 3, name: 'P3 - BOOM' },
            { id: 4, name: 'P4 - UPPER FRAME' },
            { id: 5, name: 'P5 - LOWER FRAME' },
            { id: 6, name: 'P6 - CABINE' },
            { id: 7, name: 'P7 - COWL' },
            { id: 8, name: 'P8 - TANK COVER' },
            { id: 9, name: 'P9 - COUNTERWEIGHT' },
            { id: 10, name: 'P10 - ENGINE HOOD' },
            { id: 11, name: 'P11 - TOOL BOX' },
            { id: 12, name: 'P12 - OUTRAS PARTES' },
            { id: 13, name: 'P13 - OUTRAS PARTES' },
            { id: 14, name: 'P14 - OUTRAS PARTES' },
            { id: 15, name: 'P15 - OUTRAS PARTES' },
            { id: 16, name: 'P16 - OUTRAS PARTES' }
        ]
    }
};

// ** DICIONÁRIO DE CÓDIGOS DE DEFEITO (PARA AUTO-PREENCHIMENTO) **
const defectCodes = {
    'M01': 'MONTAGEM PROVISÓRIA',
    'M02': 'FALTA PEÇA (EXISTE)',
    'M03': 'FALTA PEÇA (NÃO MONTADO)',
    'M04': 'PEÇA ERRADA',
    'M05': 'FALTA DE TAMPÃO',
    'M06': 'FALTA DE VEDANTE',
    'M07': 'FALTA GRAXA',
    'M08': 'FALTA PINO',
    'M09': 'NÍVEL FLUIDO',
    'M10': 'GAP ALÉM DO ESPECIFICADO',
    'M11': 'GEOMETRIA ERRADA',
    'M12': 'TORQUE SÓLIDO',
    'M13': 'PEÇA/SOLDA NO LOCAL DE APL.',
    'M14': 'VERSÃO DO SOFTWARE ERRADA',
    'M15': 'FALTA DE IDENTIFICAÇÃO',
    'M16': 'TORÇÃO MANG./CHICOTES',
    'M17': 'CURSO MANGUEIRA',
    'M18': 'INTERF. CHICOTE ELÉTRICO',
    'M19': 'INTERFERÊNCIA METAIS',
    'M20': 'PEÇA/SOLDA ERRADA LOCAL DE APLIC.',
    'M21': 'MONTAGEM INCORRETA',
    'M22': 'MONTAGEM DANIFICADA',
    'M23': 'DECAL FALTA/ERRADO/TORTU',
    'M24': 'DECAL/ETIQ DANIFICADA',
    'M25': 'FALTA LIBERAÇÃO (QUALIDADE)',
    'M26': 'FALTA ALYCO',
    'M27': 'INF. INCORRETA NO DOC.',
    'M28': 'FALT INFOR. NO DOC.',
    'M29': 'ERRO DOC. (OPCIONAIS)',
    'P01': 'CONTORNO',
    'P02': 'CONTAMINAÇÃO',
    'P03': 'PINTURA FOSCA',
    'P04': 'PINT. FRACA',
    'P05': 'DANOS NA PINTURA',
    'P06': 'FALTA MASSA',
    'P07': 'DESLOCAMENTO',
    'P08': 'SOLDAS NA PINTURA',
    'P09': 'RETRABALHO NOK',
    'P10': 'EMPURRAMENTO DE TINTA',
    'P11': 'ESCORRIMENTO DE TINTA',
    'P12': 'PICO POSITIVO',
    'P13': 'PICO NEGATIVO',
    'P14': 'CORROSÃO POR PITS',
    'P15': 'PINHOLES',
    'P16': 'MARCAS DE LIXAMENTO',
    'P17': 'ESPECIAL',
    'P18': 'CASCA DE LARANJA',
    'P19': 'MANCHA D\'ÁGUA',
    'P20': 'ENRUGAMENTO',
    'P21': 'EMPOÇAMENTO',
    'P22': 'MARCA DE RETOQUE',
    'P23': 'PINTURA OU SUJEIRA',
    'P24': 'MARCA DE CAMINHAO',
    'P25': 'ARRANHÃO NO MATERIAL',
    'Q01': 'OUTROS',
    'V01': 'DEVIDO A PEÇA',
    'V02': 'DEVIDO A MONTAGEM',
    'F01': 'DESLOCAMENTO',
    'F02': 'PERF. INSUFICIENTE',
    'F03': 'FUNÇÃO INOPERANTE',
    'F04': 'POSICIONAMENTO',
    'F05': 'VIBRAÇÃO ANORMAL',
    'F06': 'CILINDRO VAZANDO',
    'F07': 'PRESSÃO FORA',
    'F08': 'ROTAÇÃO FORA',
    'F09': 'FALHA ALYCO (CLUSTER)',
    'F10': 'FALHA ELÉTRICA',
    'F11': 'TEMPERATURA FORA',
    'F12': 'TEMPO FORA',
    'F13': 'FALHA NA MEMÓRIA',
    'F14': 'OUTROS',
    'S01': 'CORDÃO AUSENTE',
    'S02': 'POROSIDADE (FUNDIDO)',
    'S03': 'POROSIDADE (CORDÃO)',
    'S04': 'TRINCA',
    'S05': 'FALTA COMPONENTE',
    'S06': 'RESPINGO DE SOLDA',
    'S07': 'FALTA DE FUSÃO',
    'S08': 'FALHA DE ALINHAMENTO',
    'S09': 'OUTROS',
    'C01': 'DIMENSIONAL FORA ESPECIFICADO',
    'C02': 'POR SUJEIRA',
    'C03': 'POR FITA',
    'C04': 'POR GRANALHA/LIMALHA',
    'C05': 'POR OUTROS',
    'G01': 'GRAVAÇÃO INCORRETA',
    'G02': 'FALTA GRAVAÇÃO',
    'G03': 'GRAVAÇÃO ILEGÍVEL'
};


// --- VARIÁVEIS DE ESTADO ---
let currentMachineType = null;
let currentMachineId = '';
let currentMachineName = '';
let inspectionData = {}; 
let inspectedParts = new Set();
let currentPart = null; 
let photoSrc = ''; 
let inspectionFinalTime = null; 

let machineSerial = '';
let inspectorName = '';
let inspectionStartDate = ''; 
let inspectionType = ''; 
let stockDate = ''; // Data de Estoque (PDI Lean)
let actualInspectionDate = ''; // Data de Inspeção (PDI Lean)
let defectPhotoSrc = null; 
let currentInspectionStatus = null; 

// Referências DOM
const partsChecklist = document.getElementById('partsChecklist');
const defectFields = document.getElementById('defectFields');
const saveItemBtn = document.getElementById('saveItemBtn');
const inputDefect = document.getElementById('inputDefect');
const finalizeBtn = document.getElementById('finalizeBtn');
const inputTypeSelect = document.getElementById('inputType'); 
const leanDateFieldsDiv = document.getElementById('leanDateFields'); 
const inputStockDate = document.getElementById('inputStockDate');
const inputInspectionDate = document.getElementById('inputInspectionDate');


// --- FUNÇÕES UTILITÁRIAS E DE CONTROLE ---

function getParts() {
    return currentMachineType ? machineConfig[currentMachineType].parts : [];
}

function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

function getCurrentDateFormatted(includeTime = false) {
    const now = new Date();
    const datePart = now.toLocaleDateString('pt-BR'); 
    const timePart = now.toLocaleTimeString('pt-BR');
    return includeTime ? `${datePart} ${timePart}` : datePart;
}

function loadDashboard() {
    const list = document.getElementById('machineList');
    list.innerHTML = '';
    
    Object.keys(machineConfig).forEach(typeKey => {
        const type = machineConfig[typeKey];
        
        const header = document.createElement('h3');
        header.textContent = type.name;
        header.style.margin = '10px 15px 5px';
        list.appendChild(header);

        type.models.forEach(m => {
            const div = document.createElement('div');
            div.className = 'machine-item card'; // Adiciona a classe 'card' para o novo estilo
            div.innerHTML = `<span>${m.id} - ${m.name}</span>`;
            const btn = document.createElement('button');
            btn.textContent = 'Inspecionar';
            btn.className = 'inspect-btn btn-success';
            btn.addEventListener('click', () => startInspection(typeKey, m.id, m.name));
            div.appendChild(btn);
            list.appendChild(div);
        });
    });
}

// CORREÇÃO: Função loadPhoto para garantir a exibição visual
function loadPhoto(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
        photoSrc = e.target.result;
        
        // --- CORREÇÃO DE EXIBIÇÃO ---
        const bgImage = document.getElementById('bgImage');
        const noPhotoText = document.getElementById('noPhotoText');
        
        bgImage.src = photoSrc;
        bgImage.style.display = 'block'; // Garante que a tag <img> está visível
        noPhotoText.style.display = 'none'; // Esconde a mensagem "Carregue a foto..."
        // -----------------------------
        
        checkFinalizeRequirements(); 
    };
    reader.readAsDataURL(file);
}

// Validação de Foto Obrigatória (incluindo PDI_LEAN)
function checkFinalizeRequirements() {
    const totalParts = getParts().length;
    const done = inspectedParts.size;
    
    // Tipos de inspeção que exigem foto geral.
    const requiresPhoto = ['INSPECAO_1', 'PERFORMANCE', 'PDI', 'FINAL', 'PDI_LEAN'].includes(inspectionType); 
    
    const isPhotoOk = !requiresPhoto || photoSrc !== '';
    const allPartsInspected = done === totalParts;

    finalizeBtn.disabled = !(allPartsInspected && isPhotoOk);
    
    const btnTakePhoto = document.getElementById('btnTakePhoto');

    if (requiresPhoto && photoSrc === '') {
        btnTakePhoto.classList.add('btn-danger');
        btnTakePhoto.classList.remove('btn-secondary');
        btnTakePhoto.textContent = '⚠️ FOTO GERAL OBRIGATÓRIA';
    } else if (requiresPhoto && photoSrc !== '') {
        btnTakePhoto.classList.remove('btn-danger');
        btnTakePhoto.classList.add('btn-secondary');
        btnTakePhoto.textContent = '✅ Foto da Máquina Carregada'; // Feedback visual de sucesso
    } else {
        btnTakePhoto.classList.remove('btn-danger');
        btnTakePhoto.classList.add('btn-secondary');
        btnTakePhoto.textContent = '📤 Carregar Foto da Máquina (Geral)';
    }
}


// --- LÓGICA DE INSPEÇÃO ---

function startInspection(typeKey, id, name) {
    currentMachineType = typeKey;
    currentMachineId = id;
    currentMachineName = name;
    clearInspection(); 
    openMetadataModal(); 
}

// Função para controlar visibilidade dos campos PDI Lean
function toggleLeanFields(type) {
    if (type === 'PDI_LEAN') {
        leanDateFieldsDiv.style.display = 'block';
    } else {
        leanDateFieldsDiv.style.display = 'none';
    }
}

function openMetadataModal() {
    document.getElementById('inputDate').value = getCurrentDateFormatted(); 
    document.getElementById('inputInspector').value = inspectorName || ''; 
    document.getElementById('inputSerial').value = machineSerial || '';     
    inputTypeSelect.value = inspectionType || ''; 

    inputStockDate.value = stockDate;
    inputInspectionDate.value = actualInspectionDate;
    
    toggleLeanFields(inputTypeSelect.value);

    document.getElementById('metadataModal').style.display = 'block';
}

// Confirma Metadados e armazena os campos PDI Lean se aplicável
function confirmMetadata() {
    const serial = document.getElementById('inputSerial').value.trim();
    const inspector = document.getElementById('inputInspector').value.trim();
    const type = inputTypeSelect.value; 
    
    const stockDt = inputStockDate.value; 
    const actualInspDt = inputInspectionDate.value; 
    
    if (!serial || !inspector || !type) { 
        alert("Por favor, preencha o Serial da Máquina, o Nome do Operador e o Tipo de Inspeção.");
        return;
    }

    if (type === 'PDI_LEAN' && (!stockDt || !actualInspDt)) {
           alert("Para o Tipo PDI Lean, as datas de Estoque e de Inspeção são obrigatórias.");
           return;
    }

    machineSerial = serial;
    inspectorName = inspector;
    inspectionType = type; 
    
    if (type === 'PDI_LEAN') { 
        stockDate = stockDt;
        actualInspectionDate = actualInspDt;
    } else { 
        stockDate = '';
        actualInspectionDate = '';
    }

    inspectionStartDate = getCurrentDateFormatted(true); 
    
    document.getElementById('metadataModal').style.display = 'none';
    
    document.getElementById('inspectionHeader').textContent = `🔍 Inspeção: ${currentMachineId} - Serial ${machineSerial}`;
    drawPartsChecklist();
    showScreen('inspectionScreen');
    checkFinalizeRequirements(); 
}

function clearInspection() {
    inspectionData = {};
    inspectedParts.clear();
    
    machineSerial = '';      
    inspectorName = '';      
    inspectionType = '';     
    stockDate = ''; 
    actualInspectionDate = ''; 
    
    inspectionStartDate = ''; 
    photoSrc = '';
    inspectionFinalTime = null;
    
    document.getElementById('bgImage').src = '';
    document.getElementById('bgImage').style.display = 'none'; // Garante que a tag <img> está escondida
    document.getElementById('noPhotoText').style.display = 'block';
    
    drawPartsChecklist();
    updateProgress();
    checkFinalizeRequirements();
}


function drawPartsChecklist() {
    partsChecklist.innerHTML = '';
    const partsList = getParts();

    partsList.forEach(part => {
        const item = document.createElement('div');
        item.className = 'part-item card'; // Adiciona a classe 'card'
        item.id = `item-${part.id}`;
        
        const nameSpan = document.createElement('span');
        nameSpan.textContent = part.name;
        item.appendChild(nameSpan);

        const statusSpan = document.createElement('span');
        statusSpan.className = 'status-label';
        statusSpan.textContent = 'A Inspecionar';
        statusSpan.style.backgroundColor = 'var(--neutral-color)'; // Usando variável CSS
        item.appendChild(statusSpan);

        const btn = document.createElement('button');
        btn.textContent = 'Inspeção';
        btn.className = 'inspect-btn btn-primary';
        btn.addEventListener('click', () => openInspectionModal(part));
        item.appendChild(btn);

        partsChecklist.appendChild(item);
    });
    updatePartsListState(); 
}

function openInspectionModal(part) {
    currentPart = part;
    defectPhotoSrc = null; 
    currentInspectionStatus = null; 
    
    document.getElementById('modalHeader').textContent = `Inspecionar: ${part.name}`;
    document.getElementById('inspectionModal').style.display = 'block';

    document.getElementById('statusOkBtn').classList.remove('active');
    document.getElementById('statusDefectBtn').classList.remove('active');
    defectFields.style.display = 'none';

    const data = inspectionData[part.id];
    if (data) {
        setModalStatus(data.defectCode && data.defectCode !== 'OK' ? 'DEFEITO' : 'OK');
        inputDefect.value = data.defectDescription || '';
        defectPhotoSrc = data.defectPhoto || null;
    } else {
        inputDefect.value = '';
        setModalStatus('OK'); 
    }

    document.getElementById('photoStatusText').textContent = defectPhotoSrc ? 'Status: Foto anexada' : 'Status: Nenhuma foto anexada.';
    document.getElementById('defectPhotoInput').value = ''; 
    checkSaveRequirements();
}

function setModalStatus(status) {
    document.getElementById('statusOkBtn').classList.remove('active');
    document.getElementById('statusDefectBtn').classList.remove('active');
    defectFields.style.display = 'none';
    currentInspectionStatus = status;

    if (status === 'OK') {
        document.getElementById('statusOkBtn').classList.add('active');
        inputDefect.value = '';
    } else if (status === 'DEFEITO') {
        document.getElementById('statusDefectBtn').classList.add('active');
        defectFields.style.display = 'block';
    }
    checkSaveRequirements();
}

function autoFillDefectDescription() {
    const fullText = inputDefect.value.trim().toUpperCase();
    const potentialCode = fullText.split(/[\s-]/)[0]; 
    
    if (defectCodes[potentialCode]) {
        const description = defectCodes[potentialCode];
        
        if (!fullText.includes(description.toUpperCase())) {
            inputDefect.value = `${potentialCode} - ${description}`;
        }
    }
    
    checkSaveRequirements();
}

function loadDefectPhoto(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
        defectPhotoSrc = e.target.result;
        document.getElementById('photoStatusText').textContent = 'Status: Foto anexada';
        checkSaveRequirements();
    };
    reader.readAsDataURL(file);
}

function checkSaveRequirements() {
    const isOk = currentInspectionStatus === 'OK';
    const isDefectValid = currentInspectionStatus === 'DEFEITO' && inputDefect.value.trim() !== '';
    
    saveItemBtn.disabled = !(isOk || isDefectValid);
}

function saveInspectionItem() {
    if (!currentInspectionStatus) {
        alert("Selecione o status da inspeção (OK ou DEFEITO).");
        return;
    }

    let data = {
        partName: currentPart.name,
        defectCode: 'OK', 
        defectDescription: 'OK',
        defectPhoto: null
    };

    if (currentInspectionStatus === 'DEFEITO') {
        const description = inputDefect.value.trim();
        
        const firstWord = description.split(/[\s-]/)[0].toUpperCase();
        const code = defectCodes[firstWord] ? firstWord : 'OUTRO'; 
        
        data.defectCode = code;
        data.defectDescription = description;
        data.defectPhoto = defectPhotoSrc; 
    }
    
    inspectionData[currentPart.id] = data;
    inspectedParts.add(currentPart.id);

    document.getElementById('inspectionModal').style.display = 'none';
    updateProgress();
    updatePartsListState();
    checkFinalizeRequirements(); 
}

// --- FUNÇÕES DE ESTADO E PROGRESSO ---

function updateProgress() {
    const total = getParts().length;
    const done = inspectedParts.size;
    const percent = total > 0 ? Math.round((done / total) * 100) : 0;
    
    document.getElementById('progress').textContent = `Progresso: ${done}/${total} (${percent}%)`;
    document.getElementById('progressFill').style.width = percent + '%';
}

function updatePartsListState() {
    const partsList = getParts();
    partsList.forEach(part => {
        const item = document.getElementById(`item-${part.id}`);
        if (!item) return; 
        
        const statusSpan = item.querySelector('.status-label');
        
        let color = 'var(--neutral-color)'; 
        let text = 'A Inspecionar';

        const data = inspectionData[part.id];
        
        if (data) {
            if (data.defectCode && data.defectCode !== 'OK') {
                color = 'var(--danger-color)';
                text = `❌ Defeito: ${data.defectCode}`;
            } else {
                color = 'var(--secondary-color)';
                text = '✅ OK';
            }
        }
        
        statusSpan.textContent = text;
        statusSpan.style.backgroundColor = color;
    });
}


// --- LÓGICA DE FINALIZAÇÃO E RELATÓRIO (CORRIGIDA) ---

function openFinalizeModal() {
    // CORREÇÃO: Define o tempo de finalização aqui para que ele não seja nulo ao gerar o resumo.
    inspectionFinalTime = new Date(); 
    
    const summaryDiv = document.getElementById('reportSummary');
    const inspectedDefects = Object.values(inspectionData).filter(d => d.defectCode && d.defectCode !== 'OK');

    const finalTimeFormatted = inspectionFinalTime 
        ? inspectionFinalTime.toLocaleDateString('pt-BR') + ' ' + inspectionFinalTime.toLocaleTimeString('pt-BR')
        : 'N/A';
    
    let text = `Máquina: ${currentMachineId} (Serial: ${machineSerial})\n`;
    text += `Tipo de Inspeção: ${inspectionType}\n`; 
    
    if (inspectionType === 'PDI_LEAN') {
        text += `Data de Estoque: ${stockDate}\n`;
        text += `Data de Inspeção (Real): ${actualInspectionDate}\n`;
    }

    text += `Inspetor: ${inspectorName}\n`;
    text += `Início: ${inspectionStartDate}\n`;
    text += `Finalização: ${finalTimeFormatted} (${inspectedParts.size}/${getParts().length} Partes Inspecionadas)\n\n`;

    if (inspectedDefects.length === 0) {
        text += 'Nenhum defeito registrado. Inspeção concluída com sucesso!';
    } else {
        text += `Defeitos encontrados (${inspectedDefects.length}):\n`;
        inspectedDefects.forEach(d => {
            text += `- ${d.partName}: ${d.defectCode} - ${d.defectDescription}\n`;
        });
    }
    summaryDiv.textContent = text;
    document.getElementById('finalizeModal').style.display = 'block';
}

function goToReport() {
    document.getElementById('finalizeModal').style.display = 'none';
    showScreen('reportScreen');
    generateReport();
}

function generateReport() {
    const container = document.getElementById('reportContent');
    container.innerHTML = '';
    const inspectedDefects = Object.values(inspectionData).filter(d => d.defectCode && d.defectCode !== 'OK');

    // 1. DADOS INICIAIS
    const initialInfo = document.createElement('div');
    initialInfo.className = 'report-item primary-info';
    
    let leanDatesHtml = '';
    if (inspectionType === 'PDI_LEAN') {
        leanDatesHtml = `
            <br/><strong>Data de Estoque:</strong> ${stockDate}
            <br/><strong>Data de Inspeção (Real):</strong> ${actualInspectionDate}
        `;
    }

    initialInfo.innerHTML = `
        <h3>${currentMachineId} - ${currentMachineName}</h3>
        <strong>Tipo de Inspeção:</strong> ${inspectionType}${leanDatesHtml}<br/> 
        <strong>Serial da Máquina:</strong> ${machineSerial}<br/>
        <strong>Inspetor:</strong> ${inspectorName}<br/>
        <strong>Data Início:</strong> ${inspectionStartDate}<br/>
        <strong>Data Finalização:</strong> ${inspectionFinalTime ? inspectionFinalTime.toLocaleDateString('pt-BR') + ' ' + inspectionFinalTime.toLocaleTimeString('pt-BR') : 'N/A'}
    `;
    container.appendChild(initialInfo);

    // 2. Foto Geral da Máquina
    if (photoSrc) {
        const title = document.createElement('h4');
        title.textContent = "Foto Geral da Máquina Inspecionada";
        title.style.margin = '10px 0 5px';
        container.appendChild(title);
        const img = document.createElement('img');
        img.src = photoSrc;
        img.className = 'report-photo';
        container.appendChild(img);
    }

    // 3. Defeitos com Foto Opcional
    const defectsDiv = document.createElement('div');
    defectsDiv.className = 'report-item';
    defectsDiv.innerHTML = '<strong>Defeitos encontrados:</strong><br/>';
    if (inspectedDefects.length === 0) {
        defectsDiv.innerHTML += 'Nenhum defeito registrado.';
    } else {
        inspectedDefects.forEach((d, index) => {
            const defectItem = document.createElement('div');
            // Usando estilos inline para elementos de defeito, para manter o visual
            defectItem.style.border = '1px solid var(--danger-color)';
            defectItem.style.padding = '10px';
            defectItem.style.margin = '10px 0';
            defectItem.style.borderRadius = '6px';
            
            let photoHtml = d.defectPhoto 
                ? `<div style="text-align:center;"><img src="${d.defectPhoto}" class="report-photo" style="height: 100px; width: auto; object-fit: contain;">
                   <p style="font-size: 10px; text-align: center; color: var(--text-dark);">Foto do Defeito</p></div>`
                : `<p style="font-size: 0.8em; color: var(--danger-color); text-align: center;">(Sem foto anexada)</p>`;

            defectItem.innerHTML = `
                <p style="font-weight: bold; color: var(--danger-color);">❌ Falha ${index + 1}: ${d.partName} (${d.defectCode})</p>
                <p><strong>Descrição:</strong> ${d.defectDescription}</p>
                ${photoHtml}
            `;
            defectsDiv.appendChild(defectItem);
        });
    }
    container.appendChild(defectsDiv);

    // 4. Resumo
    const totalParts = getParts().length;
    const totalDefects = inspectedDefects.length;
    const okParts = inspectedParts.size - totalDefects;

    const summaryDiv = document.createElement('div');
    summaryDiv.className = 'report-item';
    summaryDiv.innerHTML = `
        <strong>Resumo da Inspeção:</strong><br/>
        Partes na Lista: ${totalParts} <br/>
        Partes Inspecionadas: ${inspectedParts.size} <br/>
        <span style="color: var(--secondary-color); font-weight: 600;">✅ Partes OK: ${okParts}</span> <br/>
        <span style="color: var(--danger-color); font-weight: 600;">❌ Partes com Defeito: ${totalDefects}</span>
    `;
    container.appendChild(summaryDiv);
}


// --- LÓGICA DE EXPORTAÇÃO COMPLETA (XLSX + ZIP de FOTOS) ---

// FUNÇÃO AUXILIAR: GERA APENAS O WORKBOOK DO XLSX
function generateXLSXWorkbook() {
    const machine = currentMachineName;
    const serial = machineSerial;
    const statusType = inspectionType; 
    
    // Formata a data para o relatório
    const finalDate = inspectionFinalTime ? 
        inspectionFinalTime.toLocaleDateString('pt-BR') : 
        (inspectionStartDate.split(' ')[0] || getCurrentDateFormatted()); 

    const estDate = (statusType === 'PDI_LEAN' && stockDate) ? stockDate : 'N/A';
    const inspDate = (statusType === 'PDI_LEAN' && actualInspectionDate) ? actualInspectionDate : 'N/A';

    // 1. PREPARAÇÃO DOS DADOS DE INSPEÇÃO
    let dataRows = Object.keys(inspectionData).map(partId => {
        const data = inspectionData[partId];
        
        const isDefect = data.defectCode && data.defectCode !== 'OK';
        const itemStatus = isDefect ? 'DEFEITO' : 'OK';
        const defectQuantity = isDefect ? 1 : 0;

        const photoStatus = data.defectPhoto ? 'SIM' : 'NÃO';
        
        return [
            finalDate,                                 // 1. DATA (Finalização)
            machine,                                   // 2. MÁQUINA
            serial,                                    // 3. SERIAL
            itemStatus,                                // 4. STATUS (do item)
            data.defectCode || 'OK',                   // 5. FALHA (Código do Defeito)
            defectQuantity,                            // 6. QUANTIDADE DE DEFEITOS (1 ou 0)
            data.partName,                             // 7. Nome da Parte
            data.defectDescription || 'N/A',           // 8. Descrição Completa
            photoStatus,                               // 9. STATUS FOTO DEFEITO
            statusType,                                // 10. TIPO DE INSPEÇÃO (PDI, etc.)
            estDate,                                   // 11. Data de Estoque (PDI Lean)
            inspDate                                   // 12. Data de Inspeção (PDI Lean)
        ];
    });
    
    // Filtra para mostrar apenas defeitos ou todos se nenhum defeito
    const defectsOnly = dataRows.filter(row => row[3] === 'DEFEITO');
    
    // Se há defeitos, exporta apenas eles. Se não, exporta tudo (com status OK).
    if (defectsOnly.length > 0) {
        dataRows = defectsOnly;
    } 

    // 2. CABEÇALHO DA PLANILHA
    const inspectionHeader = [
        'DATA',
        'MÁQUINA',
        'SERIAL',
        'STATUS (Item)',
        'FALHA (Cód. Defeito)',
        'QUANTIDADE', 
        'NOME DA PARTE',
        'DESCRIÇÃO COMPLETA DA FALHA',
        'FOTO DEFEITO (SIM/NÃO)', // Nova Coluna
        'TIPO DE INSPEÇÃO (PDI)',
        'DATA ESTOQUE (PDI Lean)', 
        'DATA INSPEÇÃO (PDI Lean)' 
    ];
    
    // 3. CRIAÇÃO DO WORKBOOK
    const dataForSheet = [inspectionHeader].concat(dataRows);
    const ws = XLSX.utils.aoa_to_sheet(dataForSheet);
    
    // 4. AJUSTE DE LARGURA DAS COLUNAS
    const colWidths = [
        { wch: 15 }, { wch: 25 }, { wch: 20 }, { wch: 15 }, { wch: 25 }, 
        { wch: 15 }, { wch: 40 }, { wch: 120 }, { wch: 25 }, { wch: 20 }, { wch: 20 }, { wch: 20 }
    ];
    ws['!cols'] = colWidths;

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Relatorio_Inspeção_Detalhada");
    
    return wb;
}

// FUNÇÃO PRINCIPAL: Exporta XLSX e Fotos em um ZIP
async function exportReport() {
    const inspectedDefects = Object.values(inspectionData).filter(d => d.defectCode && d.defectCode !== 'OK');
    
    // Confirmação se não houver defeitos
    if (inspectedDefects.length === 0) {
        if (!confirm("Nenhum defeito encontrado. Deseja exportar o relatório (XLSX) mesmo assim? O arquivo ZIP incluirá apenas a planilha.")) {
            return;
        }
    }

    // Chamada para gerar o arquivo XLSX (Função auxiliar)
    const workbook = generateXLSXWorkbook();
    
    // Criação do ZIP
    const zip = new JSZip();
    const photosFolder = zip.folder("fotos_defeitos");
    
    const serial = machineSerial || 'SEM_SERIAL';
    // Nome do arquivo com data no formato YYYYMMDD
    const finalDate = new Date().toLocaleDateString('en-CA').replace(/-/g, ''); 
    const filenameBase = `Relatorio_Inspecao_Detalhada_${serial}_${finalDate}`;

    // 1. ADICIONA A FOTO GERAL (Opcional)
    if (photoSrc) {
        // Converte a base64 (removendo o prefixo "data:image/png;base64,")
        const base64Data = photoSrc.split(',')[1]; 
        photosFolder.file(`00_Geral_Maquina_${serial}.png`, base64Data, { base64: true });
    }

    // 2. ADICIONA AS FOTOS DE DEFEITOS
    let photoCount = 0;
    inspectedDefects.forEach(d => {
        if (d.defectPhoto) {
            photoCount++;
            // Converte a base64 
            const base64Data = d.defectPhoto.split(',')[1];
            // Nome do arquivo: 01_P1_BUCKET_M01_SERIAL.png
            const photoName = `${String(photoCount).padStart(2, '0')}_${d.partName.replace(/[^a-zA-Z0-9]/g, '_')}_${d.defectCode}_${serial}.png`;
            photosFolder.file(photoName, base64Data, { base64: true });
        }
    });

    // 3. ADICIONA O ARQUIVO XLSX AO ZIP
    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const excelBlob = new Blob([excelBuffer], { type: 'application/octet-stream' });
    zip.file(`${filenameBase}.xlsx`, excelBlob);


    // 4. GERAÇÃO E DOWNLOAD DO ARQUIVO ZIP
    const exportBtn = document.getElementById('btnExportXLSX');
    exportBtn.textContent = 'Gerando ZIP... Por favor, aguarde.';
    exportBtn.disabled = true;

    try {
        const content = await zip.generateAsync({ type: "blob" });
        // Cria um link temporário para download
        const url = URL.createObjectURL(content);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${filenameBase}.zip`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        alert("Relatório (XLSX e Fotos) exportado com sucesso em formato ZIP!");

    } catch (error) {
        console.error("Erro ao gerar ZIP:", error);
        alert("Ocorreu um erro ao exportar o relatório e as fotos. Verifique o console para detalhes.");
    } finally {
        exportBtn.textContent = 'Exportar para XLSX (Excel)';
        exportBtn.disabled = false;
    }
}


// --- INICIALIZAÇÃO E EVENT LISTENERS ---
document.addEventListener('DOMContentLoaded', () => {
    loadDashboard();
    showScreen('dashboardScreen');
    
    // 1. EVENT LISTENERS DO MODAL DE METADADOS
    document.getElementById('btnConfirmMetadata').addEventListener('click', confirmMetadata);
    document.getElementById('btnCancelMetadata').addEventListener('click', () => {
        document.getElementById('metadataModal').style.display = 'none';
        showScreen('dashboardScreen');
    });

    // Listener para toggle dos campos PDI Lean
    inputTypeSelect.addEventListener('change', (e) => toggleLeanFields(e.target.value));

    // 2. FLUXO DO MODAL DE INSPEÇÃO 
    document.getElementById('statusOkBtn').addEventListener('click', () => setModalStatus('OK'));
    document.getElementById('statusDefectBtn').addEventListener('click', () => setModalStatus('DEFEITO'));
    
    // Auto-preenchimento
    inputDefect.addEventListener('input', autoFillDefectDescription); 
    inputDefect.addEventListener('input', checkSaveRequirements);
    
    document.getElementById('defectPhotoInput').addEventListener('change', loadDefectPhoto);
    
    document.getElementById('saveItemBtn').addEventListener('click', saveInspectionItem);
    document.getElementById('cancelBtn').addEventListener('click', () => document.getElementById('inspectionModal').style.display = 'none');

    // 3. Demais Event Listeners na Tela Principal
    document.getElementById('btnTakePhoto').addEventListener('click', () => {
        document.getElementById('photoInput').click();
    });
    document.getElementById('photoInput').addEventListener('change', loadPhoto); 
    
    document.getElementById('finalizeBtn').addEventListener('click', openFinalizeModal); 
    
    document.getElementById('btnClearInspection').addEventListener('click', clearInspection);
    document.getElementById('btnBackDashboard').addEventListener('click', () => showScreen('dashboardScreen'));

    // 4. Finalização
    document.getElementById('btnConfirmFinalize').addEventListener('click', goToReport);
    document.getElementById('btnCancelFinalize').addEventListener('click', () => document.getElementById('finalizeModal').style.display = 'none');

    // Chamada para a nova função de exportação completa
    document.getElementById('btnExportXLSX').addEventListener('click', exportReport); 
    
    document.getElementById('btnNewInspection').addEventListener('click', () => {
        clearInspection();
        showScreen('dashboardScreen');
    });
});