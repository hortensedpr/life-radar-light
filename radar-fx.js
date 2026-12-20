/* Life Radar · le grand radar : le faisceau balaie l'en-tête, les plans s'allument quand il passe dessus,
   et le doigt ou la souris le guide. Mouvement réduit : radar fixe. */
(() => {
  const top = document.querySelector('header.top'), svg = top && top.querySelector('svg.radar'); if (!svg) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg', sweep = svg.querySelector('.sweep');
  svg.querySelectorAll(':scope > circle[r="6"], :scope > circle[r="5"]').forEach(c => c.remove());
  const cols = ['#ffb27a', '#7CF5C7', '#FFE066', '#FF8FB1', '#ffffff'];
  const blips = Array.from({ length: 11 }, (_, i) => {
    const a = (i * 137.5) % 360, r = 22 + ((i * 53) % 96), rad = (a - 90) * Math.PI / 180;
    const g = document.createElementNS(NS, 'g');
    g.innerHTML = `<circle r="11" fill="none" stroke="${cols[i % 5]}" stroke-width="1.5"/><circle r="${4 + (i % 3)}" fill="${cols[i % 5]}"/>`;
    g.setAttribute('transform', `translate(${130 + r * Math.cos(rad)} ${130 + r * Math.sin(rad)})`);
    g.style.opacity = '.18'; svg.appendChild(g); return { g, a, ring: g.firstChild };
  });
  if (reduce) { blips.forEach(b => b.g.style.opacity = '.8'); return; }
  let ang = 0, target = null, last = performance.now();
  top.addEventListener('pointermove', e => {
    const b = svg.getBoundingClientRect(), x = e.clientX - (b.left + b.width / 2), y = e.clientY - (b.top + b.height / 2);
    target = (Math.atan2(y, x) * 180 / Math.PI + 90 + 360) % 360; clearTimeout(top._t); top._t = setTimeout(() => target = null, 1800);
  });
  function frame(t) {
    const dt = Math.min(50, t - last); last = t;
    if (target == null) ang = (ang + dt * 0.06) % 360;
    else { let d = ((target - ang + 540) % 360) - 180; ang = (ang + d * 0.12 + 360) % 360; }
    sweep.setAttribute('transform', `rotate(${ang} 130 130)`);
    for (const b of blips) {
      const behind = (ang + 30 - b.a + 360) % 360;           // 0 = le faisceau vient de passer
      const k = behind < 200 ? Math.max(0, 1 - behind / 200) : 0;
      b.g.style.opacity = (.18 + .82 * k).toFixed(3);
      b.ring.setAttribute('r', (6 + 14 * (1 - k)).toFixed(1)); b.ring.style.opacity = (k * k).toFixed(3);
    }
    if (!document.hidden) requestAnimationFrame(frame); else setTimeout(() => requestAnimationFrame(frame), 500);
  }
  requestAnimationFrame(frame);
})();
