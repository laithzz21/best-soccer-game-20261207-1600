// Ember Cup Soccer — hand-in program (Node 22, standard library only).
// Copies the offline browser game in game/ and its screenshots/ beside this
// file into the output directory (/output in the grader, or
// MAKEFUN_OUTPUT_DIR locally), then writes dossier.json there with the
// vendored make.fun library so the judge reads exactly what was handed in.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Gate caps from the competition rules: dossier text, screenshot count and
// size, and the game tree's file count, total bytes and path length.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const from = join(repoDir, name);
  if (!existsSync(from)) throw new Error(`missing ${name}/ beside main.ts`);
  cpSync(from, join(outputDir, name), { recursive: true });
}

// Fail loudly on a malformed repo instead of handing in a partial entry:
// the gate needs game/index.html plus 3-4 screenshots.
if (!existsSync(join(repoDir, 'game', 'index.html'))) {
  throw new Error('game/index.html is missing beside main.ts');
}

mkdirSync(outputDir, { recursive: true });
copyTree('game');
copyTree('screenshots');

try {
  const dossier = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log(`Ember Cup Soccer handed in: game/, screenshots/, dossier.json (${dossier.length} bytes)`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: dossier refused: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
