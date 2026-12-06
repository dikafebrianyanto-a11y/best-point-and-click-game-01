// Senja di Warung Pelita — game state.
// One job: hold the truth (screen, scene, flags, inventory) and nothing else.

function freshState() {
  return {
    screen: 'title',          // 'title' | 'play' | 'ending'
    scene: 'warung',
    phase: 0,                 // 0 senja, 1 petang, 2 malam
    px: 640,                  // Raka's x (feet)
    pdir: 1,                  // facing: 1 right, -1 left
    walking: false,
    walkTarget: null,         // {x, then} — arrival callback
    walkT: 0,                 // walk animation clock
    inv: [],                  // item ids, in pickup order
    selected: null,           // selected inventory item id
    flags: {},                // puzzle flags: korek, bangku, minyak, buku, ikan, oren, kunci, pelita, koin, gudang, lampion, darto, buka
    dlg: null,                // {who, line} or null
    dlgQueue: [],             // lines waiting to be shown
    toast: null,              // small one-line message {text, until}
    steps: 0,                 // interactions, for the ending grade
    startedAt: 0,
    endedAt: 0,
    hover: null,              // hovered hotspot id
    mouse: { x: 0, y: 0 },
    grade: null,
  };
}

let S = freshState();

function hasItem(id) { return S.inv.indexOf(id) >= 0; }

function giveItem(id) {
  if (!hasItem(id)) S.inv.push(id);
}

function takeItem(id) {
  const i = S.inv.indexOf(id);
  if (i >= 0) S.inv.splice(i, 1);
  if (S.selected === id) S.selected = null;
}

function tasksDone() {
  return TASKS.filter(t => S.flags[t.id]).length;
}

function allTasksDone() {
  // Every task except opening itself — opening is the reward, not a requirement.
  return TASKS.filter(t => t.id !== 'buka').every(t => S.flags[t.id]);
}

function showToast(text) {
  S.toast = { text: text, until: performance.now() + 2600 };
}

function say(who, line) {
  S.dlg = { who: who, line: line };
  sfx('talk');
}

function queueLines(lines) {
  // lines: [[who, line], ...] — first shows now, rest on click.
  S.dlgQueue = lines.slice();
  const first = S.dlgQueue.shift();
  if (first) say(first[0], first[1]);
}

function advanceDialogue() {
  if (!S.dlg) return false;
  const next = S.dlgQueue.shift();
  if (next) { say(next[0], next[1]); return true; }
  S.dlg = null;
  return true;
}

// ---- Screenshot presets (?shot=1..4): real game states, rendered by the
// same code path as play, so the screenshots are honest renders. ----
function applyShot(n) {
  S.screen = 'play';
  S.startedAt = performance.now() - 1000;
  if (n === 1) {
    // Start: warung at dusk, Nenek's opening line, empty inventory.
    S.scene = 'warung'; S.phase = 0; S.px = 850;
    queueLines(INTRO_LINES);
  } else if (n === 2) {
    // Mid-game: lamp lit, book found, Nenek remembers; inventory visible.
    S.scene = 'warung'; S.phase = 1; S.px = 700;
    S.flags = { korek: true, bangku: true, buku: true, pelita: true };
    S.inv = ['korek', 'bangku', 'buku'];
    say('Nenek Pelita', 'Buku resepku ketemu! Ini ikan goreng untuk Si Oren. Dia pasti mau kunci itu.');
  } else if (n === 3) {
    // Dock at night: lampion ready, Pak Darto waiting, inventory full.
    // No dialogue line here — shots 1 and 2 already show one — so Raka,
    // the boat and the dock stay visible above the inventory strip.
    S.scene = 'dock'; S.phase = 2; S.px = 450;
    S.flags = { korek: true, bangku: true, buku: true, ikan: true, oren: true, kunci: true, pelita: true, koin: true, gudang: true, lampion: true };
    S.inv = ['kunci', 'koin', 'lampion'];
  } else if (n === 4) {
    // Ending: night market open, grade S.
    S.screen = 'ending'; S.phase = 2;
    S.flags = { korek: true, bangku: true, buku: true, ikan: true, oren: true, kunci: true, pelita: true, koin: true, gudang: true, lampion: true, darto: true, buka: true };
    S.inv = ['ikanSegar'];
    S.steps = 38;
    S.startedAt = performance.now() - 5 * 60 * 1000;
    S.endedAt = performance.now();
    S.grade = 'S';
  }
}
