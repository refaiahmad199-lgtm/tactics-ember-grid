// Ember Grid — hand-in program for the make.fun turn-based tactics bounty.
// Copies this repository's static game/ and screenshots/ to /output (or
// MAKEFUN_OUTPUT_DIR outside the grader) and writes /output/dossier.json
// with the vendored make.fun library, exactly as the kit starter does.
// The game itself is one self-contained game/index.html: no build step,
// no network, keyboard + mouse. Node standard library only.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail loudly before copying if the entry is incomplete: the game page must
// exist and screenshots/ must hold 3-4 JPEG/PNG renders, each under 256 KiB.
const problems: string[] = [];
if (!existsSync(join(here, 'game', 'index.html'))) problems.push('game/index.html is missing');
const shots = existsSync(join(here, 'screenshots'))
  ? readdirSync(join(here, 'screenshots')).filter((n) => /\.(jpe?g|png)$/i.test(n)).sort()
  : [];
if (shots.length < 3 || shots.length > 4) problems.push(`screenshots/ holds ${shots.length} images (want 3-4)`);
let shotBytes = 0;
for (const name of shots) {
  const bytes = statSync(join(here, 'screenshots', name)).size;
  shotBytes += bytes;
  if (bytes > 262144) problems.push(`screenshots/${name} is ${bytes} bytes (max 262144)`);
}
if (problems.length > 0) {
  console.error('main.ts: entry incomplete:\n  ' + problems.join('\n  '));
  process.exit(1);
}
const gameBytes = statSync(join(here, 'game', 'index.html')).size;
console.log(`Ember Grid: game/index.html ${gameBytes} bytes, ${shots.length} screenshots (${shotBytes} bytes): ${shots.join(', ')}`);

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps, as in the kit starter: refuse locally what the
// scorer would refuse (over 4 screenshots or one over 256 KiB, and so on).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('Ember Grid handed in: game/ + screenshots/ copied, dossier.json written.');
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error('main.ts: no dossier.json written: ' + err.message);
  process.exitCode = 1;
}
