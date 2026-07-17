const helloButton = document.getElementById('helloButton');
const toast = document.getElementById('toast');
const themeButton = document.getElementById('themeButton');
const wspButton = document.getElementById('wspButton');
const body = document.body;

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('visible');
  toast.classList.remove('hidden');
  clearTimeout(showToast.timeoutId);
  showToast.timeoutId = setTimeout(() => {
    toast.classList.remove('visible');
    toast.classList.add('hidden');
  }, 2400);
}

function updateThemeButton() {
  if (themeButton) {
    themeButton.textContent = body.classList.contains('dark') ? 'Light Mode' : 'Dark Mode';
  }
}

function setTheme(theme) {
  const nextTheme = theme === 'dark' ? 'dark' : 'light';

  body.classList.toggle('dark', nextTheme === 'dark');
  localStorage.setItem('theme', nextTheme);
  updateThemeButton();
}

if (helloButton) {
  helloButton.addEventListener('click', () => {
    showToast('Hello! Thanks for visiting my portfolio.');
  });
}

if (wspButton) {
  wspButton.addEventListener('click', () => {
    showToast('WSP Twin activated!');
    wspButton.classList.add('fade-out');
    wspButton.disabled = true;
  });
}

if (themeButton) {
  themeButton.addEventListener('click', () => {
    const nextTheme = body.classList.contains('dark') ? 'light' : 'dark';
    setTheme(nextTheme);
  });
}

window.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme');
  setTheme(savedTheme === 'dark' ? 'dark' : 'light');
});
