const toggle = document.getElementById('theme-toggle');

toggle.addEventListener('click', () => {
  const dark = document.documentElement.classList.toggle('dark');
  toggle.setAttribute('aria-pressed', String(dark));
  toggle.textContent = dark ? 'Light mode' : 'Dark mode';
});

document.getElementById('year').textContent = new Date().getFullYear();
