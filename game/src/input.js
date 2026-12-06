// Senja di Warung Pelita — mouse and keyboard input.
// One job: turn pointer events into canvas coordinates and hover/click calls.
// What a click *does* lives in main.js (onCanvasClick / onCanvasMove).

function canvasPos(evt) {
  const c = document.getElementById('stage');
  const r = c.getBoundingClientRect();
  return {
    x: (evt.clientX - r.left) * (W / r.width),
    y: (evt.clientY - r.top) * (H / r.height),
  };
}

function hotspotAt(x, y) {
  if (S.screen !== 'play') return null;
  for (const hs of HOTSPOTS) {
    if (hs.scene !== S.scene) continue;
    if (hs.when && !S.flags[hs.when]) continue;
    if (hs.take && S.flags[hs.take]) continue; // already picked up
    if (x >= hs.x && x <= hs.x + hs.w && y >= hs.y && y <= hs.y + hs.h) return hs;
  }
  return null;
}

function inventorySlotAt(x, y) {
  if (y < INV_Y || y > INV_Y + INV_H) return -1;
  const slotW = 86, gap = 10, startX = 24;
  const i = Math.floor((x - startX) / (slotW + gap));
  if (i < 0 || i >= 10) return -1;
  const sx = startX + i * (slotW + gap);
  if (x < sx || x > sx + slotW) return -1;
  return i;
}

function wireInput() {
  const c = document.getElementById('stage');

  c.addEventListener('mousemove', (evt) => {
    const p = canvasPos(evt);
    S.mouse = p;
    S.hover = hotspotAt(p.x, p.y);
    const slot = inventorySlotAt(p.x, p.y);
    c.style.cursor = (S.hover || slot >= 0) ? 'pointer' : 'default';
  });

  c.addEventListener('click', (evt) => {
    const p = canvasPos(evt);
    sfx('click');
    onCanvasClick(p.x, p.y);
  });

  document.addEventListener('keydown', (evt) => {
    if (evt.key === 'Escape') {
      S.selected = null;
      if (S.dlg) advanceDialogue();
    } else if (evt.key === ' ' || evt.key === 'Enter') {
      if (S.screen === 'title') startGame();
      else if (S.dlg) advanceDialogue();
    } else if (evt.key === 'm' || evt.key === 'M') {
      muted = !muted;
      showToast(muted ? 'Suara dimatikan (M untuk menyalakan)' : 'Suara dinyalakan');
    }
  });
}
