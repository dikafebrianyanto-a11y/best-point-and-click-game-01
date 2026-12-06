// Senja di Warung Pelita — entrypoint (Node 22, no build step).
// Copies game/ and screenshots/ into the output directory and writes
// dossier.json with buildDossier from vendor/makefun-game.ts, exactly as
// the scorer rebuilds it. Never deletes the output directory itself:
// the grader mounts it, so only its contents are cleared.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = new URL('.', import.meta.url).pathname;
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// Clear the previous contents of the output directory, never the dir itself.
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

// Hand in the game and its screenshots.
for (const dir of ['game', 'screenshots']) {
  const src = join(repoRoot, dir);
  if (!existsSync(src)) throw new Error('missing directory: ' + dir);
  cpSync(src, join(outDir, dir), { recursive: true });
}

// The dossier must be byte for byte what buildDossier writes from them.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);

console.log('wrote ' + outDir + '/dossier.json (' + dossier.length + ' bytes)');
