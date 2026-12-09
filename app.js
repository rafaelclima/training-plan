// training-plan — interatividade do quadro semanal
// Fonte de verdade do conteúdo: index.html
// Aqui só comportamento: progresso, semana e persistência local.

const STORAGE_KEY = "training-plan-v1";

const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const weekInput = document.getElementById("weekInput");
const resetBtn = document.getElementById("resetBtn");
const printBtn = document.getElementById("printBtn");
const boxes = Array.from(document.querySelectorAll('input[type="checkbox"][data-key]'));

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { checks: {}, week: "" };
    return JSON.parse(raw);
  } catch {
    return { checks: {}, week: "" };
  }
}

function save(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getState() {
  const checks = {};
  for (const b of boxes) checks[b.dataset.key] = b.checked;
  return { checks, week: weekInput.value || "" };
}

function updateProgress() {
  const total = boxes.length || 8;
  const done = boxes.filter((b) => b.checked).length;
  progressText.textContent = `${done}/${total} concluídos`;
  progressFill.style.width = `${total ? Math.round((done / total) * 100) : 0}%`;
  boxes.forEach((b) => {
    const label = b.closest("label");
    if (label) label.classList.toggle("done", b.checked);
  });
}

function init() {
  const state = load();
  for (const b of boxes) {
    if (state.checks[b.dataset.key]) b.checked = true;
    b.addEventListener("change", () => {
      updateProgress();
      save(getState());
    });
  }
  if (state.week) weekInput.value = state.week;
  weekInput.addEventListener("input", () => save(getState()));
  resetBtn.addEventListener("click", () => {
    if (!confirm("Zerar todos os checks da semana?")) return;
    boxes.forEach((b) => (b.checked = false));
    updateProgress();
    save(getState());
  });
  printBtn.addEventListener("click", () => window.print());
  updateProgress();
}

document.addEventListener("DOMContentLoaded", init);
