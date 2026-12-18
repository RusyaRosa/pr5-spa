const nav = document.querySelector('.nav');
const navLinks = [...document.querySelectorAll('.nav__link')];
const sections = [...document.querySelectorAll('[data-section-panel]')];

const timerEl = document.getElementById('session-timer');
const toggleTimerBtn = document.getElementById('toggle-timer-btn');
const timerDot = document.getElementById('timer-dot');
const feedbackForm = document.getElementById('feedback-form');
const formStatus = document.getElementById('form-status');

function setActiveSection(sectionId) {
  const exists = sections.some((sec) => sec.dataset.sectionPanel === sectionId);
  const targetId = exists ? sectionId : 'catalog';

  sections.forEach((sec) => {
    const isMatch = sec.dataset.sectionPanel === targetId;
    sec.classList.toggle('is-hidden', !isMatch);
  });

  navLinks.forEach((link) => {
    const isActive = link.dataset.section === targetId;
    link.classList.toggle('is-active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

nav?.addEventListener('click', (event) => {
  const link = event.target.closest('.nav__link');
  if (!link) return;

  event.preventDefault();
  const targetId = link.dataset.section;
  history.replaceState(null, '', `#${targetId}`);
  setActiveSection(targetId);
});

window.addEventListener('hashchange', () => {
  const hashId = window.location.hash.replace(/^#/, '');
  setActiveSection(hashId || 'catalog');
});

// Глобальний стан: таймер сесії
let elapsedSeconds = 0;
let isRunning = true;

function renderTimer() {
  const mins = String(Math.floor(elapsedSeconds / 60)).padStart(2, '0');
  const secs = String(elapsedSeconds % 60).padStart(2, '0');
  timerEl.textContent = `${mins}:${secs}`;
}

window.setInterval(() => {
  if (!isRunning) return;
  elapsedSeconds += 1;
  renderTimer();
}, 1000);

toggleTimerBtn?.addEventListener('click', () => {
  isRunning = !isRunning;
  toggleTimerBtn.textContent = isRunning ? 'Пауза' : 'Продовжити';
});

feedbackForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(feedbackForm);
  const name = String(data.get('name') || '').trim();
  formStatus.textContent = `Дані зафіксовано в клієнтському стані для: ${name}`;
});

const initialHash = window.location.hash.replace(/^#/, '');
setActiveSection(initialHash || 'catalog');
renderTimer();