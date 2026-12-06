// Senja di Warung Pelita — story data: items, scenes, hotspots, dialogue.
// One job: everything the player can read, pick up, or talk to.
// Behaviour lives in main.js; this file only describes the world.

const ITEMS = {
  korek:   { name: 'Korek Api',   blurb: 'Korek kayu, masih penuh.' },
  bangku:  { name: 'Bangku Kayu',  blurb: 'Bangku pendek peninggalan kakek.' },
  minyak:  { name: 'Minyak Tanah', blurb: 'Kaleng minyak untuk pelita.' },
  buku:    { name: 'Buku Resep',   blurb: 'Resep rahasia Nenek Pelita.' },
  ikan:    { name: 'Ikan Goreng',  blurb: 'Ikan goreng kesukaan Si Oren.' },
  kunci:   { name: 'Kunci Gudang', blurb: 'Kunci besi berkarat.' },
  koin:    { name: 'Koin Lama',    blurb: 'Koin kuno dari bawah lantai.' },
  lampion: { name: 'Lampion',      blurb: 'Lampion kertas merah.' },
  ikanSegar: { name: 'Ikan Segar', blurb: 'Hadiah dari Pak Darto.' },
};

const TASKS = [
  { id: 'pelita',  text: 'Nyalakan pelita warung' },
  { id: 'buku',    text: 'Ambil buku resep dari rak' },
  { id: 'oren',    text: 'Beri makan Si Oren' },
  { id: 'gudang',  text: 'Buka pintu gudang' },
  { id: 'darto',   text: 'Terangi perahu Pak Darto' },
  { id: 'buka',    text: 'Buka warung untuk pasar malam' },
];

// Hotspots. x/y/w/h are canvas pixels. `kind` decides the cursor verb:
// npc -> "Bicara", item -> "Ambil", door -> "Buka", exit -> "Pergi", prop -> "Lihat".
// `when` (optional) hides the hotspot until the flag is true.
const HOTSPOTS = [
  // ---- Warung (interior) ----
  { id: 'nenek', scene: 'warung', x: 250, y: 330, w: 110, h: 200, kind: 'npc',
    label: 'Nenek Pelita', desc: 'Nenek sedang menghitung dagangan.' },
  { id: 'pelita', scene: 'warung', x: 600, y: 90, w: 90, h: 130, kind: 'prop',
    label: 'Pelita Gantung', desc: 'Pelita kuningan. Sumbu kering, minyaknya habis.' },
  { id: 'rak', scene: 'warung', x: 980, y: 180, w: 180, h: 170, kind: 'prop',
    label: 'Rak Buku', desc: 'Buku resep Nenek ada di rak paling atas. Terlalu tinggi.' },
  { id: 'gudang', scene: 'warung', x: 60, y: 330, w: 110, h: 210, kind: 'door',
    label: 'Pintu Gudang', desc: 'Pintu gudang terkunci. Kuncinya entah di mana.' },
  { id: 'oren', scene: 'warung', x: 180, y: 500, w: 120, h: 70, kind: 'npc',
    label: 'Si Oren', desc: 'Kucing oranye gemuk. Matanya mengikutimu.' },
  { id: 'korek', scene: 'warung', x: 400, y: 430, w: 90, h: 60, kind: 'item',
    label: 'Korek Api', take: 'korek', desc: 'Sekotak korek api di atas meja kasir.' },
  { id: 'papan', scene: 'warung', x: 700, y: 585, w: 130, h: 40, kind: 'prop',
    label: 'Papan Lantai', when: 'pelita', desc: 'Ada yang berkilau di celah papan.' },
  { id: 'kasir', scene: 'warung', x: 430, y: 380, w: 170, h: 150, kind: 'prop',
    label: 'Meja Kasir', desc: 'Meja kasir kayu jati. Laci masih terkunci.' },
  { id: 'pintuKebun', scene: 'warung', x: 1150, y: 350, w: 100, h: 200, kind: 'exit',
    label: 'Ke Kebun', to: 'kebun', desc: 'Pintu belakang menuju kebun.' },
  { id: 'bukaWarung', scene: 'warung', x: 560, y: 380, w: 160, h: 160, kind: 'door',
    label: 'Pintu Warung', desc: 'Pintu depan warung. Pasar malam hampir buka.' },

  // ---- Kebun (alley garden behind the warung) ----
  { id: 'bangku', scene: 'kebun', x: 220, y: 470, w: 120, h: 90, kind: 'item',
    label: 'Bangku Kayu', take: 'bangku', desc: 'Bangku pendek di bawah pohon jambu.' },
  { id: 'minyak', scene: 'kebun', x: 900, y: 480, w: 100, h: 80, kind: 'item',
    label: 'Kaleng Minyak', take: 'minyak', desc: 'Kaleng minyak tanah di samping gudang kecil.' },
  { id: 'cabai', scene: 'kebun', x: 520, y: 460, w: 220, h: 100, kind: 'prop',
    label: 'Bedeng Cabai', desc: 'Cabai merah Nenek tumbuh subur.' },
  { id: 'ember', scene: 'kebun', x: 1060, y: 500, w: 80, h: 60, kind: 'prop',
    label: 'Ember & Gayung', desc: 'Ember air untuk menyiram tanaman.' },
  { id: 'jalanDock', scene: 'kebun', x: 1180, y: 380, w: 90, h: 180, kind: 'exit',
    label: 'Ke Dermaga', to: 'dock', desc: 'Jalan setapak ke dermaga sungai.' },
  { id: 'pintuWarung2', scene: 'kebun', x: 30, y: 380, w: 90, h: 180, kind: 'exit',
    label: 'Ke Warung', to: 'warung', desc: 'Pintu belakang warung.' },

  // ---- Dermaga (riverside dock) ----
  { id: 'darto', scene: 'dock', x: 880, y: 330, w: 120, h: 210, kind: 'npc',
    label: 'Pak Darto', desc: 'Nelayan tua, menambal jaring di perahunya.' },
  { id: 'perahu', scene: 'dock', x: 620, y: 430, w: 260, h: 130, kind: 'prop',
    label: 'Perahu Pak Darto', desc: 'Perahu kayu. Lampunya padam, gelap sekali.' },
  { id: 'jaring', scene: 'dock', x: 1020, y: 460, w: 150, h: 90, kind: 'prop',
    label: 'Jaring Ikan', desc: 'Jaring yang sedang ditambal Pak Darto.' },
  { id: 'sungai', scene: 'dock', x: 80, y: 420, w: 420, h: 130, kind: 'prop',
    label: 'Sungai', desc: 'Sungai mengalir pelan. Ikan-ikan melompat di kejauhan.' },
  { id: 'jalanKebun', scene: 'dock', x: 30, y: 380, w: 90, h: 180, kind: 'exit',
    label: 'Ke Kebun', to: 'kebun', desc: 'Jalan setapak kembali ke kebun.' },
];

// ---- Dialogue: NPCs remember what you did. Each function returns the
// current line for the NPC, based on the flags in state. ----
function dlgNenek(s) {
  if (s.flags.buka) return ['Nenek Pelita', 'Warung sudah buka, Raka. Pasar malam menanti kita!'];
  if (s.flags.darto) return ['Nenek Pelita', 'Pak Darto sudah dapat lampu ya? Kamu anak baik. Sekarang buka warungnya!'];
  if (s.flags.gudang) return ['Nenek Pelita', 'Lampionnya ada di gudang, kan? Bawa ke Pak Darto, biar perahunya terang.'];
  if (s.flags.pelita) return ['Nenek Pelita', 'Pelitanya menyala! Warung jadi hangat lagi. Sekarang buka gudangnya, Nak.'];
  if (s.flags.oren) return ['Nenek Pelita', 'Si Oren sudah makan? Bagus. Dia yang menyembunyikan kunci gudang, tahu?'];
  if (s.flags.buku) return ['Nenek Pelita', 'Buku resepku ketemu! Ini ikan goreng untuk Si Oren. Dia pasti mau kunci itu.'];
  return ['Nenek Pelita', 'Raka, pasar malam buka sebentar lagi. Nyalakan pelita, ambil buku resepku di rak, lalu buka gudang. Bisa, kan?'];
}

function dlgDarto(s) {
  if (s.flags.darto) return ['Pak Darto', 'Lampionmu terang sekali! Ini ikan segar, untuk Nenek. Terima kasih, Nak.'];
  if (s.flags.lampion) return ['Pak Darto', 'Kamu bawa lampion? Pasang di perahu saya, Nak. Gelap begini saya tak berani melaut.'];
  return ['Pak Darto', 'Selamat sore, Raka. Perahu saya gelap, lampunya mati. Kalau ada lampu, saya bisa melaut malam ini.'];
}

function dlgOren(s) {
  if (s.flags.oren) return ['Si Oren', 'Meong~ (Si Oren menggosokkan kepalanya ke kakimu, puas.)'];
  if (s.flags.ikan) return ['Si Oren', 'Meong! (Si Oren mencium bau ikan goreng dari sakumu.)'];
  return ['Si Oren', 'Meong. (Si Oren duduk di depan pintu gudang dan tidak mau pergi.)'];
}

const INTRO_LINES = [
  ['Raka', 'Sore ini aku harus membantu Nenek membuka warung sebelum pasar malam.'],
  ['Nenek Pelita', 'Raka! Pelita belum menyala, buku resep masih di rak, gudang masih terkunci. Ayo bergerak!'],
];
