// Senja di Warung Pelita — all art, drawn in code (Canvas 2D).
// One job: paint the three scenes, the characters, and the inventory icons.
// No images, no network: every pixel comes from these functions.

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function ellipse(ctx, x, y, rx, ry) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawSky(ctx, phase) {
  const p = PHASES[phase];
  const g = ctx.createLinearGradient(0, 0, 0, 460);
  g.addColorStop(0, p.skyTop);
  g.addColorStop(0.55, p.skyMid);
  g.addColorStop(1, p.skyBot);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, 470);
  // sun / moon
  ctx.fillStyle = p.sun;
  ellipse(ctx, 1020, p.sunY, 46, 46);
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  ellipse(ctx, 1020, p.sunY, 60, 60);
  // clouds
  ctx.fillStyle = 'rgba(255,220,200,0.35)';
  ellipse(ctx, 250, 120, 120, 26);
  ellipse(ctx, 330, 140, 90, 22);
  ellipse(ctx, 700, 80, 140, 24);
  if (phase === 2) {
    ctx.fillStyle = '#fff';
    for (let i = 0; i < 40; i++) {
      const sx = (i * 173) % W, sy = (i * 97) % 200 + 10;
      ctx.globalAlpha = 0.3 + (i % 5) * 0.14;
      ctx.fillRect(sx, sy, 2, 2);
    }
    ctx.globalAlpha = 1;
  }
}

function drawGround(ctx, base, dark) {
  ctx.fillStyle = base;
  ctx.fillRect(0, 460, W, 260);
  ctx.fillStyle = dark;
  for (let x = 0; x < W; x += 90) ctx.fillRect(x, 470, 46, 4);
}

// ---------- Characters (readable by silhouette) ----------

function drawRaka(ctx, x, y, dir, walkT) {
  // y = feet. Small boy, red shirt, cap, sarong.
  const bob = walkT ? Math.sin(walkT * 14) * 3 : 0;
  const legSwing = walkT ? Math.sin(walkT * 14) * 8 : 0;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(dir, 1);
  // legs
  ctx.strokeStyle = '#5a3a22';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-6, -52); ctx.lineTo(-6 + legSwing, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(6, -52); ctx.lineTo(6 - legSwing, 0); ctx.stroke();
  // sarong
  ctx.fillStyle = '#2f6fb2';
  ctx.fillRect(-16, -58, 32, 22);
  // body (red shirt)
  ctx.fillStyle = '#e2574c';
  rr(ctx, -17, -108, 34, 54, 10); ctx.fill();
  // arm
  ctx.strokeStyle = '#e2574c';
  ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(12, -96); ctx.lineTo(26, -70); ctx.stroke();
  // head
  ctx.fillStyle = '#f2c184';
  ellipse(ctx, 0, -126, 17, 17);
  // cap
  ctx.fillStyle = '#2f6fb2';
  ctx.beginPath(); ctx.arc(0, -130, 17, Math.PI, 0); ctx.fill();
  ctx.fillRect(0, -134, 24, 6);
  // eye
  ctx.fillStyle = '#2b1d12';
  ellipse(ctx, 8, -126, 2.5, 3.5);
  ctx.restore();
}

function drawNenek(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  // kebaya dress
  ctx.fillStyle = '#7a4a9e';
  ctx.beginPath();
  ctx.moveTo(-24, -40); ctx.lineTo(24, -40); ctx.lineTo(34, 0); ctx.lineTo(-34, 0);
  ctx.closePath(); ctx.fill();
  // torso
  ctx.fillStyle = '#b06fc0';
  rr(ctx, -20, -110, 40, 74, 12); ctx.fill();
  // arms folded
  ctx.strokeStyle = '#b06fc0';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-16, -96); ctx.lineTo(10, -78); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(16, -96); ctx.lineTo(-8, -78); ctx.stroke();
  // head + bun
  ctx.fillStyle = '#e8b98a';
  ellipse(ctx, 0, -128, 17, 17);
  ctx.fillStyle = '#cfcfcf';
  ellipse(ctx, 0, -146, 12, 9);
  ctx.fillStyle = '#cfcfcf';
  ellipse(ctx, -14, -140, 6, 6);
  // glasses
  ctx.strokeStyle = '#2b1d12';
  ctx.lineWidth = 2;
  ctx.strokeRect(-12, -134, 10, 8);
  ctx.strokeRect(2, -134, 10, 8);
  ctx.restore();
}

function drawOren(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  // body
  ctx.fillStyle = '#e8862e';
  ellipse(ctx, 0, -18, 34, 18);
  // tail
  ctx.strokeStyle = '#e8862e';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-32, -14); ctx.quadraticCurveTo(-52, -30, -44, -52); ctx.stroke();
  // head
  ellipse(ctx, 30, -34, 16, 14);
  // ears
  ctx.beginPath(); ctx.moveTo(20, -44); ctx.lineTo(24, -58); ctx.lineTo(30, -46); ctx.fill();
  ctx.beginPath(); ctx.moveTo(34, -46); ctx.lineTo(40, -58); ctx.lineTo(44, -44); ctx.fill();
  // stripes
  ctx.strokeStyle = '#b85c14';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-14, -32); ctx.lineTo(-14, -8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(0, -8); ctx.stroke();
  // eye
  ctx.fillStyle = '#2b1d12';
  ellipse(ctx, 36, -36, 2.5, 3);
  ctx.restore();
}

function drawDarto(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  // legs
  ctx.strokeStyle = '#4a3a28';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-8, -70); ctx.lineTo(-8, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(8, -70); ctx.lineTo(8, 0); ctx.stroke();
  // vest
  ctx.fillStyle = '#3a6b4f';
  rr(ctx, -20, -128, 40, 62, 10); ctx.fill();
  ctx.fillStyle = '#f2e3c6';
  ctx.fillRect(-8, -128, 16, 62);
  // arm mending net
  ctx.strokeStyle = '#3a6b4f';
  ctx.lineWidth = 11;
  ctx.beginPath(); ctx.moveTo(16, -118); ctx.lineTo(34, -92); ctx.stroke();
  // head + wide hat
  ctx.fillStyle = '#d9a06b';
  ellipse(ctx, 0, -146, 17, 17);
  ctx.fillStyle = '#c9a227';
  ellipse(ctx, 0, -156, 30, 8);
  ctx.beginPath(); ctx.arc(0, -158, 16, Math.PI, 0); ctx.fill();
  // beard
  ctx.fillStyle = '#e8e8e8';
  ellipse(ctx, 0, -132, 12, 8);
  ctx.restore();
}

// ---------- Scenes ----------

function drawWarung(ctx, s) {
  drawSky(ctx, s.phase);
  // distant houses silhouette
  ctx.fillStyle = 'rgba(60,20,60,0.55)';
  ctx.fillRect(60, 380, 130, 80);
  ctx.beginPath(); ctx.moveTo(50, 382); ctx.lineTo(125, 330); ctx.lineTo(200, 382); ctx.fill();
  ctx.fillRect(1060, 390, 150, 70);
  // interior wall + floor
  ctx.fillStyle = PAL.wall;
  ctx.fillRect(0, 200, W, 360);
  ctx.fillStyle = PAL.wallShade;
  ctx.fillRect(0, 200, W, 14);
  ctx.fillStyle = PAL.woodDark;
  ctx.fillRect(0, 540, W, 20);
  // wood floor
  ctx.fillStyle = '#a9743f';
  ctx.fillRect(0, 560, W, 160);
  ctx.fillStyle = 'rgba(0,0,0,0.15)';
  for (let y = 580; y < 720; y += 34) ctx.fillRect(0, y, W, 3);
  // roof beams
  ctx.fillStyle = PAL.wood;
  ctx.fillRect(0, 200, W, 26);
  ctx.fillRect(320, 200, 22, 90);
  ctx.fillRect(900, 200, 22, 90);
  // window with dusk sky
  ctx.fillStyle = PHASES[s.phase].skyMid;
  ctx.fillRect(560, 240, 160, 120);
  ctx.fillStyle = PHASES[s.phase].sun;
  ellipse(ctx, 680, 280, 22, 22);
  ctx.strokeStyle = PAL.woodDark;
  ctx.lineWidth = 8;
  ctx.strokeRect(560, 240, 160, 120);
  ctx.beginPath(); ctx.moveTo(640, 240); ctx.lineTo(640, 360); ctx.moveTo(560, 300); ctx.lineTo(720, 300); ctx.stroke();
  // framed poster on the wall
  ctx.fillStyle = '#2f6fb2';
  ctx.fillRect(760, 250, 90, 110);
  ctx.strokeStyle = '#8a6d2f';
  ctx.lineWidth = 4;
  ctx.strokeRect(760, 250, 90, 110);
  ctx.fillStyle = '#fff6dd';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('PASAR', 805, 290);
  ctx.fillText('MALAM', 805, 310);
  ctx.fillText('★ ★ ★', 805, 336);
  // gudang door (left)
  ctx.fillStyle = s.flags.gudang ? '#3a2a18' : PAL.wood;
  ctx.fillRect(60, 330, 110, 210);
  ctx.strokeStyle = PAL.woodDark;
  ctx.lineWidth = 6;
  ctx.strokeRect(60, 330, 110, 210);
  ctx.fillStyle = '#d9b380';
  ellipse(ctx, 152, 440, 6, 6);
  if (!s.flags.gudang) {
    ctx.fillStyle = '#c9a227';
    ctx.fillRect(140, 425, 14, 22);
  }
  // shelf with recipe book (right)
  ctx.fillStyle = PAL.wood;
  ctx.fillRect(980, 180, 180, 14);
  ctx.fillRect(980, 260, 180, 14);
  ctx.fillRect(980, 340, 180, 14);
  ctx.fillStyle = '#4a7a3a'; ctx.fillRect(1000, 282, 26, 56);
  ctx.fillStyle = '#a03d2d'; ctx.fillRect(1030, 282, 26, 56);
  ctx.fillStyle = '#2f6fb2'; ctx.fillRect(1060, 282, 26, 56);
  if (!s.flags.buku) {
    // recipe book on the top shelf, out of reach
    ctx.fillStyle = '#e8b23a';
    ctx.fillRect(1080, 142, 40, 38);
    ctx.fillStyle = '#a03d2d';
    ctx.fillRect(1080, 142, 40, 8);
  }
  // hanging pelita (centre)
  ctx.strokeStyle = '#3a2a18';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(645, 90); ctx.lineTo(645, 130); ctx.stroke();
  ctx.fillStyle = '#8a6d2f';
  ctx.beginPath(); ctx.moveTo(625, 130); ctx.lineTo(665, 130); ctx.lineTo(655, 175); ctx.lineTo(635, 175); ctx.closePath(); ctx.fill();
  if (s.flags.pelita) {
    ctx.fillStyle = '#ffd76a';
    ellipse(ctx, 645, 152, 12, 16);
    const glow = ctx.createRadialGradient(645, 152, 10, 645, 152, 260);
    glow.addColorStop(0, 'rgba(255,200,90,0.45)');
    glow.addColorStop(1, 'rgba(255,200,90,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(385, -108, 520, 520);
  } else {
    ctx.fillStyle = '#5a4a30';
    ellipse(ctx, 645, 152, 10, 13);
  }
  // counter / kasir
  ctx.fillStyle = PAL.wood;
  ctx.fillRect(400, 470, 200, 90);
  ctx.fillStyle = PAL.woodLight;
  ctx.fillRect(400, 470, 200, 14);
  ctx.fillStyle = '#e8e8e8';
  ctx.fillRect(520, 430, 60, 40);
  ctx.fillStyle = '#2f6fb2';
  ctx.fillRect(520, 430, 60, 10);
  // korek box on counter
  if (!s.flags.korek) {
    ctx.fillStyle = '#a03d2d';
    ctx.fillRect(410, 440, 46, 28);
    ctx.fillStyle = '#fff6dd';
    ctx.fillRect(416, 446, 34, 16);
  }
  // floorboard glint (only after the lamp is lit)
  if (s.flags.pelita && !s.flags.koin) {
    ctx.fillStyle = '#ffe98a';
    ctx.beginPath();
    ctx.moveTo(765, 600); ctx.lineTo(775, 585); ctx.lineTo(785, 600); ctx.lineTo(775, 615);
    ctx.closePath(); ctx.fill();
  }
  // front door / shutter (centre-right of the room)
  ctx.fillStyle = s.flags.buka ? '#2c1a4e' : PAL.roof;
  ctx.fillRect(560, 380, 160, 160);
  ctx.strokeStyle = PAL.woodDark;
  ctx.lineWidth = 6;
  ctx.strokeRect(560, 380, 160, 160);
  if (!s.flags.buka) {
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    for (let y = 396; y < 540; y += 22) ctx.fillRect(566, y, 148, 5);
  }
  // painted sign above the front door
  ctx.fillStyle = '#2c1a4e';
  rr(ctx, 540, 346, 200, 34, 8); ctx.fill();
  ctx.fillStyle = '#ffd76a';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('WARUNG PELITA', 640, 369);
  // back door to kebun
  ctx.fillStyle = PAL.woodLight;
  ctx.fillRect(1150, 350, 100, 190);
  ctx.strokeStyle = PAL.woodDark;
  ctx.lineWidth = 5;
  ctx.strokeRect(1150, 350, 100, 190);
  // NPCs
  drawNenek(ctx, 305, 540);
  drawOren(ctx, 240, 560);
  // dusk wash
  ctx.fillStyle = PHASES[s.phase].amb;
  ctx.fillRect(0, 0, W, 636);
}

function drawKebun(ctx, s) {
  drawSky(ctx, s.phase);
  drawGround(ctx, '#5a7a3a', 'rgba(0,0,0,0.2)');
  // jambu tree
  ctx.fillStyle = '#4a2c17';
  ctx.fillRect(200, 300, 34, 170);
  ctx.fillStyle = PAL.leafDark;
  ellipse(ctx, 217, 280, 130, 90);
  ctx.fillStyle = PAL.leaf;
  ellipse(ctx, 217, 250, 100, 70);
  ctx.fillStyle = '#e2574c';
  ellipse(ctx, 160, 290, 8, 8);
  ellipse(ctx, 260, 260, 8, 8);
  ellipse(ctx, 210, 310, 8, 8);
  // chili beds
  ctx.fillStyle = '#3a2c1a';
  ctx.fillRect(520, 520, 220, 40);
  ctx.fillStyle = PAL.leaf;
  for (let x = 540; x < 730; x += 34) ellipse(ctx, x, 512, 16, 22);
  ctx.fillStyle = '#e2574c';
  ellipse(ctx, 560, 500, 5, 8);
  ellipse(ctx, 620, 496, 5, 8);
  ellipse(ctx, 690, 502, 5, 8);
  // small shed
  ctx.fillStyle = PAL.wood;
  ctx.fillRect(860, 380, 160, 160);
  ctx.fillStyle = PAL.roof;
  ctx.beginPath(); ctx.moveTo(840, 382); ctx.lineTo(940, 320); ctx.lineTo(1040, 382); ctx.fill();
  // oil can beside shed
  if (!s.flags.minyak) {
    ctx.fillStyle = '#8a8a8a';
    rr(ctx, 900, 490, 60, 50, 8); ctx.fill();
    ctx.fillStyle = '#5a5a5a';
    ctx.fillRect(946, 470, 22, 20);
  }
  // stool under the tree
  if (!s.flags.bangku) {
    ctx.fillStyle = PAL.wood;
    ctx.fillRect(220, 500, 120, 16);
    ctx.fillRect(232, 516, 12, 44);
    ctx.fillRect(316, 516, 12, 44);
  }
  // bucket
  ctx.fillStyle = '#7a7a8a';
  ctx.beginPath(); ctx.moveTo(1060, 500); ctx.lineTo(1140, 500); ctx.lineTo(1130, 556); ctx.lineTo(1070, 556); ctx.closePath(); ctx.fill();
  // path to dock (right) and door to warung (left)
  ctx.fillStyle = PAL.sand;
  ctx.beginPath(); ctx.moveTo(1180, 560); ctx.lineTo(1280, 560); ctx.lineTo(1280, 620); ctx.lineTo(1180, 620); ctx.closePath(); ctx.fill();
  ctx.fillStyle = PAL.woodLight;
  ctx.fillRect(30, 380, 90, 160);
  ctx.strokeStyle = PAL.woodDark;
  ctx.lineWidth = 5;
  ctx.strokeRect(30, 380, 90, 160);
  ctx.fillStyle = PHASES[s.phase].amb;
  ctx.fillRect(0, 0, W, 636);
}

function drawDock(ctx, s) {
  drawSky(ctx, s.phase);
  // river
  ctx.fillStyle = PHASES[s.phase].skyBot;
  ctx.fillRect(0, 420, W, 140);
  ctx.fillStyle = PAL.water;
  ctx.fillRect(0, 440, W, 120);
  ctx.strokeStyle = PAL.waterLight;
  ctx.lineWidth = 3;
  for (let x = 0; x < W; x += 120) {
    ctx.beginPath(); ctx.moveTo(x, 470 + (x % 240) / 8); ctx.quadraticCurveTo(x + 30, 462, x + 60, 470); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 40, 520); ctx.quadraticCurveTo(x + 70, 512, x + 100, 520); ctx.stroke();
  }
  // far bank
  ctx.fillStyle = '#2c4a2c';
  ctx.fillRect(0, 400, W, 26);
  ctx.fillStyle = PAL.leafDark;
  ellipse(ctx, 200, 396, 90, 26);
  ellipse(ctx, 900, 400, 120, 30);
  // wooden dock planks
  ctx.fillStyle = '#8a5a33';
  ctx.fillRect(0, 540, W, 96);
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  for (let x = 0; x < W; x += 80) ctx.fillRect(x, 540, 4, 96);
  // boat
  ctx.fillStyle = '#6b4226';
  ctx.beginPath();
  ctx.moveTo(620, 500); ctx.lineTo(880, 500); ctx.lineTo(850, 556); ctx.lineTo(650, 556);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#4a2c17';
  ctx.fillRect(700, 470, 12, 40);
  ctx.fillStyle = '#2f6fb2';
  ctx.beginPath(); ctx.moveTo(706, 400); ctx.lineTo(706, 470); ctx.lineTo(780, 470); ctx.closePath(); ctx.fill();
  if (s.flags.darto) {
    // lampion glowing on the boat
    ctx.fillStyle = '#e2574c';
    ellipse(ctx, 760, 430, 16, 20);
    const glow = ctx.createRadialGradient(760, 430, 8, 760, 430, 180);
    glow.addColorStop(0, 'rgba(255,180,80,0.5)');
    glow.addColorStop(1, 'rgba(255,180,80,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(580, 250, 360, 360);
  }
  // net pile
  ctx.strokeStyle = '#d9c9a3';
  ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    ctx.beginPath(); ctx.moveTo(1020 + i * 18, 550); ctx.lineTo(1040 + i * 16, 470); ctx.stroke();
  }
  drawDarto(ctx, 940, 540);
  ctx.fillStyle = PHASES[s.phase].amb;
  ctx.fillRect(0, 0, W, 636);
}

// ---------- Inventory icons (drawn, not images) ----------

function drawItemIcon(ctx, id, x, y, sz) {
  ctx.save();
  ctx.translate(x, y);
  const u = sz / 64;
  ctx.scale(u, u);
  switch (id) {
    case 'korek':
      ctx.fillStyle = '#a03d2d'; ctx.fillRect(8, 22, 48, 20);
      ctx.fillStyle = '#fff6dd'; ctx.fillRect(12, 26, 40, 12);
      ctx.fillStyle = '#e8b23a'; ctx.fillRect(14, 28, 8, 8);
      break;
    case 'bangku':
      ctx.fillStyle = '#6b4226'; ctx.fillRect(10, 26, 44, 10);
      ctx.fillRect(14, 36, 6, 20); ctx.fillRect(44, 36, 6, 20);
      break;
    case 'minyak':
      ctx.fillStyle = '#8a8a8a'; rr(ctx, 12, 20, 40, 34, 6); ctx.fill();
      ctx.fillStyle = '#5a5a5a'; ctx.fillRect(44, 12, 14, 12);
      break;
    case 'buku':
      ctx.fillStyle = '#e8b23a'; ctx.fillRect(14, 10, 36, 44);
      ctx.fillStyle = '#a03d2d'; ctx.fillRect(14, 10, 36, 6);
      ctx.fillStyle = '#fff'; ctx.fillRect(20, 24, 24, 3); ctx.fillRect(20, 32, 24, 3);
      break;
    case 'ikan':
      ctx.fillStyle = '#e8862e';
      ctx.beginPath(); ctx.ellipse(30, 32, 20, 10, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(48, 32); ctx.lineTo(60, 22); ctx.lineTo(60, 42); ctx.fill();
      ctx.fillStyle = '#2b1d12'; ellipse(ctx, 16, 30, 2, 2);
      break;
    case 'kunci':
      ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(24, 24, 10, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(32, 30); ctx.lineTo(52, 50); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(46, 44); ctx.lineTo(52, 50); ctx.moveTo(40, 50); ctx.lineTo(46, 56); ctx.stroke();
      break;
    case 'koin':
      ctx.fillStyle = '#e8b23a'; ellipse(ctx, 32, 32, 18, 18);
      ctx.fillStyle = '#a03d2d'; ellipse(ctx, 32, 32, 11, 11);
      ctx.fillStyle = '#e8b23a'; ellipse(ctx, 32, 32, 6, 6);
      break;
    case 'lampion':
      ctx.fillStyle = '#e2574c'; ellipse(ctx, 32, 32, 16, 20);
      ctx.fillStyle = '#ffd76a'; ellipse(ctx, 32, 32, 7, 10);
      ctx.fillStyle = '#8a6d2f'; ctx.fillRect(28, 10, 8, 6); ctx.fillRect(28, 48, 8, 6);
      break;
    case 'ikanSegar':
      ctx.fillStyle = '#63b3ed';
      ctx.beginPath(); ctx.ellipse(30, 32, 20, 10, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(48, 32); ctx.lineTo(60, 22); ctx.lineTo(60, 42); ctx.fill();
      ctx.fillStyle = '#fff'; ellipse(ctx, 16, 30, 2, 2);
      break;
  }
  ctx.restore();
}
