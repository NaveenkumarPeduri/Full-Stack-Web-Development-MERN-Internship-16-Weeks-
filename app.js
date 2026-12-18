export const STORAGE_KEY = 'study_planner_tasks_v1';
const THEME_KEY = 'study_planner_theme_v1';
const VALID_PRIORITIES = new Set(['high', 'medium', 'low']);

// --- Pure Functions (Testable without DOM) ---
export function filterTasks(taskArray, filterType, searchQuery = '') {
  const query = searchQuery.trim().toLowerCase();
  return taskArray.filter(task => {
    if (filterType === 'open' && task.done) return false;
    if (filterType === 'completed' && !task.done) return false;
    if (query && !task.title.toLowerCase().includes(query)) return false;
    return true;
  });
}

export function validateTaskRecords(parsed) {
  if (!Array.isArray(parsed)) {
    throw new Error('Stored data is not an array');
  }
  return parsed
    .filter(item => item && typeof item === 'object' && typeof item.title === 'string' && item.title.trim() !== '')
    .map(item => ({
      id: typeof item.id === 'string' && item.id.trim() !== '' ? item.id : crypto.randomUUID(),
      title: item.title.trim(),
      done: Boolean(item.done),
      priority: VALID_PRIORITIES.has(item.priority) ? item.priority : 'medium'
    }));
}

// --- Storage Helpers ---
function loadTasksFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return validateTaskRecords(JSON.parse(raw));
  } catch (err) {
    console.warn('Invalid stored task data; resetting to empty list:', err);
    return [];
  }
}

function saveTasksToStorage(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function getWeatherIcon(condition, temp) {
  const text = condition.toLowerCase();
  if (temp <= 5 || text.includes('chilly') || text.includes('cold')) return '❄️';
  if (text.includes('rain') || text.includes('storm')) return '🌧️';
  if (text.includes('cloud')) return '⛅';
  return '☀️';
}

// --- Browser UI Controller ---
function initApp() {
  const taskList = document.querySelector('#task-list');
  if (!taskList) return; // Safe exit when imported by test.html

  const themeToggle = document.querySelector('#theme-toggle');
  const citySelect = document.querySelector('#city-select');
  const retryBtn = document.querySelector('#retry-btn');
  const weatherBox = document.querySelector('#weather-box');
  const taskForm = document.querySelector('#task-form');
  const taskInput = document.querySelector('#task-input');
  const prioritySelect = document.querySelector('#priority-select');
  const searchInput = document.querySelector('#search-input');
  const emptyMsg = document.querySelector('#empty-msg');
  const taskStats = document.querySelector('#task-stats');
  const progressPct = document.querySelector('#progress-pct');
  const progressFill = document.querySelector('#progress-fill');
  const clearCompletedBtn = document.querySelector('#clear-completed-btn');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const toast = document.querySelector('#toast');
  const toastMsg = document.querySelector('#toast-msg');
  const toastUndo = document.querySelector('#toast-undo');

  let tasks = loadTasksFromStorage();
  let currentFilter = 'all';
  let currentAbortController = null;
  let toastTimer = null;
  let lastDeleted = null;

  // Theme initialization
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    themeToggle.textContent = theme === 'dark' ? '☀️ Light' : '🌙 Dark';
    localStorage.setItem(THEME_KEY, theme);
  }
  applyTheme(localStorage.getItem(THEME_KEY) || 'light');

  themeToggle.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });

  // Toast helper
  function showToast(message, undoHandler = null) {
    clearTimeout(toastTimer);
    toastMsg.textContent = message;
    toastUndo.hidden = !undoHandler;
    toastUndo.onclick = undoHandler
      ? () => {
          undoHandler();
          toast.classList.remove('show');
        }
      : null;
    toast.classList.add('show');
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3500);
  }

  // Weather loader
  async function loadWeather(fixtureUrl) {
    if (currentAbortController) currentAbortController.abort();
    currentAbortController = new AbortController();
    const { signal } = currentAbortController;

    weatherBox.replaceChildren();
    const loadingEl = document.createElement('span');
    loadingEl.className = 'weather-meta';
    loadingEl.textContent = '⏳ Loading simulated weather...';
    weatherBox.append(loadingEl);
    retryBtn.disabled = true;

    try {
      const response = await fetch(fixtureUrl, { signal });
      if (!response.ok) throw new Error(`HTTP Error ${response.status}`);

      let data;
      try {
        data = await response.json();
      } catch {
        throw new Error('Malformed JSON in weather fixture');
      }

      if (
        !data ||
        typeof data.city !== 'string' ||
        typeof data.temperature !== 'number' ||
        !Number.isFinite(data.temperature) ||
        typeof data.condition !== 'string'
      ) {
        throw new Error('Invalid weather data shape');
      }

      weatherBox.replaceChildren();
      const main = document.createElement('div');
      main.className = 'weather-main';

      const icon = document.createElement('div');
      icon.className = 'weather-icon';
      icon.textContent = getWeatherIcon(data.condition, data.temperature);

      const info = document.createElement('div');
      const temp = document.createElement('div');
      temp.className = 'weather-temp';
      temp.textContent = `${data.temperature}°C`;

      const meta = document.createElement('div');
      meta.className = 'weather-meta';
      meta.textContent = `${data.city} · ${data.condition} (Simulated Fixture)`;

      info.append(temp, meta);
      main.append(icon, info);
      weatherBox.append(main);

      const badges = document.createElement('div');
      badges.className = 'weather-badges';
      if (typeof data.humidity === 'number' && Number.isFinite(data.humidity)) {
        const hum = document.createElement('span');
        hum.className = 'weather-badge';
        hum.textContent = `💧 ${data.humidity}%`;
        badges.append(hum);
      }
      if (typeof data.windKmh === 'number' && Number.isFinite(data.windKmh)) {
        const wind = document.createElement('span');
        wind.className = 'weather-badge';
        wind.textContent = `💨 ${data.windKmh} km/h`;
        badges.append(wind);
      }
      if (badges.childElementCount > 0) weatherBox.append(badges);
    } catch (error) {
      if (error.name === 'AbortError') return;
      weatherBox.replaceChildren();
      const errEl = document.createElement('span');
      errEl.className = 'weather-error';
      errEl.textContent = `Unable to load weather: ${error.message}. Click Refresh to retry.`;
      weatherBox.append(errEl);
    } finally {
      retryBtn.disabled = false;
    }
  }

  // Task renderer
  function renderTasks() {
    taskList.replaceChildren();
    const visibleTasks = filterTasks(tasks, currentFilter, searchInput.value);
    const total = tasks.length;
    const doneCount = tasks.filter(t => t.done).length;
    const openCount = total - doneCount;
    const pct = total === 0 ? 0 : Math.round((doneCount / total) * 100);

    taskStats.textContent = `${openCount} open / ${total} total`;
    progressPct.textContent = `${pct}% done`;
    progressFill.style.width = `${pct}%`;
    clearCompletedBtn.hidden = doneCount === 0;
    emptyMsg.hidden = visibleTasks.length > 0;

    for (const task of visibleTasks) {
      const li = document.createElement('li');

      const toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'toggle-btn';
      toggleBtn.setAttribute('aria-label', `Mark "${task.title}" as ${task.done ? 'open' : 'completed'}`);

      const check = document.createElement('span');
      check.textContent = task.done ? '☑' : '☐';

      const dot = document.createElement('span');
      dot.className = `priority-dot priority-${task.priority}`;
      dot.title = `${task.priority} priority`;

      const title = document.createElement('span');
      title.className = `task-title${task.done ? ' done' : ''}`;
      title.textContent = task.title;

      toggleBtn.append(check, dot, title);
      toggleBtn.addEventListener('click', () => {
        tasks = tasks.map(t => (t.id === task.id ? { ...t, done: !t.done } : t));
        saveTasksToStorage(tasks);
        renderTasks();
      });

      const deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.className = 'btn-danger-outline';
      deleteBtn.textContent = 'Delete';
      deleteBtn.setAttribute('aria-label', `Delete "${task.title}"`);
      deleteBtn.addEventListener('click', () => {
        const index = tasks.findIndex(t => t.id === task.id);
        lastDeleted = { task, index };
        tasks = tasks.filter(t => t.id !== task.id);
        saveTasksToStorage(tasks);
        renderTasks();
        showToast(`Deleted "${task.title}"`, () => {
          if (!lastDeleted) return;
          tasks.splice(lastDeleted.index, 0, lastDeleted.task);
          saveTasksToStorage(tasks);
          renderTasks();
          lastDeleted = null;
        });
      });

      li.append(toggleBtn, deleteBtn);
      taskList.append(li);
    }
  }

  // Event listeners
  citySelect.addEventListener('change', () => loadWeather(citySelect.value));
  retryBtn.addEventListener('click', () => loadWeather(citySelect.value));

  taskForm.addEventListener('submit', event => {
    event.preventDefault();
    const title = taskInput.value.trim();
    if (!title) return;

    tasks.push({
      id: crypto.randomUUID(),
      title,
      done: false,
      priority: VALID_PRIORITIES.has(prioritySelect.value) ? prioritySelect.value : 'medium'
    });
    saveTasksToStorage(tasks);
    taskInput.value = '';
    renderTasks();
    showToast('Task added');
  });

  clearCompletedBtn.addEventListener('click', () => {
    tasks = tasks.filter(t => !t.done);
    saveTasksToStorage(tasks);
    renderTasks();
    showToast('Cleared completed tasks');
  });

  searchInput.addEventListener('input', renderTasks);

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.filter;
      filterBtns.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      renderTasks();
    });
  });

  renderTasks();
  loadWeather(citySelect.value);
}

initApp();
