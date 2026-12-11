// ==========================================
// 1. CONFIGURACIÓN PERSONALIZADA DE DAVID
// ==========================================
const DEFAULT_USER_SETTINGS = {
  userName: "David",
  targetKg: 74,
  coachContext: "Objetivo: subir a 74 kg ganando masa muscular (superávit calórico limpio). Entrena rutina Push/Pull/Legs de 3 días en Hevy más 1 día de carrera suave. Toma 5g de creatina diarios y apunta a ~125g de proteína al día.",
  habits: [
    { id: "workout", label: "💪 Cumplir entreno",      color: "#2B4C7E" },
    { id: "protein", label: "🥩 ~125g proteína",       color: "#D97706" },
    { id: "creatine",label: "⚡ Tomar creatina (5g)",   color: "#0D9488" },
    { id: "steps",   label: "👣 Cumplir pasos",        color: "#2E7D5B" },
    { id: "surplus", label: "🍚 Superávit / Comidas",  color: "#5B679A" },
    { id: "sleep",   label: "🌙 Dormir +7.5h",         color: "#EAB308" }
  ]
};

// ==========================================
// 2. SU RUTINA REAL DE HEVY (PPL + CARRERA)
// ==========================================
const DEFAULT_ROUTINE_TEMPLATE = {
  1: { // LUNES: PUSH
    titulo: "Gimnasio · Push (Empuje)",
    esGym: true,
    bloques: [
      { nombre: "Press de Banca en Declive (Máquina)", objetivo: "3 × 10-12 reps", nota: "Ref. Hevy: 20 kg · Descanso 2-3 min", express: true },
      { nombre: "Press de Hombros (Máquina de Discos)", objetivo: "2-3 × 8-12 reps", nota: "Ref. Hevy: 10 kg · Entre los 2 brazos", express: true },
      { nombre: "Elevación Lateral a un Brazo (Cable)", objetivo: "2-3 × 10-12 reps", nota: "Ref. Hevy: 5,5 - 6,8 kg · Controlado", express: false },
      { nombre: "Extensión de Tríceps en Polea", objetivo: "3 × 8-12 reps", nota: "Ref. Hevy: 9 - 11 kg · Descanso 90s", express: false }
    ]
  },
  2: { // MARTES: DESCANSO / PASOS
    titulo: "Descanso Activo · Pasos",
    esGym: false,
    bloques: [
      { nombre: "Objetivo de pasos", objetivo: "8.000 - 10.000 pasos", nota: "Actividad ligera para favorecer el apetito y la recuperación", express: true },
      { nombre: "Creatina + Proteína", objetivo: "5g + ~125g", nota: "Mantener toma diaria aunque no toque gimnasio", express: true }
    ]
  },
  3: { // MIÉRCOLES: PULL
    titulo: "Gimnasio · Pull (Tirón)",
    esGym: true,
    bloques: [
      { nombre: "Jalón al Pecho (Cable)", objetivo: "3 × 8-12 reps", nota: "Ref. Hevy: 41,3 - 45 kg · Descanso 2-3 min", express: true },
      { nombre: "Remo Sentado con Cable - Agarre Recto", objetivo: "3 × 9-10 reps", nota: "Ref. Hevy: 30 - 32 kg · Descanso 2-3 min", express: true },
      { nombre: "Tirón a la Cara (Face Pull)", objetivo: "3 × 10-12 reps", nota: "Ref. Hevy: 18 kg · Deltoides posterior", express: false },
      { nombre: "Curl de Bíceps (Cable)", objetivo: "3 × 7-12 reps", nota: "Ref. Hevy: 9 - 11,3 kg · Descanso 90s", express: false },
      { nombre: "Curl Martillo (Mancuerna)", objetivo: "2-3 × 7-12 reps", nota: "Ref. Hevy: 5 - 7 kg · Alternando brazos", express: false }
    ]
  },
  4: { // JUEVES: DESCANSO / PASOS
    titulo: "Descanso Activo · Pasos",
    esGym: false,
    bloques: [
      { nombre: "Objetivo de pasos", objetivo: "8.000 - 10.000 pasos", nota: "Recuperación previa al día de pierna", express: true }
    ]
  },
  5: { // VIERNES: LEGS
    titulo: "Gimnasio · Legs (Pierna)",
    esGym: true,
    bloques: [
      { nombre: "Press de Piernas (Prensa)", objetivo: "3 × 10-14 reps", nota: "Ref. Hevy: 30 - 50 kg · Descanso 3 min", express: true },
      { nombre: "Curl de Pierna Sentado", objetivo: "3 × 10 reps", nota: "Ref. Hevy: 36 kg · Isquiosurales", express: true },
      { nombre: "Elevación de Gemelos Sentado", objetivo: "3 × 10-12 reps", nota: "Ref. Hevy: 30 kg · Pausa abajo", express: false }
    ]
  },
  6: { // SÁBADO: DÍA DE CORRER (CARDIO SUAVE)
    titulo: "Carrera · Rodaje Suave (Volumen)",
    esGym: false,
    esCarrera: true,
    bloques: [
      { nombre: "1. Calentamiento", objetivo: "5 min", nota: "Caminata rápida y movilidad de tobillo/cadera", express: true },
      { nombre: "2. Trote continuo suave", objetivo: "25 - 30 min", nota: "Ritmo cómodo (que permita hablar) para no interferir con la ganancia muscular", express: true },
      { nombre: "3. Vuelta a la calma", objetivo: "5 min", nota: "Caminar suave + hidratación y comida post-entreno", express: false }
    ]
  },
  0: { // DOMINGO: DESCANSO TOTAL
    titulo: "Descanso Total",
    esGym: false,
    bloques: [
      { nombre: "Recuperación completa", objetivo: "Descanso", nota: "Preparar comidas y semana siguiente · No olvidar creatina", express: true }
    ]
  }
};

const DEFAULT_HABIT_REWARDS = [
  { id: "r1", type: "points",  target: 35,  title: "Capricho / Café especial", claimed: false },
  { id: "r2", type: "topdays", target: 12,  title: "Comida libre / Plan relax", claimed: false },
  { id: "r3", type: "points",  target: 115, title: "Premio grande del mes", claimed: false }
];

const CAL_DAYS_ORDER = [
  { id: 1, short: "Lun", full: "Lunes" },
  { id: 2, short: "Mar", full: "Martes" },
  { id: 3, short: "Mié", full: "Miércoles" },
  { id: 4, short: "Jue", full: "Jueves" },
  { id: 5, short: "Vie", full: "Viernes" },
  { id: 6, short: "Sáb", full: "Sábado" },
  { id: 0, short: "Dom", full: "Domingo" }
];

let habitViewDate = new Date();
let isExpressMode = false;
let isExamMode = localStorage.getItem('david_exam_mode') === 'true';

function getUserSettings() {
  let s = JSON.parse(localStorage.getItem('david_user_settings') || 'null');
  if (!s) {
    s = JSON.parse(JSON.stringify(DEFAULT_USER_SETTINGS));
    localStorage.setItem('david_user_settings', JSON.stringify(s));
  }
  return s;
}

function getHabitsConfig() {
  return getUserSettings().habits;
}

function getRoutineStore() {
  let r = JSON.parse(localStorage.getItem('david_custom_routine_store') || 'null');
  if (!r) {
    r = JSON.parse(JSON.stringify(DEFAULT_ROUTINE_TEMPLATE));
    localStorage.setItem('david_custom_routine_store', JSON.stringify(r));
  }
  return r;
}

function getTodayStr() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function updateExamModeUI() {
  const btnHorario = document.getElementById('btnExamMode');
  const btnHome = document.getElementById('btnExamModeHome');

  if (btnHorario) {
    btnHorario.classList.toggle('active', isExamMode);
    btnHorario.textContent = isExamMode ? '🎓 Modo Exámenes: ON' : '🎓 Modo Exámenes';
  }
  if (btnHome) {
    btnHome.classList.toggle('active', isExamMode);
    btnHome.textContent = isExamMode
      ? '🎓 Modo Exámenes: ON (2 entrenos/sem · Comodines a salvo)'
      : '🎓 Modo Exámenes: OFF (2 entrenos/sem sin gastar comodines)';
  }
}

function toggleExamMode() {
  isExamMode = !isExamMode;
  localStorage.setItem('david_exam_mode', String(isExamMode));
  updateExamModeUI();
  renderWildcards();
  renderSession();
  recalculateAutoWorkouts(true);
}

function init() {
  const s = getUserSettings();
  document.getElementById('appMainTitle').textContent = `Plan de ${s.userName}`;
  document.getElementById('targetWeightSubtitle').textContent = `Meta volumen: ${s.targetKg} kg · Editable en ⚙️`;
  document.getElementById('daySelector').value = new Date().getDay();

  const savedKey = localStorage.getItem('david_gemini_api_key');
  if (!savedKey) {
    document.getElementById('apiKeyBox').classList.remove('hidden');
  } else {
    document.getElementById('geminiKeyInput').value = savedKey;
  }

  renderTodayHabits();
  renderWildcards();
  updateExamModeUI();
  renderSession();
  renderWeeklyCalendar();
  renderChatMessages();
  renderHabitMatrix();
  renderHabitRewards();
  renderChart();
  renderWeightGoals();
}

function switchTab(tab, btn) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');

  document.getElementById('view-hoy').classList.toggle('hidden', tab !== 'hoy');
  document.getElementById('view-entreno').classList.toggle('hidden', tab !== 'entreno');
  document.getElementById('view-horario').classList.toggle('hidden', tab !== 'horario');
  document.getElementById('view-progreso').classList.toggle('hidden', tab !== 'progreso');
  document.getElementById('view-premios').classList.toggle('hidden', tab !== 'premios');

  if (tab === 'horario') {
    renderWeeklyCalendar();
  } else if (tab === 'progreso') {
    renderHabitMatrix();
    renderChart();
  } else if (tab === 'premios') {
    renderHabitRewards();
    renderWeightGoals();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openSettingsModal() {
  const s = getUserSettings();
  document.getElementById('customNameInput').value = s.userName || '';
  document.getElementById('customTargetKgInput').value = s.targetKg || 74;
  document.getElementById('customPlanNotes').value = s.coachContext || '';
  document.getElementById('customHabitsInputs').innerHTML = s.habits.map((h, i) =>
    `<input type="text" class="habit-edit-input" data-idx="${i}" value="${h.label}">`
  ).join('');
  document.getElementById('settingsModal').classList.remove('hidden');
}

function closeSettingsModal() {
  document.getElementById('settingsModal').classList.add('hidden');
}

function saveUserSettings() {
  const s = getUserSettings();
  s.userName = document.getElementById('customNameInput').value.trim() || 'David';
  s.targetKg = parseFloat(document.getElementById('customTargetKgInput').value) || s.targetKg;
  s.coachContext = document.getElementById('customPlanNotes').value.trim() || s.coachContext;

  document.querySelectorAll('.habit-edit-input').forEach(inp => {
    const idx = parseInt(inp.dataset.idx);
    if (inp.value.trim()) s.habits[idx].label = inp.value.trim();
  });

  localStorage.setItem('david_user_settings', JSON.stringify(s));
  closeSettingsModal();
  init();
}

function toggleExpressMode() {
  isExpressMode = !isExpressMode;
  document.getElementById('btnExpress').classList.toggle('active', isExpressMode);
  renderSession();
}

function toggleExerciseExpress(dia, idx) {
  const routines = getRoutineStore();
  if (!routines[dia] || !routines[dia].bloques[idx]) return;
  routines[dia].bloques[idx].express = !routines[dia].bloques[idx].express;
  localStorage.setItem('david_custom_routine_store', JSON.stringify(routines));
  renderSession();
}

// Construye una sesión Full Body basada en las rutinas reales de Push (1), Pull (3) y Legs (5) de David
function buildExamFullBodyPlan() {
  const store = getRoutineStore();
  const pushBloques = store[1]?.bloques || [];
  const pullBloques = store[3]?.bloques || [];
  const legsBloques = store[5]?.bloques || [];

  const pickTopFromDay = (bloques, count, excludeNames = new Set()) => {
    const disponibles = bloques.filter(b => !excludeNames.has(b.nombre.toLowerCase()));
    const prioritarios = disponibles.filter(b => b.express);
    const secundarios = disponibles.filter(b => !b.express);
    return [...prioritarios, ...secundarios].slice(0, count);
  };

  const elegidos = [];
  const usados = new Set();

  pickTopFromDay(pushBloques, 2, usados).forEach(b => {
    usados.add(b.nombre.toLowerCase());
    elegidos.push({ ...b, express: true, nota: `${b.nota} · Push` });
  });

  pickTopFromDay(pullBloques, 2, usados).forEach(b => {
    usados.add(b.nombre.toLowerCase());
    elegidos.push({ ...b, express: true, nota: `${b.nota} · Pull` });
  });

  pickTopFromDay(legsBloques, 2, usados).forEach(b => {
    usados.add(b.nombre.toLowerCase());
    elegidos.push({ ...b, express: true, nota: `${b.nota} · Legs` });
  });

  const bloquesFinales = isExpressMode
    ? [elegidos[0], elegidos[2], elegidos[4]].filter(Boolean)
    : elegidos;

  return {
    titulo: "Gimnasio · Full Body PPL (Modo Exámenes)",
    esGym: true,
    esFullBodyExamenes: true,
    bloques: bloquesFinales
  };
}

function getPlanForDay(dia) {
  const routines = getRoutineStore();
  if (isExamMode) {
    if (dia === 3) return buildExamFullBodyPlan();
    if (dia === 6) return routines[6];
    return {
      titulo: "Modo Exámenes · Estudio y Pasos",
      esGym: false,
      bloques: [
        { nombre: "Prioridad académica", objetivo: "Sin gastar comodín", nota: "Semana reducida a 2 entrenamientos (1 Full Body + 1 rodaje suave)" },
        { nombre: "Pasos + Creatina + Proteína", objetivo: "8.000 - 10.000 pasos", nota: "Mantén pasos repartidos, 5g creatina y ~125g proteína" }
      ]
    };
  }
  return routines[dia];
}

function renderSession() {
  const dia = parseInt(document.getElementById('daySelector').value);
  const plan = getPlanForDay(dia);
  const container = document.getElementById('sessionContainer');
  const badge = document.getElementById('sessionBadge');
  const btnExpress = document.getElementById('btnExpress');
  const quickTitle = document.getElementById('quickWorkoutTitle');

  if (plan.esGym && plan.bloques.length > 0) {
    btnExpress.classList.remove('hidden');
  } else {
    btnExpress.classList.add('hidden');
    isExpressMode = false;
    btnExpress.classList.remove('active');
  }

  const finalTitle = isExpressMode ? `${plan.titulo} (Express 30m)` : plan.titulo;
  badge.textContent = finalTitle;
  badge.className = plan.esGym ? 'session-badge' : 'session-badge run-badge';
  if (quickTitle) quickTitle.textContent = finalTitle;

  const bloquesConIndice = plan.bloques.map((b, realIdx) => ({ ...b, realIdx }));
  const bloquesMostrar = (plan.esGym && isExpressMode && !plan.esFullBodyExamenes)
    ? bloquesConIndice.filter(b => b.express)
    : bloquesConIndice;

  const canEditExercises = plan.esGym && !plan.esFullBodyExamenes;

  const expressBanner = (plan.esGym && isExpressMode)
    ? `<div style="background:var(--accent-soft); color:var(--accent); padding:0.65rem 0.9rem; border-radius:12px; font-size:0.78rem; font-weight:700; margin-bottom:0.75rem;">
         ⚡ Selección clave activa: haz 3 series efectivas por ejercicio con 90s-2m de descanso.
       </div>`
    : '';

  const rowsHtml = bloquesMostrar.map((b) => `
    <div class="guide-row">
      <div class="guide-main">
        <div class="guide-title">${b.nombre}</div>
        <div class="guide-note">${b.nota || ''}</div>
      </div>
      <div style="display:flex; align-items:center; gap:0.35rem;">
        <span class="guide-pill ${!plan.esGym ? 'run-pill' : ''}">${b.objetivo}</span>
        ${canEditExercises ? `
          <button type="button"
            onclick="toggleExerciseExpress(${dia}, ${b.realIdx})"
            title="${b.express ? 'Incluido en Modo Express' : 'Añadir a Modo Express'}"
            style="border:1px solid var(--border); background:${b.express ? 'var(--accent-soft)' : 'transparent'}; color:${b.express ? 'var(--accent)' : 'var(--text-muted)'}; border-radius:8px; width:28px; height:28px; font-size:0.8rem; cursor:pointer; opacity:${b.express ? '1' : '0.45'};">
            ⚡
          </button>
        ` : ''}
        ${canEditExercises ? `<button type="button" class="del-btn" onclick="deleteExerciseFromDay(${dia}, ${b.realIdx})" title="Eliminar">✕</button>` : ''}
      </div>
    </div>
  `).join('');

  container.innerHTML = `
    ${expressBanner}
    <div class="guide-card">
      ${rowsHtml || '<div class="guide-row"><div class="guide-note">No hay ejercicios marcados con ⚡ para este día. Desactiva Modo Express y toca ⚡ en los ejercicios clave.</div></div>'}
    </div>
  `;
}

function addExerciseToDay() {
  const dia = parseInt(document.getElementById('daySelector').value);
  const nombre = document.getElementById('newExName').value.trim();
  const objetivo = document.getElementById('newExSets').value.trim() || '3 × 10 reps';
  const nota = document.getElementById('newExNote').value.trim();
  if (!nombre) return;

  const routines = getRoutineStore();
  routines[dia].bloques.push({
    nombre,
    objetivo,
    nota,
    express: routines[dia].bloques.length < 2
  });
  localStorage.setItem('david_custom_routine_store', JSON.stringify(routines));

  document.getElementById('newExName').value = '';
  document.getElementById('newExSets').value = '';
  document.getElementById('newExNote').value = '';
  renderSession();
  recalculateAutoWorkouts(false);
}

function deleteExerciseFromDay(dia, idx) {
  const routines = getRoutineStore();
  routines[dia].bloques.splice(idx, 1);
  localStorage.setItem('david_custom_routine_store', JSON.stringify(routines));
  renderSession();
  recalculateAutoWorkouts(false);
}

function toggleChatDrawer() {
  const drawer = document.getElementById('chatDrawer');
  drawer.classList.toggle('hidden');
  if (!drawer.classList.contains('hidden')) {
    const box = document.getElementById('chatMessages');
    box.scrollTop = box.scrollHeight;
  }
}

function toggleApiKeyBox() {
  document.getElementById('apiKeyBox').classList.toggle('hidden');
}

function saveGeminiKey() {
  const input = document.getElementById('geminiKeyInput');
  const box = document.getElementById('apiKeyBox');
  const key = (input ? input.value : '').trim();

  if (!key) {
    alert("Pega primero tu clave de Google AI Studio.");
    return;
  }

  try {
    localStorage.setItem('david_gemini_api_key', key);
    if (input) input.value = key;
    if (box) box.classList.add('hidden');
  } catch (err) {
    alert("El navegador ha bloqueado guardar la clave en almacenamiento local.");
  }
}

function getChatHistory() {
  let hist = JSON.parse(localStorage.getItem('david_mochi_chat_history') || 'null');
  if (!hist || hist.length === 0) {
    const name = getUserSettings().userName;
    hist = [{
      role: "model",
      text: `¡Buenas ${name}! Soy **Mochi** 🤖✨ Aquí tienes tu plan Push/Pull/Legs + día de carrera listo para subir hacia esos 74 kg. Cuéntame qué tal fue el entreno o si necesitas ajustar algo.`
    }];
    localStorage.setItem('david_mochi_chat_history', JSON.stringify(hist));
  }
  return hist;
}

function clearChatMessages() {
  if (confirm("¿Empezar una conversación limpia con Mochi?")) {
    localStorage.removeItem('david_mochi_chat_history');
    renderChatMessages();
  }
}

function formatMarkdownBasic(text) {
  let safe = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  safe = safe.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  const lines = safe.split('\n');
  let html = '';
  let inList = false;

  lines.forEach(line => {
    const trimmed = line.trim();
    if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
      if (!inList) { html += '<ul>'; inList = true; }
      html += `<li>${trimmed.substring(2)}</li>`;
    } else {
      if (inList) { html += '</ul>'; inList = false; }
      if (trimmed.length > 0) html += `<p>${trimmed}</p>`;
    }
  });
  if (inList) html += '</ul>';
  return html || `<p>${safe}</p>`;
}

function renderChatMessages() {
  const hist = getChatHistory();
  const box = document.getElementById('chatMessages');
  box.innerHTML = hist.map(m => {
    if (m.role === 'user') {
      const safeUser = m.text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br>");
      return `<div class="msg-bubble user">${safeUser}</div>`;
    }
    return `<div class="msg-bubble bot">${formatMarkdownBasic(m.text)}</div>`;
  }).join('');
  box.scrollTop = box.scrollHeight;
}

function handleChatKeydown(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    handleChatSubmit(e);
  }
}

async function callGeminiModels(apiKey, systemPrompt, contentsArray) {
  const modelsToTry = ['gemini-3.5-flash-lite', 'gemini-3.8-flash'];
  let lastError = null;

  for (const model of modelsToTry) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemPrompt }] },
          contents: contentsArray,
          generationConfig: { temperature: 0.75, maxOutputTokens: 2048 }
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error?.message || `Error HTTP ${res.status}`);
      }

      const replyText = data?.candidates?.[0]?.content?.parts
        ?.map(p => p.text || '')
        .join('')
        .trim();

      if (replyText) return replyText;
      throw new Error("El modelo devolvió una respuesta vacía.");
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

async function handleChatSubmit(e) {
  e.preventDefault();
  const inputEl = document.getElementById('chatInput');
  const btnSend = document.getElementById('btnSendChat');
  const userText = inputEl.value.trim();
  if (!userText) return;

  const apiKey = (localStorage.getItem('david_gemini_api_key') || '').trim();
  if (!apiKey) {
    document.getElementById('apiKeyBox').classList.remove('hidden');
    document.getElementById('geminiKeyInput')?.focus();
    return;
  }

  const hist = getChatHistory();
  hist.push({ role: 'user', text: userText });
  localStorage.setItem('david_mochi_chat_history', JSON.stringify(hist));
  inputEl.value = '';
  renderChatMessages();

  const box = document.getElementById('chatMessages');
  const typingDiv = document.createElement('div');
  typingDiv.className = 'msg-bubble bot typing-dots';
  typingDiv.textContent = 'Mochi está escribiendo...';
  box.appendChild(typingDiv);
  box.scrollTop = box.scrollHeight;
  btnSend.disabled = true;

  const s = getUserSettings();
  const habitsList = getHabitsConfig();
  const todayStr = getTodayStr();
  const doneIds = getHabitsLog()[todayStr] || [];
  const hechos = habitsList.filter(h => doneIds.includes(h.id)).map(h => h.label);
  const pendientes = habitsList.filter(h => !doneIds.includes(h.id)).map(h => h.label);
  const sesionHoy = document.getElementById('sessionBadge').textContent;
  const comodinesRestantes = Math.max(0, 2 - getWildcardData().usedDates.length);

  const systemPrompt = `Eres Mochi, un coach personal cercano, práctico y directo para ${s.userName}.
Contexto: ${s.coachContext}
Su sistema tiene 6 hábitos diarios (entreno, ~125g proteína, 5g creatina, pasos, superávit calórico y descanso), un Modo Express de 30 min para días con poco tiempo, un Modo Exámenes que reduce la semana a 2 entrenamientos (1 Full Body + 1 rodaje suave) sin gastar comodines y manteniendo los pasos, y 2 comodines al mes (máx. 1/semana).

CONTEXTO ACTUAL DE HOY (${todayStr}):
- Modo Exámenes activo: ${isExamMode ? 'SÍ (2 entrenos/semana sin gastar comodines)' : 'NO'}
- Sesión programada: ${sesionHoy}
- Comodines restantes este mes: ${comodinesRestantes}/2
- Hábitos cumplidos hoy (${hechos.length}/6): ${hechos.length ? hechos.join(', ') : 'Ninguno aún'}
- Hábitos pendientes hoy: ${pendientes.length ? pendientes.join(', ') : 'Todos cumplidos'}

Responde en español, con tono cercano, directo y enfocado en hipertrofia, sobrecarga progresiva y superávit calórico limpio.`;

  const recentTurns = hist.slice(-10).map(m => ({
    role: m.role === 'user' ? 'user' : 'model',
    parts: [{ text: m.text }]
  }));

  try {
    const reply = await callGeminiModels(apiKey, systemPrompt, recentTurns);
    hist.push({ role: 'model', text: reply });
    localStorage.setItem('david_mochi_chat_history', JSON.stringify(hist.slice(-30)));
  } catch (err) {
    hist.push({ role: 'model', text: `⚠️ No pude conectar con Gemini (${err.message}). Revisa tu clave en 🔑.` });
    localStorage.setItem('david_mochi_chat_history', JSON.stringify(hist));
  } finally {
    btnSend.disabled = false;
    renderChatMessages();
  }
}

function getHabitsLog() {
  return JSON.parse(localStorage.getItem('david_habits_log') || '{}');
}

function toggleHabit(dateStr, habitId) {
  const log = getHabitsLog();
  if (!log[dateStr]) log[dateStr] = [];
  const idx = log[dateStr].indexOf(habitId);
  if (idx === -1) log[dateStr].push(habitId);
  else log[dateStr].splice(idx, 1);

  localStorage.setItem('david_habits_log', JSON.stringify(log));
  renderTodayHabits();
  renderHabitMatrix();
  renderHabitRewards();
}

function renderTodayHabits() {
  const habitsList = getHabitsConfig();
  const todayStr = getTodayStr();
  const todayDone = getHabitsLog()[todayStr] || [];

  document.getElementById('todayHabitsCount').textContent = `${todayDone.length} / ${habitsList.length}`;
  document.getElementById('todayHabitsContainer').innerHTML = habitsList.map(h => {
    const isActive = todayDone.includes(h.id);
    return `
      <button type="button" class="habit-chip ${isActive ? 'active' : ''}" style="--chip-color: ${h.color}" onclick="toggleHabit('${todayStr}', '${h.id}')">
        <span class="dot-indicator" style="background-color: ${h.color}"></span>
        <span>${h.label}</span>
      </button>
    `;
  }).join('');
}

function changeHabitMonth(delta) {
  habitViewDate.setMonth(habitViewDate.getMonth() + delta);
  renderHabitMatrix();
  renderHabitRewards();
}

function renderHabitMatrix() {
  const habitsList = getHabitsConfig();
  const year = habitViewDate.getFullYear();
  const month = habitViewDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayStr = getTodayStr();
  const log = getHabitsLog();

  const monthName = habitViewDate.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
  document.getElementById('habitMonthLabel').textContent = `${monthName.charAt(0).toUpperCase() + monthName.slice(1)} · Toca un punto`;

  let headerCells = '';
  for (let d = 1; d <= 31; d++) headerCells += `<span>${d <= daysInMonth ? d : ''}</span>`;

  let html = `<div class="matrix-row"><div></div><div class="matrix-days-header">${headerCells}</div></div>`;

  habitsList.forEach(h => {
    let dotsHtml = '';
    for (let d = 1; d <= 31; d++) {
      if (d > daysInMonth) {
        dotsHtml += `<span class="dot-cell empty-day"></span>`;
      } else {
        const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const isDone = (log[dateKey] || []).includes(h.id);
        dotsHtml += `<button type="button" class="dot-cell ${dateKey === todayStr ? 'today-ring' : ''}" style="${isDone ? `background-color: ${h.color};` : ''}" onclick="toggleHabit('${dateKey}', '${h.id}')"></button>`;
      }
    }
    html += `<div class="matrix-row"><div class="matrix-label">${h.label}</div><div class="matrix-dots">${dotsHtml}</div></div>`;
  });

  document.getElementById('habitMatrix').innerHTML = html;
}

function getMonthHabitStats(year, month) {
  const log = getHabitsLog();
  const prefix = `${year}-${String(month + 1).padStart(2, '0')}-`;
  let totalPoints = 0;
  let topDays = 0;

  Object.keys(log).forEach(dateKey => {
    if (dateKey.startsWith(prefix)) {
      const count = log[dateKey].length;
      totalPoints += count;
      if (count >= 4) topDays++;
    }
  });
  return { totalPoints, topDays };
}

function getHabitRewardsStore() {
  const key = `habit_rewards_${habitViewDate.getFullYear()}_${habitViewDate.getMonth() + 1}`;
  let data = JSON.parse(localStorage.getItem(key) || 'null');
  if (!data) {
    data = JSON.parse(JSON.stringify(DEFAULT_HABIT_REWARDS));
    localStorage.setItem(key, JSON.stringify(data));
  }
  return { key, data };
}

function updateHabitRewardTitle(idx, newTitle) {
  const { key, data } = getHabitRewardsStore();
  data[idx].title = newTitle;
  localStorage.setItem(key, JSON.stringify(data));
}

function toggleClaimHabitReward(idx) {
  const { key, data } = getHabitRewardsStore();
  data[idx].claimed = !data[idx].claimed;
  localStorage.setItem(key, JSON.stringify(data));
  renderHabitRewards();
}

function renderHabitRewards() {
  const { totalPoints, topDays } = getMonthHabitStats(habitViewDate.getFullYear(), habitViewDate.getMonth());
  const { data: rewards } = getHabitRewardsStore();

  document.getElementById('habitStatsBadges').innerHTML = `
    <span class="stat-chip">⭐ ${totalPoints} pts</span>
    <span class="stat-chip">🔥 ${topDays} días top</span>
  `;

  document.getElementById('habitRewardsList').innerHTML = rewards.map((r, idx) => {
    const current = r.type === 'points' ? totalPoints : topDays;
    const pct = Math.min(100, Math.round((current / r.target) * 100));
    const isUnlocked = current >= r.target;
    const reqLabel = r.type === 'points' ? `${current} / ${r.target} puntos` : `${current} / ${r.target} días top`;

    return `
      <div class="reward-box ${isUnlocked ? 'unlocked' : ''} ${r.claimed ? 'claimed' : ''}">
        <div>
          <div class="reward-req">${reqLabel}</div>
          <input type="text" class="reward-input" value="${r.title}" onchange="updateHabitRewardTitle(${idx}, this.value)">
        </div>
        <div>
          <div class="reward-bar-bg" style="margin-bottom:0.45rem;"><div class="reward-bar-fill" style="width:${pct}%"></div></div>
          <button type="button" class="btn-claim" style="width:100%;" onclick="toggleClaimHabitReward(${idx})">
            ${r.claimed ? 'Canjeado ✓' : (isUnlocked ? '¡Desbloqueado! Canjear' : `Faltan ${r.target - current}`)}
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function getISOWeekKey(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return `${d.getUTCFullYear()}-W${Math.ceil((((d - yearStart) / 86400000) + 1) / 7)}`;
}

function getWildcardData() {
  const now = new Date();
  const monthKey = `${now.getFullYear()}-${now.getMonth() + 1}`;
  let data = JSON.parse(localStorage.getItem('david_wildcards_data') || 'null');
  if (!data || data.month !== monthKey) {
    data = { month: monthKey, usedDates: [] };
    localStorage.setItem('david_wildcards_data', JSON.stringify(data));
  }
  return data;
}

function renderWildcards() {
  const data = getWildcardData();
  const todayStr = getTodayStr();
  const currentWeek = getISOWeekKey(new Date());
  const remaining = Math.max(0, 2 - data.usedDates.length);
  const usedThisWeek = data.usedDates.filter(d => getISOWeekKey(new Date(d)) === currentWeek).length;
  const usedToday = data.usedDates.includes(todayStr);

  document.getElementById('wildcardCount').textContent = `${remaining} / 2`;
  const btn = document.getElementById('btnUseWildcard');
  const statusEl = document.getElementById('wildcardStatus');

  if (usedToday) {
    btn.textContent = "Comodín activo hoy ✓";
    btn.disabled = true;
    statusEl.textContent = `Usados esta semana: ${usedThisWeek}/1 · Hoy descansas sin culpa.`;
  } else if (remaining <= 0) {
    btn.textContent = "Sin comodines este mes";
    btn.disabled = true;
    statusEl.textContent = "Has agotado los 2 comodines del mes.";
  } else if (usedThisWeek >= 1) {
    btn.textContent = "Límite semanal (1/1)";
    btn.disabled = true;
    statusEl.textContent = "Ya usaste tu comodín de esta semana.";
  } else {
    btn.textContent = "Usar comodín hoy";
    btn.disabled = false;
    statusEl.textContent = isExamMode
      ? `🎓 Modo Exámenes activo: semana de 2 entrenos sin gastar comodines (${usedThisWeek}/1 usados).`
      : `Usados esta semana: ${usedThisWeek}/1 · Máx. 1 por semana.`;
  }
}

function useWildcard() {
  const data = getWildcardData();
  const todayStr = getTodayStr();
  const currentWeek = getISOWeekKey(new Date());
  const usedThisWeek = data.usedDates.filter(d => getISOWeekKey(new Date(d)) === currentWeek).length;
  if (data.usedDates.length < 2 && usedThisWeek < 1 && !data.usedDates.includes(todayStr)) {
    data.usedDates.push(todayStr);
    localStorage.setItem('david_wildcards_data', JSON.stringify(data));
    renderWildcards();
  }
}

function resetWildcards() {
  if (confirm("¿Reiniciar los 2 comodines del mes?")) {
    const now = new Date();
    localStorage.setItem('david_wildcards_data', JSON.stringify({ month: `${now.getFullYear()}-${now.getMonth() + 1}`, usedDates: [] }));
    renderWildcards();
  }
}

function getWeightGoals() {
  return JSON.parse(localStorage.getItem('david_weight_goals_list') || '[]');
}

function addCustomWeightGoal() {
  const kg = parseFloat(document.getElementById('newGoalKg').value);
  const reward = document.getElementById('newGoalReward').value.trim();
  if (!kg || !reward) return;

  const goals = getWeightGoals();
  goals.push({ kg, reward, done: false });
  localStorage.setItem('david_weight_goals_list', JSON.stringify(goals));

  document.getElementById('newGoalKg').value = '';
  document.getElementById('newGoalReward').value = '';
  renderWeightGoals();
}

function toggleWeightGoal(idx) {
  const goals = getWeightGoals();
  goals[idx].done = !goals[idx].done;
  localStorage.setItem('david_weight_goals_list', JSON.stringify(goals));
  renderWeightGoals();
}

function deleteWeightGoal(idx) {
  const goals = getWeightGoals();
  goals.splice(idx, 1);
  localStorage.setItem('david_weight_goals_list', JSON.stringify(goals));
  renderWeightGoals();
}

function renderWeightGoals() {
  const goals = getWeightGoals();
  const completedCount = goals.filter(g => g.done).length;
  document.getElementById('weightGoalsCounter').textContent = `${completedCount} / ${goals.length}`;

  if (goals.length === 0) {
    document.getElementById('weightRewardsList').innerHTML = `<p class="mini-note">Aún no has añadido objetivos por peso. Crea el primero arriba (ej. 72 kg, 73 kg, 74 kg).</p>`;
    return;
  }

  document.getElementById('weightRewardsList').innerHTML = goals.map((g, idx) => `
    <div class="w-goal-item ${g.done ? 'achieved' : ''}">
      <div class="w-goal-left" onclick="toggleWeightGoal(${idx})">
        <div class="w-goal-check">${g.done ? '✓' : ''}</div>
        <div class="w-goal-text"><span class="w-goal-kg">${g.kg} kg</span> → ${g.reward}</div>
      </div>
      <div style="display:flex; align-items:center; gap:0.45rem;">
        <span class="w-goal-status">${g.done ? 'Conseguido ✓' : 'Pendiente'}</span>
        <button type="button" class="del-btn" onclick="deleteWeightGoal(${idx})">✕</button>
      </div>
    </div>
  `).join('');
}

function addWeight() {
  const pesoVal = parseFloat(document.getElementById('weightInput').value);
  const grasaRaw = document.getElementById('fatInput').value.trim();
  const grasaVal = grasaRaw !== '' ? parseFloat(grasaRaw) : null;
  if (!pesoVal || pesoVal < 30 || pesoVal > 200) return;

  const list = JSON.parse(localStorage.getItem('david_weight_log') || '[]');
  const fecha = new Date().toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit' });
  list.push({ fecha, peso: pesoVal, grasa: grasaVal });
  localStorage.setItem('david_weight_log', JSON.stringify(list));

  document.getElementById('weightInput').value = '';
  document.getElementById('fatInput').value = '';
  renderChart();
}

function deleteWeight(idx) {
  const list = JSON.parse(localStorage.getItem('david_weight_log') || '[]');
  list.splice(idx, 1);
  localStorage.setItem('david_weight_log', JSON.stringify(list));
  renderChart();
}

function renderChart() {
  const list = JSON.parse(localStorage.getItem('david_weight_log') || '[]');
  const targetKg = getUserSettings().targetKg;
  const listEl = document.getElementById('weightList');

  listEl.innerHTML = list.slice().reverse().map((item, i) => {
    const realIdx = list.length - 1 - i;
    const fatBadge = (item.grasa !== null && item.grasa !== undefined) ? `<span class="fat-tag">${item.grasa.toFixed(1)} % grasa</span>` : '';
    return `<div class="weight-row">
      <span>${item.fecha}</span>
      <div class="weight-metrics"><strong>${item.peso.toFixed(1)} kg</strong>${fatBadge}</div>
      <button type="button" class="del-btn" onclick="deleteWeight(${realIdx})">Borrar</button>
    </div>`;
  }).join('');

  const canvas = document.getElementById('weightChart');
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (list.length < 2) {
    ctx.fillStyle = '#64748B';
    ctx.font = '14px Plus Jakarta Sans, system-ui';
    ctx.textAlign = 'left';
    ctx.fillText('Añade al menos 2 registros para dibujar la gráfica.', 24, 120);
    return;
  }

  const padL = 52, padR = 20, padT = 20, padB = 44;
  const w = canvas.width - padL - padR;
  const h = canvas.height - padT - padB;
  const getX = i => padL + (i / (list.length - 1)) * w;
  const getY = val => padT + h - ((val - 0) / 120) * h;

  ctx.strokeStyle = '#1E293B';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(padL, padT, w, h);

  ctx.font = '500 11px Plus Jakarta Sans, system-ui';
  ctx.fillStyle = '#1E293B';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';

  for (let v = 0; v <= 120; v += 20) {
    const y = getY(v);
    ctx.beginPath();
    ctx.moveTo(padL - 5, y);
    ctx.lineTo(padL, y);
    ctx.stroke();
    ctx.fillText(v, padL - 9, y);
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  const step = Math.ceil(list.length / 7);
  list.forEach((d, i) => {
    if (i % step === 0 || i === list.length - 1) {
      const x = getX(i);
      ctx.beginPath();
      ctx.moveTo(x, padT + h);
      ctx.lineTo(x, padT + h + 5);
      ctx.stroke();
      ctx.fillText(d.fecha, x, padT + h + 8);
    }
  });

  ctx.strokeStyle = 'rgba(46, 125, 91, 0.55)';
  ctx.lineWidth = 1.2;
  ctx.setLineDash([5, 5]);
  ctx.beginPath();
  ctx.moveTo(padL, getY(targetKg));
  ctx.lineTo(padL + w, getY(targetKg));
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = '#2B4C7E';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  list.forEach((d, i) => {
    const x = getX(i), y = getY(d.peso);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  const grasasValidas = list.map((d, i) => ({ idx: i, val: d.grasa })).filter(item => item.val !== null && item.val !== undefined);
  if (grasasValidas.length >= 2) {
    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    grasasValidas.forEach((g, k) => {
      const x = getX(g.idx), y = getY(g.val);
      if (k === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
  }
}

// ==========================================
// 10. CALENDARIO SEMANAL CON AUTO-ENCAJE IA
// ==========================================
const CAL_START_HOUR = 7;
const CAL_END_HOUR = 23;
const CAL_PX_PER_HOUR = 52;
const SCHEDULE_ALGO_VERSION = 'david_v1_exam_steps';
let aiScheduleDebounceTimer = null;

function getWeekCalendarEvents() {
  return JSON.parse(localStorage.getItem('david_week_calendar_events') || '{}');
}

function saveWeekCalendarEvents(eventsObj) {
  localStorage.setItem('david_week_calendar_events', JSON.stringify(eventsObj));
}

function getAutoWorkoutsStore() {
  return JSON.parse(localStorage.getItem('david_auto_workouts') || '{}');
}

function parseTimeToHours(timeStr) {
  const [hh, mm] = (timeStr || '09:00').split(':').map(Number);
  return (isNaN(hh) ? 9 : hh) + ((isNaN(mm) ? 0 : mm) / 60);
}

function formatHoursToTime(decHours) {
  const clamped = Math.max(CAL_START_HOUR, Math.min(CAL_END_HOUR, decHours));
  const totalMins = Math.round(clamped * 60);
  const hh = Math.floor(totalMins / 60);
  const mm = totalMins % 60;
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

function addCalendarEvent() {
  const daySelect = document.getElementById('calDaySelect');
  const catSelect = document.getElementById('calCategorySelect');
  const startInput = document.getElementById('calStartTime');
  const endInput = document.getElementById('calEndTime');
  const titleInput = document.getElementById('calEventTitle');

  const dayId = daySelect ? parseInt(daySelect.value, 10) : 1;
  const category = catSelect ? catSelect.value : 'clase';
  const start = (startInput && startInput.value) || '09:00';
  const end = (endInput && endInput.value) || '11:00';
  const title = titleInput ? titleInput.value.trim() : '';

  if (!title) return;
  if (parseTimeToHours(end) <= parseTimeToHours(start)) {
    alert("La hora de fin debe ser posterior a la hora de inicio.");
    return;
  }

  const store = getWeekCalendarEvents();
  if (!store[dayId]) store[dayId] = [];

  store[dayId].push({ start, end, title, category });
  store[dayId].sort((a, b) => a.start.localeCompare(b.start));

  saveWeekCalendarEvents(store);
  if (titleInput) titleInput.value = '';
  recalculateAutoWorkouts(true);
}

function deleteCalendarEvent(dayId, idx) {
  const store = getWeekCalendarEvents();
  if (!store[dayId] || !store[dayId][idx]) return;
  const ev = store[dayId][idx];
  if (!confirm(`¿Quitar "${ev.title}" (${ev.start}-${ev.end})?`)) return;
  store[dayId].splice(idx, 1);
  saveWeekCalendarEvents(store);
  recalculateAutoWorkouts(true);
}

function clearWeekEvents() {
  if (confirm("¿Borrar todos los bloques ocupados de la semana?")) {
    localStorage.removeItem('david_week_calendar_events');
    localStorage.removeItem('david_last_schedule_note');
    recalculateAutoWorkouts(false);
  }
}

function findFreeSlotsForDay(events, minDurationHours, customBuffer = 0.25, customStart = 8.0, customEnd = 22.0) {
  const busy = (events || [])
    .map(e => ({
      start: Math.max(customStart, parseTimeToHours(e.start) - customBuffer),
      end: Math.min(customEnd, parseTimeToHours(e.end) + customBuffer)
    }))
    .filter(b => b.end > b.start)
    .sort((a, b) => a.start - b.start);

  const merged = [];
  busy.forEach(b => {
    if (!merged.length || b.start > merged[merged.length - 1].end) {
      merged.push({ ...b });
    } else {
      merged[merged.length - 1].end = Math.max(merged[merged.length - 1].end, b.end);
    }
  });

  const free = [];
  let cursor = customStart;
  merged.forEach(b => {
    if (b.start - cursor >= minDurationHours - 0.001) {
      free.push({ start: cursor, end: b.start });
    }
    cursor = Math.max(cursor, b.end);
  });
  if (customEnd - cursor >= minDurationHours - 0.001) {
    free.push({ start: cursor, end: customEnd });
  }
  return free;
}

function scoreFreeSlotForActivity(slot, durationHours, dayEvents, activityType) {
  const step = 0.25;
  let bestStart = slot.start;
  let bestScore = -9999;

  const maxStart = Math.max(slot.start, slot.end - durationHours);
  for (let t = slot.start; t <= maxStart + 0.001; t += step) {
    const startCandidate = Math.min(t, maxStart);
    let score = 100;
    const mid = startCandidate + durationHours / 2;

    if (mid >= 13.5 && mid <= 15.0) score -= 50;
    if (mid >= 20.75 && mid <= 22.0) score -= 35;

    if (activityType === 'gym') {
      if ((startCandidate >= 9.0 && startCandidate <= 12.0) || (startCandidate >= 17.0 && startCandidate <= 19.0)) {
        score += 20;
      }
      if (slot.end - slot.start >= durationHours + 0.5) score += 10;
    } else if (activityType === 'run') {
      if ((startCandidate >= 8.5 && startCandidate <= 11.5) || (startCandidate >= 17.5 && startCandidate <= 19.5)) {
        score += 22;
      }
    } else if (activityType === 'walk') {
      if (startCandidate >= 8.5 && startCandidate <= 12.5) score += 35;
      else if (startCandidate >= 16.0 && startCandidate <= 19.5) score += 22;
      else if (startCandidate < 13.5) score += 15;

      const hasAfternoonBusy = dayEvents.some(ev => {
        const evStart = parseTimeToHours(ev.start);
        const evDur = parseTimeToHours(ev.end) - evStart;
        return evDur >= 1.5 && evStart >= 14.0;
      });
      if (hasAfternoonBusy && startCandidate < 13.0) {
        score += 20;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestStart = startCandidate;
    }
  }

  return { start: bestStart, score: bestScore };
}

function getDayBusyHours(events) {
  return (events || []).reduce((acc, ev) => {
    return acc + Math.max(0, parseTimeToHours(ev.end) - parseTimeToHours(ev.start));
  }, 0);
}

// Reparte 120 min (2h) de pasos espaciados priorizando mañana; si el día es corto/troceado, ajusta a los huecos reales
function scheduleSplitWalkBlocksForDay(dayEvents) {
  const TARGET_MINS = 120;
  const idealBlockHours = 40 / 60;
  const gapOptions = [2.25, 1.75, 1.25];

  for (const minGap of gapOptions) {
    const tempEvents = [...dayEvents];
    const placedBlocks = [];

    for (let i = 0; i < 3; i++) {
      const freeSlots = findFreeSlotsForDay(tempEvents, idealBlockHours, 0.25, 8.0, 21.5);
      if (!freeSlots.length) break;

      let bestChoice = null;
      freeSlots.forEach(slot => {
        const scored = scoreFreeSlotForActivity(slot, idealBlockHours, dayEvents, 'walk');
        if (!bestChoice || scored.score > bestChoice.score) {
          bestChoice = scored;
        }
      });

      const startH = bestChoice.start;
      const endH = startH + idealBlockHours;
      placedBlocks.push({
        start: formatHoursToTime(startH),
        end: formatHoursToTime(endH),
        title: '🚶‍♀️ Paseo (40m)',
        category: 'paseo'
      });

      tempEvents.push({
        start: formatHoursToTime(Math.max(7.0, startH - minGap)),
        end: formatHoursToTime(Math.min(23.0, endH + minGap))
      });
    }

    if (placedBlocks.length === 3) {
      return placedBlocks.sort((a, b) => a.start.localeCompare(b.start));
    }
  }

  let rawFree = findFreeSlotsForDay(dayEvents, 10 / 60, 10 / 60, 8.0, 22.0);
  let totalAvailMins = rawFree.reduce((sum, s) => sum + Math.floor((s.end - s.start) * 60), 0);

  if (totalAvailMins < TARGET_MINS) {
    rawFree = findFreeSlotsForDay(dayEvents, 10 / 60, 0, CAL_START_HOUR, CAL_END_HOUR);
    totalAvailMins = rawFree.reduce((sum, s) => sum + Math.floor((s.end - s.start) * 60), 0);
  }

  if (!rawFree.length || totalAvailMins <= 0) return [];

  const avgSlotMins = totalAvailMins / rawFree.length;
  let desiredCount = 3;
  if (avgSlotMins < 40) {
    desiredCount = Math.min(10, Math.max(rawFree.length, Math.ceil(TARGET_MINS / Math.max(12, avgSlotMins))));
  }

  const effectiveTarget = Math.min(TARGET_MINS, totalAvailMins);
  const slotCapacities = rawFree.map(s => ({
    start: s.start,
    end: s.end,
    capMins: Math.floor((s.end - s.start) * 60),
    assignedMins: 0
  }));

  let remaining = effectiveTarget;
  while (remaining > 0) {
    let progressed = false;
    for (const sc of slotCapacities) {
      if (remaining <= 0) break;
      const room = sc.capMins - sc.assignedMins;
      if (room > 0) {
        const chunk = Math.min(remaining, room, Math.max(1, Math.ceil(effectiveTarget / desiredCount)));
        sc.assignedMins += chunk;
        remaining -= chunk;
        progressed = true;
      }
    }
    if (!progressed) break;
  }

  const adaptiveBlocks = [];
  slotCapacities.forEach(sc => {
    if (sc.assignedMins < 10) return;

    const pieces = Math.max(1, Math.min(
      Math.floor(sc.assignedMins / 10),
      Math.round((sc.assignedMins / effectiveTarget) * desiredCount)
    ));

    const basePieceMins = Math.floor(sc.assignedMins / pieces);
    let extraMins = sc.assignedMins % pieces;
    const totalWindowMins = sc.capMins;
    const gapBetweenPieces = pieces > 1
      ? Math.max(0, Math.floor((totalWindowMins - sc.assignedMins) / (pieces - 1)))
      : 0;

    let cursorMins = Math.round(sc.start * 60);
    for (let p = 0; p < pieces; p++) {
      const durMins = basePieceMins + (extraMins > 0 ? 1 : 0);
      if (extraMins > 0) extraMins--;
      if (durMins < 8) continue;

      const startH = cursorMins / 60;
      const endH = (cursorMins + durMins) / 60;
      adaptiveBlocks.push({
        start: formatHoursToTime(startH),
        end: formatHoursToTime(endH),
        title: `🚶‍♀️ Paseo (${durMins}m)`,
        category: 'paseo'
      });

      cursorMins += durMins + gapBetweenPieces;
    }
  });

  return adaptiveBlocks.sort((a, b) => a.start.localeCompare(b.start));
}

function recalculateAutoWorkouts(triggerAI = false) {
  const store = getWeekCalendarEvents();

  // En Modo Exámenes: 2 entrenos semanales (1 Full Body PPL + 1 Carrera suave) sin gastar comodines y manteniendo pasos
  const sessionsToPlace = isExamMode
    ? [
        { id: 'exam_gym', type: 'gym', label: '💪 Full Body PPL', preferredDays: [3, 1, 5, 2, 4, 6, 0], duration: 1.0 },
        { id: 'exam_run', type: 'run', label: '🏃 Carrera Suave', preferredDays: [6, 0, 4, 2, 1, 3, 5], duration: 0.75 }
      ]
    : [
        { id: 'gym1', type: 'gym', label: '💪 Push', preferredDays: [1, 2, 3, 4, 5, 6, 0], duration: 1.0 },
        { id: 'gym2', type: 'gym', label: '💪 Pull', preferredDays: [3, 4, 2, 5, 1, 6, 0], duration: 1.0 },
        { id: 'gym3', type: 'gym', label: '💪 Legs', preferredDays: [5, 6, 4, 2, 3, 1, 0], duration: 1.0 },
        { id: 'run1', type: 'run', label: '🏃 Carrera Suave', preferredDays: [6, 0, 4, 2, 1, 3, 5], duration: 0.75 }
      ];

  const assignedByDay = { 0: [], 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] };
  const usedWorkoutDays = new Set();

  sessionsToPlace.forEach(sess => {
    let placed = false;

    for (const d of sess.preferredDays) {
      if (usedWorkoutDays.has(d)) continue;
      const dayEvents = store[d] || [];
      const busyHours = getDayBusyHours(dayEvents);

      if (busyHours >= 7.5 && d === sess.preferredDays[0]) continue;

      let finalDur = sess.duration;
      let expressTag = '';
      let freeSlots = findFreeSlotsForDay(dayEvents, finalDur);

      if ((!freeSlots.length || busyHours >= 5.5) && sess.type === 'gym') {
        const shortSlots = findFreeSlotsForDay(dayEvents, 0.75);
        if (shortSlots.length) {
          freeSlots = shortSlots;
          finalDur = 0.75;
          expressTag = ' (Express)';
        }
      }

      if (freeSlots.length) {
        let bestChoice = null;
        freeSlots.forEach(slot => {
          const candidate = scoreFreeSlotForActivity(slot, finalDur, dayEvents, sess.type);
          if (!bestChoice || candidate.score > bestChoice.score) {
            bestChoice = candidate;
          }
        });

        assignedByDay[d].push({
          start: formatHoursToTime(bestChoice.start),
          end: formatHoursToTime(bestChoice.start + finalDur),
          title: `${sess.label}${expressTag}`,
          category: 'entreno'
        });
        usedWorkoutDays.add(d);
        placed = true;
        break;
      }
    }

    if (!placed) {
      const fallbackDay = sess.preferredDays[0];
      assignedByDay[fallbackDay].push({
        start: '19:30',
        end: '20:15',
        title: `${sess.label} (Express)`,
        category: 'entreno'
      });
      usedWorkoutDays.add(fallbackDay);
    }
  });

  // Días sin entreno principal: bloques de paseo espaciados que suman el objetivo de pasos (también en Modo Exámenes)
  CAL_DAYS_ORDER.forEach(d => {
    if (usedWorkoutDays.has(d.id)) return;
    const dayEvents = store[d.id] || [];
    assignedByDay[d.id] = scheduleSplitWalkBlocksForDay(dayEvents);
  });

  localStorage.setItem('david_auto_workouts', JSON.stringify(assignedByDay));
  localStorage.setItem('david_schedule_algo_version', `${SCHEDULE_ALGO_VERSION}_${isExamMode ? 'exam' : 'normal'}`);
  renderWeeklyCalendar();

  if (triggerAI) {
    clearTimeout(aiScheduleDebounceTimer);
    aiScheduleDebounceTimer = setTimeout(() => {
      refineScheduleWithMochiBackground();
    }, 1200);
  }
}

async function refineScheduleWithMochiBackground() {
  const apiKey = (localStorage.getItem('david_gemini_api_key') || '').trim();
  const resultEl = document.getElementById('bestSlotResult');
  if (!apiKey || !resultEl) return;

  const store = getWeekCalendarEvents();
  const autoWorkouts = getAutoWorkoutsStore();
  const s = getUserSettings();

  const totalBloques = Object.values(store).reduce((acc, arr) => acc + arr.length, 0);
  if (totalBloques === 0) return;

  const resumen = CAL_DAYS_ORDER.map(d => {
    const ocupados = (store[d.id] || []).map(e => `${e.start}-${e.end} ${e.title}`);
    const entrenos = (autoWorkouts[d.id] || []).map(e => `${e.start}-${e.end} ${e.title}`);
    return `- ${d.full}: Ocupado: ${ocupados.length ? ocupados.join(', ') : 'nada'} | Planificado: ${entrenos.length ? entrenos.join(', ') : 'descanso'}`;
  }).join('\n');

  const prompt = `Revisa el encaje semanal de ${s.userName} (${s.coachContext}, ${isExamMode ? 'Modo Exámenes: 2 entrenos/semana sin gastar comodines y pasos mantenidos' : 'semana habitual'}):

${resumen}

Dame 2 consejos brevísimos (máximo 3 líneas en total) sobre cómo encajar entreno, pasos, comidas y superávit calórico.`;

  try {
    const reply = await callGeminiModels(
      apiKey,
      "Eres Mochi, coach práctica enfocada en hipertrofia, superávit calórico limpio y adherencia.",
      [{ role: "user", parts: [{ text: prompt }] }]
    );
    localStorage.setItem('david_last_schedule_note', reply);
    renderWeeklyCalendar();
  } catch (e) {
    // Mantiene el encaje local
  }
}

function renderWeeklyCalendar() {
  const gridEl = document.getElementById('weekScheduleGrid');
  const resultEl = document.getElementById('bestSlotResult');
  if (!gridEl) return;

  const store = getWeekCalendarEvents();
  const autoWorkouts = getAutoWorkoutsStore();
  const savedAlgoVer = localStorage.getItem('david_schedule_algo_version');
  const expectedVer = `${SCHEDULE_ALGO_VERSION}_${isExamMode ? 'exam' : 'normal'}`;

  if (!Object.keys(autoWorkouts).length || savedAlgoVer !== expectedVer) {
    recalculateAutoWorkouts(false);
    return;
  }

  const todayDay = new Date().getDay();
  const totalHours = CAL_END_HOUR - CAL_START_HOUR;
  const totalHeight = totalHours * CAL_PX_PER_HOUR;

  const headerHtml = `
    <div class="week-grid-header">
      <div class="week-grid-corner"></div>
      ${CAL_DAYS_ORDER.map(d => `
        <div class="week-day-col-header ${d.id === todayDay ? 'is-today' : ''}">${d.short}</div>
      `).join('')}
    </div>
  `;

  let hoursAxisHtml = `<div class="week-hours-axis" style="height:${totalHeight}px;">`;
  for (let h = CAL_START_HOUR; h <= CAL_END_HOUR; h++) {
    const topPx = (h - CAL_START_HOUR) * CAL_PX_PER_HOUR;
    const label = `${String(h).padStart(2, '0')}:00`;
    hoursAxisHtml += `<div class="week-hour-label" style="position:absolute; top:${topPx}px; left:0; right:0;">${label}</div>`;
  }
  hoursAxisHtml += `</div>`;

  const dayColumnsHtml = CAL_DAYS_ORDER.map(d => {
    const userEvents = (store[d.id] || []).map((ev, idx) => ({ ...ev, idx, isAuto: false }));
    const autoEvents = (autoWorkouts[d.id] || []).map(ev => ({ ...ev, isAuto: true }));
    const allEvents = [...userEvents, ...autoEvents];

    const blocksHtml = allEvents.map(ev => {
      const startH = Math.max(CAL_START_HOUR, parseTimeToHours(ev.start));
      const endH = Math.min(CAL_END_HOUR, parseTimeToHours(ev.end));
      const durationH = Math.max(0.2, endH - startH);
      const topPx = (startH - CAL_START_HOUR) * CAL_PX_PER_HOUR;
      const heightPx = Math.max(24, durationH * CAL_PX_PER_HOUR - 2);
      const catClass = `cat-${ev.category || 'clase'}`;
      const clickAttr = ev.isAuto ? '' : `onclick="deleteCalendarEvent(${d.id}, ${ev.idx})"`;
      const titleAttr = ev.isAuto
        ? `${ev.start}-${ev.end} · ${ev.title} (Asignado automáticamente)`
        : `${ev.start}-${ev.end} · ${ev.title} (Toca para borrar)`;

      return `
        <div 
          class="cal-block ${catClass}" 
          style="top:${topPx}px; height:${heightPx}px;" 
          title="${titleAttr}"
          ${clickAttr}>
          <span class="cal-block-time">${ev.start}–${ev.end}</span>
          <span class="cal-block-title">${ev.title}</span>
        </div>
      `;
    }).join('');

    return `
      <div class="week-day-column" style="height:${totalHeight}px; --hour-px:${CAL_PX_PER_HOUR}px;">
        ${blocksHtml}
      </div>
    `;
  }).join('');

  gridEl.innerHTML = `${headerHtml}<div class="week-grid-body">${hoursAxisHtml}${dayColumnsHtml}</div>`;

  if (resultEl) {
    const resumenDias = CAL_DAYS_ORDER
      .filter(d => (autoWorkouts[d.id] || []).length > 0)
      .map(d => {
        const s = autoWorkouts[d.id].map(x => `${x.title} (${x.start})`).join(', ');
        return `<strong>${d.short}:</strong> ${s}`;
      })
      .join(' · ');

    const bannerTitle = isExamMode
      ? '🎓 Modo Exámenes activo · 2 entrenos/semana (comodines a salvo · pasos intactos)'
      : '⚡ Encaje automático actualizado';
    const aiNote = localStorage.getItem('david_last_schedule_note');
    resultEl.innerHTML = `
      <div class="best-slot-title">${bannerTitle}</div>
      <div>${resumenDias}</div>
      ${aiNote ? `<div style="margin-top:0.45rem; padding-top:0.45rem; border-top:1px dashed #B6DEC9;">${formatMarkdownBasic(aiNote)}</div>` : ''}
    `;
  }
}

function exportData() {
  const backup = {
    user_settings: getUserSettings(),
    custom_routine_store: getRoutineStore(),
    david_exam_mode: localStorage.getItem('david_exam_mode'),
    wildcards_data: getWildcardData(),
    habits_log: getHabitsLog(),
    weight_log: JSON.parse(localStorage.getItem('david_weight_log') || '[]'),
    weight_goals_list: getWeightGoals(),
    david_week_calendar_events: getWeekCalendarEvents(),
    mochi_chat_history: getChatHistory()
  };
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `plan-david-backup-${getTodayStr()}.json`;
  a.click();
}

function importData(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const data = JSON.parse(e.target.result);
      if (data.user_settings) localStorage.setItem('david_user_settings', JSON.stringify(data.user_settings));
      if (data.custom_routine_store) localStorage.setItem('david_custom_routine_store', JSON.stringify(data.custom_routine_store));
      if (data.david_exam_mode !== undefined) {
        localStorage.setItem('david_exam_mode', data.david_exam_mode);
        isExamMode = data.david_exam_mode === 'true';
      }
      if (data.wildcards_data) localStorage.setItem('david_wildcards_data', JSON.stringify(data.wildcards_data));
      if (data.habits_log) localStorage.setItem('david_habits_log', JSON.stringify(data.habits_log));
      if (data.weight_log) localStorage.setItem('david_weight_log', JSON.stringify(data.weight_log));
      if (data.weight_goals_list) localStorage.setItem('david_weight_goals_list', JSON.stringify(data.weight_goals_list));
      if (data.david_week_calendar_events) localStorage.setItem('david_week_calendar_events', JSON.stringify(data.david_week_calendar_events));
      if (data.mochi_chat_history) localStorage.setItem('david_mochi_chat_history', JSON.stringify(data.mochi_chat_history));
      init();
      alert("Copia de seguridad restaurada.");
    } catch (err) {
      alert("El archivo no es válido.");
    }
  };
  reader.readAsText(file);
}

async function forceAppUpdate() {
  try {
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map(k => caches.delete(k)));
    }
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map(r => r.unregister()));
    }
  } finally {
    window.location.reload(true);
  }
}

init();