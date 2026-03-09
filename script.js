const root = document.documentElement;
const savedTheme = localStorage.getItem('couple-theme');
if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);

function setTheme(theme) {
  root.setAttribute('data-theme', theme);
  localStorage.setItem('couple-theme', theme);
  const label = document.querySelector('[data-theme-label]');
  if (label) label.textContent = theme === 'dark' ? 'Тёмная тема' : 'Светлая тема';
}

window.addEventListener('DOMContentLoaded', () => {
  const currentTheme = root.getAttribute('data-theme') || 'light';
  setTheme(currentTheme);

  document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
    btn.addEventListener('click', () => {
      const next = (root.getAttribute('data-theme') || 'light') === 'light' ? 'dark' : 'light';
      setTheme(next);
    });
  });

  const page = document.body.dataset.page;
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.dataset.page === page) link.classList.add('active');
  });

  const checkboxes = document.querySelectorAll('[data-habit]');
  const streakCountEl = document.querySelector('[data-streak-count]');
  const progressBar = document.querySelector('[data-progress-bar]');
  const quoteEl = document.querySelector('[data-quote]');
  const quotes = [
    'Небольшой шаг сегодня — это заметный результат через месяц.',
    'Лучший план — тот, который реально выполняется каждую неделю.',
    'Стабильность побеждает идеальность.',
    'Ваше расписание работает на вас, когда оно простое и повторяемое.'
  ];

  if (quoteEl) {
    const dayIndex = new Date().getDate() % quotes.length;
    quoteEl.textContent = quotes[dayIndex];
  }

  function syncHabits() {
    const today = new Date().toISOString().slice(0, 10);
    const storageKey = `couple-habits-${today}`;
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');

    checkboxes.forEach((box, index) => {
      const key = box.dataset.habit || `h${index}`;
      box.checked = !!saved[key];
      box.addEventListener('change', () => {
        saved[key] = box.checked;
        localStorage.setItem(storageKey, JSON.stringify(saved));
        updateProgress();
      });
    });
    updateProgress();
  }

  function updateProgress() {
    const total = checkboxes.length;
    const done = [...checkboxes].filter(c => c.checked).length;
    const percent = total ? Math.round(done / total * 100) : 0;
    if (progressBar) progressBar.style.width = `${percent}%`;
    if (streakCountEl) streakCountEl.textContent = `${done}/${total}`;
  }

  if (checkboxes.length) syncHabits();
});
