// Senja di Warung Pelita — tiny sound synth (WebAudio, no assets).
// One job: short blips for clicks, pickups, dialogue and success.

let audioCtx = null;
let muted = false;

function ac() {
  if (!audioCtx) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AC();
    } catch (e) { audioCtx = null; }
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function blip(freq, dur, type, vol, when) {
  if (muted) return;
  const c = ac();
  if (!c) return;
  const t = c.currentTime + (when || 0);
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type || 'sine';
  o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol || 0.08, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g);
  g.connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

function sfx(name) {
  switch (name) {
    case 'click': blip(660, 0.06, 'triangle', 0.05); break;
    case 'pickup': blip(520, 0.08, 'sine', 0.09); blip(780, 0.1, 'sine', 0.09, 0.07); break;
    case 'talk': blip(330, 0.07, 'sine', 0.06); blip(392, 0.07, 'sine', 0.06, 0.08); break;
    case 'success': blip(523, 0.12, 'sine', 0.1); blip(659, 0.12, 'sine', 0.1, 0.1); blip(784, 0.2, 'sine', 0.1, 0.2); break;
    case 'wrong': blip(220, 0.15, 'sawtooth', 0.04); break;
    case 'step': blip(180, 0.04, 'triangle', 0.03); break;
    case 'lamp': blip(880, 0.1, 'sine', 0.08); blip(1174, 0.25, 'sine', 0.08, 0.09); break;
  }
}
