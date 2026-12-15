// Mata Elang hand-in: stage the game and its four judge screenshots
// into the output folder, then build the dossier the judge reads.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(out, { recursive: true });
for (const folder of ['game', 'screenshots']) {
  cpSync(join(here, folder), join(out, folder), { recursive: true });
}

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(out, 'dossier.json'), dossier);
console.log(`mata elang spot-the-difference (8 levels): game/ + 4 screenshots staged, dossier.json ${dossier.length} bytes -> ${out}`);
