// Senja di Warung Pelita — game loop, rendering, and the interaction engine.
// One job: run the game. Click a floor spot to walk there; click a hotspot
// and Raka walks over and answers at once (look, talk, take, or use).

const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');

const SCENE_FLOOR = { warung: 560, kebun: 560, dock: 600 };
const SCENE_ENTRY = { warung: 1100, kebun: 150, dock: 150 };

function startGame() {
  S.screen = 'play';
  S.startedAt = performance.now();
  queueLines(INTRO_LINES);
  sfx('success');
}

function endGame() {
  S.screen = 'ending';
  S.endedAt = performance.now();
  const adj = S.flags.modal ? S.steps - 5 : S.steps;
  S.grade = GRADE_BANDS.find(b => adj <= b.max).grade;
  sfx('success');
}

function resetGame() {
  S = freshState();
  startGame();
}

// ---- Walking ----

function walkTo(x, then) {
  S.walkTarget = { x: Math.max(40, Math.min(W - 40, x)), then: then || null };
  S.walking = true;
  S.pdir = S.walkTarget.x >= S.px ? 1 : -1;
}

function stepWalk(dt) {
  if (!S.walkTarget) { S.walking = false; return; }
  const dx = S.walkTarget.x - S.px;
  const dist = WALK_SPEED * dt;
  if (Math.abs(dx) <= dist) {
    S.px = S.walkTarget.x;
    const then = S.walkTarget.then;
    S.walkTarget = null;
    S.walking = false;
    if (then) then();
  } else {
    S.px += Math.sign(dx) * dist;
    S.walkT += dt;
    if (Math.random() < dt * 6) sfx('step');
  }
}

// ---- Interaction engine ----

function verbFor(hs) {
  if (S.selected) return 'Pakai ' + ITEMS[S.selected].name;
  return { npc: 'Bicara', item: 'Ambil', door: 'Buka', exit: 'Pergi', prop: 'Lihat' }[hs.kind];
}

function interact(hs) {
  S.steps++;
  const sel = S.selected;
  S.selected = null;

  // Taking a loose item.
  if (hs.kind === 'item' && hs.take) {
    S.flags[hs.take] = true;
    giveItem(hs.take);
    sfx('pickup');
    showToast('Kamu mengambil ' + ITEMS[hs.take].name + '.');
    return;
  }

  // Exits move between scenes.
  if (hs.kind === 'exit' && hs.to) {
    S.scene = hs.to;
    S.px = SCENE_ENTRY[hs.to];
    S.dlg = null;
    return;
  }

  switch (hs.id) {
    case 'rak':
      if (sel === 'bangku' && !S.flags.buku) {
        S.flags.buku = true;
        giveItem('buku');
        sfx('success');
        say('Raka', 'Dapat! Buku resep Nenek ada di tanganku sekarang.');
      } else if (!S.flags.buku) {
        say('Raka', 'Buku resep itu di rak paling atas. Terlalu tinggi... butuh bangku.');
      } else {
        say('Raka', 'Rak buku Nenek. Buku resepnya sudah di tanganku.');
      }
      break;
    case 'nenek':
      if (sel === 'buku') {
        takeItem('buku');
        S.flags.bukuGiven = true;
        giveItem('ikan');
        sfx('success');
        say('Nenek Pelita', 'Buku resepku ketemu! Ini ikan goreng untuk Si Oren. Dia yang menyembunyikan kunci gudang.');
      } else {
        const d = dlgNenek(S);
        say(d[0], d[1]);
      }
      break;
    case 'oren':
      if (sel === 'ikan') {
        takeItem('ikan');
        S.flags.oren = true;
        giveItem('kunci');
        sfx('success');
        say('Si Oren', 'Meong~ (Si Oren makan lahap, lalu pergi. Ada kunci di bawah tempatnya duduk!)');
      } else {
        const d = dlgOren(S);
        say(d[0], d[1]);
      }
      break;
    case 'pelita':
      if (sel === 'minyak') {
        takeItem('minyak');
        S.flags.minyaPelita = true;
        say('Raka', 'Minyak dituang ke pelita. Sekarang butuh api.');
      } else if (sel === 'korek') {
        if (S.flags.minyaPelita) {
          S.flags.pelita = true;
          S.phase = 1;
          sfx('lamp');
          say('Raka', 'Pelita menyala! Warung jadi hangat... eh, ada yang berkilau di bawah papan lantai!');
        } else {
          sfx('wrong');
          say('Raka', 'Sumbunya kering. Pelita ini butuh minyak dulu.');
        }
      } else if (S.flags.pelita) {
        say('Raka', 'Pelita menyala hangat. Cahayanya sampai ke sudut warung.');
      } else {
        say('Raka', hs.desc);
      }
      break;
    case 'papan':
      if (!S.flags.koin) {
        S.flags.koin = true;
        giveItem('koin');
        sfx('pickup');
        say('Raka', 'Sebuah koin lama! Pasti jatuh dari saku kakek dulu.');
      }
      break;
    case 'gudang':
      if (sel === 'kunci') {
        takeItem('kunci');
        S.flags.gudang = true;
        giveItem('lampion');
        sfx('success');
        say('Raka', 'Gudang terbuka! Ada lampion kertas merah di dalam. Ini untuk Pak Darto.');
      } else if (S.flags.gudang) {
        say('Raka', 'Gudang sudah terbuka. Lampionnya sudah kubawa.');
      } else {
        say('Raka', 'Terkunci rapat. Kuncinya entah di mana... Si Oren sepertinya tahu sesuatu.');
      }
      break;
    case 'kasir':
      if (sel === 'koin') {
        takeItem('koin');
        S.flags.modal = true;
        sfx('success');
        say('Raka', 'Koin pertama masuk laci kasir. Modal pasar malam!');
      } else {
        say('Raka', hs.desc);
      }
      break;
    case 'darto':
      if (sel === 'lampion') {
        takeItem('lampion');
        S.flags.darto = true;
        S.phase = 2;
        giveItem('ikanSegar');
        sfx('success');
        say('Pak Darto', 'Lampionmu terang sekali! Ini ikan segar, untuk Nenek. Terima kasih, Nak. Malam ini saya bisa melaut.');
      } else {
        const d = dlgDarto(S);
        say(d[0], d[1]);
      }
      break;
    case 'bukaWarung':
      if (allTasksDone()) {
        S.flags.buka = true;
        endGame();
      } else {
        const left = TASKS.filter(t => !S.flags[t.id]).map(t => t.text);
        say('Raka', 'Belum siap buka. Masih: ' + left.join(', ') + '.');
      }
      break;
    default:
      // Plain look / talk for the rest.
      if (hs.kind === 'npc') {
        if (hs.id === 'darto') { const d = dlgDarto(S); say(d[0], d[1]); }
        else if (hs.id === 'oren') { const d = dlgOren(S); say(d[0], d[1]); }
      } else {
        say('Raka', hs.desc);
      }
  }
}

function onCanvasClick(x, y) {
  if (S.screen === 'title') { startGame(); return; }
  if (S.screen === 'ending') { resetGame(); return; }
  if (S.dlg) { advanceDialogue(); return; }

  const slot = inventorySlotAt(x, y);
  if (slot >= 0) {
    const id = S.inv[slot];
    if (id) {
      S.selected = S.selected === id ? null : id;
      if (S.selected) showToast(ITEMS[id].name + ' dipilih — klik sesuatu untuk menggunakannya.');
    }
    return;
  }

  const hs = hotspotAt(x, y);
  if (hs) {
    const tx = hs.x + hs.w / 2;
    walkTo(tx, () => interact(hs));
    return;
  }

  // Plain floor: just walk.
  if (y > 460 && y < 636) walkTo(x, null);
}

// ---- Rendering ----

function wrapText(text, maxW) {
  const words = text.split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    const test = cur ? cur + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && cur) { lines.push(cur); cur = w; }
    else cur = test;
  }
  if (cur) lines.push(cur);
  return lines;
}

function drawTopBar() {
  ctx.fillStyle = 'rgba(20,12,30,0.85)';
  ctx.fillRect(0, 0, W, UI_TOP_H);
  ctx.fillStyle = '#ffd76a';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('Senja di Warung Pelita', 18, 30);
  ctx.fillStyle = '#fff';
  ctx.font = '16px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('☾ ' + PHASES[S.phase].name + '  •  Tugas ' + tasksDone() + '/' + TASKS.length + '  •  Langkah ' + S.steps, W / 2, 29);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#c9b8e8';
  ctx.fillText('M: suara  •  Esc: tutup', W - 18, 29);
}

function drawObjectives() {
  const x = 14, y = 58, w = 312;
  const h = 30 + TASKS.length * 24 + 8;
  ctx.fillStyle = 'rgba(20,12,30,0.72)';
  rr(ctx, x, y, w, h, 10); ctx.fill();
  ctx.fillStyle = '#ffd76a';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('Tugas sebelum pasar malam', x + 14, y + 22);
  ctx.font = '15px Georgia, serif';
  TASKS.forEach((t, i) => {
    const ty = y + 46 + i * 24;
    ctx.fillStyle = S.flags[t.id] ? '#8ae08a' : '#fff';
    ctx.fillText((S.flags[t.id] ? '✓ ' : '○ ') + t.text, x + 14, ty);
  });
}

function drawScene() {
  if (S.scene === 'warung') drawWarung(ctx, S);
  else if (S.scene === 'kebun') drawKebun(ctx, S);
  else drawDock(ctx, S);
  // Raka, walking on the scene floor.
  drawRaka(ctx, S.px, SCENE_FLOOR[S.scene], S.pdir, S.walking ? S.walkT : 0);
  // Hovered hotspot glow.
  if (S.hover) {
    const hs = S.hover;
    ctx.strokeStyle = 'rgba(255,215,106,' + (0.5 + 0.4 * Math.sin(performance.now() / 200)) + ')';
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 6]);
    ctx.strokeRect(hs.x, hs.y, hs.w, hs.h);
    ctx.setLineDash([]);
  }
}

function drawDialogue() {
  if (!S.dlg) return;
  ctx.fillStyle = 'rgba(20,12,30,0.55)';
  ctx.fillRect(0, DLG_Y - 8, W, DLG_H + 16);
  ctx.fillStyle = PAL.paper;
  rr(ctx, 90, DLG_Y, W - 180, DLG_H - 16, 12); ctx.fill();
  ctx.strokeStyle = '#8a6d2f';
  ctx.lineWidth = 3;
  rr(ctx, 90, DLG_Y, W - 180, DLG_H - 16, 12); ctx.stroke();
  ctx.fillStyle = '#a03d2d';
  ctx.font = 'bold 18px Georgia, serif';
  ctx.textAlign = 'left';
  const who = S.dlg.who || '—';
  ctx.fillText(who, 116, DLG_Y + 32);
  ctx.fillStyle = PAL.ink;
  ctx.font = '19px Georgia, serif';
  const lines = wrapText(S.dlg.line, W - 260);
  lines.forEach((ln, i) => ctx.fillText(ln, 116, DLG_Y + 62 + i * 26));
  ctx.fillStyle = '#8a6d2f';
  ctx.font = '14px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('klik untuk lanjut ▸', W - 116, DLG_Y + DLG_H - 28);
}

function drawInventory() {
  ctx.fillStyle = 'rgba(20,12,30,0.9)';
  ctx.fillRect(0, INV_Y, W, INV_H);
  ctx.fillStyle = '#ffd76a';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('Tas Raka', 24, INV_Y + 20);
  const slotW = 86, gap = 10, startX = 24;
  for (let i = 0; i < 10; i++) {
    const sx = startX + i * (slotW + gap);
    const sy = INV_Y + 26;
    ctx.fillStyle = S.inv[i] ? '#3a2a4e' : 'rgba(255,255,255,0.08)';
    rr(ctx, sx, sy, slotW, 52, 8); ctx.fill();
    if (S.inv[i] === S.selected) {
      ctx.strokeStyle = '#ffd76a';
      ctx.lineWidth = 3;
      rr(ctx, sx, sy, slotW, 52, 8); ctx.stroke();
    }
    if (S.inv[i]) drawItemIcon(ctx, S.inv[i], sx + 11, sy - 6, 64);
  }
  // Selected item name + hint on the right.
  ctx.fillStyle = '#fff';
  ctx.font = '15px Georgia, serif';
  ctx.textAlign = 'right';
  const hint = S.selected
    ? 'Memegang: ' + ITEMS[S.selected].name + ' — klik sesuatu untuk menggunakannya'
    : 'Klik benda untuk mengambil, klik tas untuk memilih';
  ctx.fillText(hint, W - 24, INV_Y + 20);
  if (S.selected) {
    ctx.fillStyle = '#ffd76a';
    ctx.fillText(ITEMS[S.selected].blurb, W - 24, INV_Y + 44);
  }
}

function drawHoverLabel() {
  if (!S.hover || S.dlg) return;
  const hs = S.hover;
  const label = verbFor(hs) + ': ' + hs.label;
  ctx.font = 'bold 15px Georgia, serif';
  const w = ctx.measureText(label).width + 22;
  let lx = S.mouse.x + 16, ly = S.mouse.y - 34;
  if (lx + w > W - 8) lx = S.mouse.x - w - 12;
  if (ly < 50) ly = S.mouse.y + 20;
  ctx.fillStyle = 'rgba(20,12,30,0.9)';
  rr(ctx, lx, ly, w, 28, 8); ctx.fill();
  ctx.fillStyle = '#ffd76a';
  ctx.textAlign = 'left';
  ctx.fillText(label, lx + 11, ly + 19);
}

function drawToast() {
  if (!S.toast) return;
  if (performance.now() > S.toast.until) { S.toast = null; return; }
  ctx.font = '16px Georgia, serif';
  const w = ctx.measureText(S.toast.text).width + 28;
  ctx.fillStyle = 'rgba(20,12,30,0.9)';
  rr(ctx, (W - w) / 2, 600, w, 32, 10); ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.fillText(S.toast.text, W / 2, 621);
}

function drawTitle() {
  drawWarung(ctx, S);
  ctx.fillStyle = 'rgba(20,10,30,0.55)';
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd76a';
  ctx.font = 'bold 64px Georgia, serif';
  ctx.fillText('Senja di Warung Pelita', W / 2, 240);
  ctx.fillStyle = '#fff';
  ctx.font = '24px Georgia, serif';
  ctx.fillText('Sebuah petualangan point-and-click: bantu Raka membuka warung Nenek', W / 2, 290);
  ctx.fillText('sebelum pasar malam — tiga tempat, enam tugas, dan seekor kucing.', W / 2, 324);
  const pulse = 0.6 + 0.4 * Math.sin(performance.now() / 400);
  ctx.fillStyle = 'rgba(255,215,106,' + pulse + ')';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillText('— Klik untuk mulai —', W / 2, 420);
  ctx.fillStyle = '#c9b8e8';
  ctx.font = '17px Georgia, serif';
  ctx.fillText('Klik lantai untuk berjalan • Klik benda untuk memakai • M: suara', W / 2, 480);
}

function drawEnding() {
  drawSky(ctx, 2);
  // night-market stalls
  ctx.fillStyle = '#3a1c5e';
  ctx.fillRect(0, 420, W, 220);
  for (let i = 0; i < 5; i++) {
    const sx = 60 + i * 250;
    ctx.fillStyle = ['#a03d2d', '#2f6fb2', '#3a6b4f', '#7a4a9e', '#a03d2d'][i];
    ctx.fillRect(sx, 430, 200, 130);
    ctx.fillStyle = '#ffd76a';
    ctx.beginPath(); ctx.moveTo(sx - 10, 432); ctx.lineTo(sx + 100, 380); ctx.lineTo(sx + 210, 432); ctx.fill();
    ctx.fillStyle = 'rgba(255,215,106,0.9)';
    ctx.fillRect(sx + 20, 470, 160, 60);
  }
  ctx.fillStyle = 'rgba(20,10,30,0.45)';
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd76a';
  ctx.font = 'bold 52px Georgia, serif';
  ctx.fillText('Warung Pelita Buka!', W / 2, 170);
  ctx.fillStyle = '#fff';
  ctx.font = '22px Georgia, serif';
  ctx.fillText('Pasar malam ramai. Nenek tersenyum, Si Oren kenyang, perahu Pak Darto bercahaya.', W / 2, 210);
  // grade badge
  ctx.fillStyle = '#ffd76a';
  ctx.beginPath(); ctx.arc(W / 2, 320, 62, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2b1d12';
  ctx.font = 'bold 72px Georgia, serif';
  ctx.fillText(S.grade || 'B', W / 2, 344);
  const band = GRADE_BANDS.find(b => b.grade === S.grade);
  // Dark banner so the lines stay readable over the stalls.
  ctx.fillStyle = 'rgba(13,16,48,0.72)';
  ctx.fillRect(0, 396, W, 150);
  ctx.fillStyle = '#fff';
  ctx.font = '22px Georgia, serif';
  ctx.fillText(band ? band.line : '', W / 2, 420);
  const mins = Math.max(1, Math.round((S.endedAt - S.startedAt) / 60000));
  ctx.fillStyle = '#c9b8e8';
  ctx.font = '18px Georgia, serif';
  ctx.fillText('Tugas ' + tasksDone() + '/' + TASKS.length + '  •  ' + S.steps + ' langkah  •  ' + mins + ' menit' +
    (S.flags.modal ? '  •  modal pertama masuk laci' : ''), W / 2, 458);
  const pulse = 0.6 + 0.4 * Math.sin(performance.now() / 400);
  ctx.fillStyle = 'rgba(255,215,106,' + pulse + ')';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText('— Klik untuk main lagi —', W / 2, 520);
}

function render() {
  ctx.clearRect(0, 0, W, H);
  if (S.screen === 'title') { drawTitle(); return; }
  if (S.screen === 'ending') { drawEnding(); return; }
  drawScene();
  drawTopBar();
  drawObjectives();
  drawDialogue();
  drawInventory();
  drawHoverLabel();
  drawToast();
}

let lastT = 0;
function loop(t) {
  const dt = Math.min(0.05, (t - lastT) / 1000 || 0);
  lastT = t;
  if (S.screen === 'play') stepWalk(dt);
  render();
  requestAnimationFrame(loop);
}

// ---- Boot ----

(function boot() {
  const q = new URLSearchParams(location.search);
  const shot = parseInt(q.get('shot') || '0', 10);
  wireInput();
  if (shot >= 1 && shot <= 4) {
    applyShot(shot);
    document.title = 'Senja di Warung Pelita — shot ' + shot;
  }
  requestAnimationFrame(loop);
})();
