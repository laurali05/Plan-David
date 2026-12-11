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

let habitViewDate = new Date();
let isExpressMode = false;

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
  renderSession();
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
  document.getElementById('view-progreso').classList.toggle('hidden', tab !== 'progreso');
  document.getElementById('view-premios').classList.toggle('hidden', tab !== 'premios');

  if (tab === 'progreso') {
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

function renderSession() {
  const dia = parseInt(document.getElementById('daySelector').value);
  const routines = getRoutineStore();
  const plan = routines[dia];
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

  // Guardamos el índice real para que al borrar o marcar ⚡ no falle en Modo Express
  const bloquesConIndice = plan.bloques.map((b, realIdx) => ({ ...b, realIdx }));
  const bloquesMostrar = (plan.esGym && isExpressMode)
    ? bloquesConIndice.filter(b => b.express)
    : bloquesConIndice;

  const expressBanner = (plan.esGym && isExpressMode)
    ? `<div style="background:var(--accent-soft); color:var(--accent); padding:0.65rem 0.9rem; border-radius:12px; font-size:0.78rem; font-weight:700; margin-bottom:0.75rem;">
         ⚡ Selección clave activa: haz 3 series efectivas por ejercicio con 90s-2m de descanso. Toca ⚡ en modo normal para elegir qué ejercicios entran aquí.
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
        ${plan.esGym ? `
          <button type="button"
            onclick="toggleExerciseExpress(${dia}, ${b.realIdx})"
            title="${b.express ? 'Incluido en Modo Express' : 'Añadir a Modo Express'}"
            style="border:1px solid var(--border); background:${b.express ? 'var(--accent-soft)' : 'transparent'}; color:${b.express ? 'var(--accent)' : 'var(--text-muted)'}; border-radius:8px; width:28px; height:28px; font-size:0.8rem; cursor:pointer; opacity:${b.express ? '1' : '0.45'};">
            ⚡
          </button>
        ` : ''}
        <button type="button" class="del-btn" onclick="deleteExerciseFromDay(${dia}, ${b.realIdx})" title="Eliminar">✕</button>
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
}

function deleteExerciseFromDay(dia, idx) {
  const routines = getRoutineStore();
  routines[dia].bloques.splice(idx, 1);
  localStorage.setItem('david_custom_routine_store', JSON.stringify(routines));
  renderSession();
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
  const key = (input ? input.value : '').trim();
  if (!key) {
    alert("Pega primero tu clave de Google AI Studio (empieza por AIza).");
    return;
  }
  localStorage.setItem('david_gemini_api_key', key);
  if (input) input.value = key;
  document.getElementById('apiKeyBox').classList.add('hidden');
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
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(url, {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemPrompt }] },
          contents: contentsArray,
          generationConfig: { temperature: 0.75, maxOutputTokens: 2048 }
        })
      });

      clearTimeout(timeoutId);
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error?.message || `Error HTTP ${res.status}`);

      const replyText = data?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('').trim();
      if (replyText) return replyText;
      throw new Error("El modelo devolvió una respuesta vacía.");
    } catch (err) {
      clearTimeout(timeoutId);
      lastError = err.name === 'AbortError' ? new Error(`Tiempo agotado con ${model}.`) : err;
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
Su sistema tiene 6 hábitos diarios (entreno, ~125g proteína, 5g creatina, pasos, superávit calórico y descanso), un Modo Express de 30 min para días con poco tiempo y 2 comodines al mes (máx. 1/semana).

CONTEXTO ACTUAL DE HOY (${todayStr}):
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
    statusEl.textContent = `Usados esta semana: ${usedThisWeek}/1 · Máx. 1 por semana.`;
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

function exportData() {
  const backup = {
    user_settings: getUserSettings(),
    custom_routine_store: getRoutineStore(),
    wildcards_data: getWildcardData(),
    habits_log: getHabitsLog(),
    weight_log: JSON.parse(localStorage.getItem('david_weight_log') || '[]'),
    weight_goals_list: getWeightGoals(),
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
      if (data.wildcards_data) localStorage.setItem('david_wildcards_data', JSON.stringify(data.wildcards_data));
      if (data.habits_log) localStorage.setItem('david_habits_log', JSON.stringify(data.habits_log));
      if (data.weight_log) localStorage.setItem('david_weight_log', JSON.stringify(data.weight_log));
      if (data.weight_goals_list) localStorage.setItem('david_weight_goals_list', JSON.stringify(data.weight_goals_list));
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