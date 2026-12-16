// Native links and disclosure panels work without JavaScript.
const sections = document.querySelectorAll('.spec-group');
sections.forEach(section => section.addEventListener('toggle', () => {
  section.querySelector('summary span').textContent = section.open ? '−' : '+';
}));
sections.forEach(section => { section.querySelector('summary span').textContent = section.open ? '−' : '+'; });
