// Senja di Warung Pelita — shared constants and palette.
// One job: every number and colour the rest of the game agrees on.

const W = 1280;
const H = 720;
const FLOOR_Y = 560;          // ground line the boy walks on
const UI_TOP_H = 46;          // top bar height
const INV_Y = 636;            // inventory strip top
const INV_H = 84;
const DLG_Y = 470;            // dialogue box top
const DLG_H = 150;

const SCENES = ['warung', 'kebun', 'dock'];

// Dusk phases: 0 senja (orange), 1 petang (purple), 2 malam (deep night).
// The sky, the lamps and the ending all read the phase from state.
const PHASES = [
  { name: 'Senja', skyTop: '#ff9a3d', skyMid: '#ff6b6b', skyBot: '#7b2d8b',
    sun: '#ffd76a', sunY: 300, amb: 'rgba(255,150,80,0.10)' },
  { name: 'Petang', skyTop: '#5b2a86', skyMid: '#c94b7c', skyBot: '#2c1a4e',
    sun: '#ff9e5e', sunY: 380, amb: 'rgba(120,60,160,0.12)' },
  { name: 'Malam', skyTop: '#0d1030', skyMid: '#1d2a5e', skyBot: '#3a1c5e',
    sun: '#f4ead5', sunY: 120, amb: 'rgba(20,20,60,0.25)' },
];

const PAL = {
  wood: '#6b4226', woodDark: '#4a2c17', woodLight: '#8a5a33',
  wall: '#f2d8a7', wallShade: '#d9b078',
  roof: '#a03d2d', roofDark: '#7c2d20',
  leaf: '#3f7a3a', leafDark: '#2c5a28', leafLight: '#6aa84f',
  water: '#2b6cb0', waterDark: '#1d4e80', waterLight: '#63b3ed',
  sand: '#d9b380', stone: '#8d8578',
  cloth: '#e2574c', cloth2: '#2f6fb2',
  ink: '#2b1d12', paper: '#fff6dd',
};

// Walk speed in px per second, and the interaction reach.
const WALK_SPEED = 260;
const REACH = 70;

// Grade bands for the ending screen (by interaction steps).
const GRADE_BANDS = [
  { max: 42, grade: 'S', line: 'Warung paling rapi sedesa!' },
  { max: 60, grade: 'A', line: 'Nenek bangga sekali.' },
  { max: 90, grade: 'B', line: 'Warung buka tepat waktu.' },
  { max: Infinity, grade: 'C', line: 'Warung buka juga akhirnya.' },
];
