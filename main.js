// Types the terminal lines on the homepage. Text stays readable without JavaScript.
(() => {
  const lines = [...document.querySelectorAll('[data-type]')];
  if (!lines.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const texts = lines.map(l => l.textContent);
  lines.forEach(l => l.textContent = '');
  let i = 0, c = 0;
  (function tick() {
    if (i === lines.length) return;
    lines[i].textContent = texts[i].slice(0, ++c);
    if (c < texts[i].length) return setTimeout(tick, 55);
    i++; c = 0;
    setTimeout(tick, 500);
  })();
})();
