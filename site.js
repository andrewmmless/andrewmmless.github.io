// Native links and disclosure panels work without JavaScript.
const sections = document.querySelectorAll('.spec-group');
sections.forEach(section => section.addEventListener('toggle', () => {
  section.querySelector('summary span').textContent = section.open ? '−' : '+';
}));
sections.forEach(section => { section.querySelector('summary span').textContent = section.open ? '−' : '+'; });

const demo = document.querySelector('#demo');
if (demo) {
  const views = demo.querySelector('.views');
  const buttons = views.querySelectorAll('button');
  buttons.forEach(button => button.addEventListener('click', () => {
    buttons.forEach(item => {
      const active = item === button;
      item.setAttribute('aria-pressed', String(active));
      document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
    });
  }));

  const progress = demo.querySelector('progress');
  const initial = progress.value;
  const read = demo.querySelector('#shelf button');
  function updateStats() {
    const counts = [4, 8, 6, 9, 3, 11, 2 + progress.value - initial];
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    demo.querySelector('.week').innerHTML = counts.map((n, index) =>
      `<div>${n}<i style="height:${n * 14}px"></i>${days[index]}</div>`
    ).join('');
    demo.querySelector('#stats strong').textContent = counts.reduce((sum, n) => sum + n);
  }
  read.addEventListener('click', () => {
    const reset = progress.value === progress.max;
    progress.value = reset ? initial : progress.value + 1;
    demo.querySelector('.covers b').textContent = progress.value;
    read.textContent = progress.value === progress.max
      ? 'Reset sample progress' : `Simulate reading Dusk · Ch. ${progress.value + 1}`;
    demo.querySelector('#shelf p').textContent = reset
      ? 'Sample progress reset.' : `Chapter ${progress.value} logged. Sunday’s stats updated.`;
    updateStats();
  });
  const save = demo.querySelector('#offline button');
  save.addEventListener('click', () => {
    const saved = save.getAttribute('aria-pressed') !== 'true';
    save.setAttribute('aria-pressed', String(saved));
    save.textContent = saved ? 'Remove saved chapters' : 'Simulate saving 4 chapters';
    demo.querySelector('#offline [role=status]').textContent = saved
      ? 'Demo · 4 chapters ready to read offline.' : 'Sample chapters removed.';
  });
  updateStats();
  views.hidden = read.hidden = false;
}
