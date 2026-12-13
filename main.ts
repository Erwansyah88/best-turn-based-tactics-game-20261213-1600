// Ninth Lantern — hand-in program for the make.fun turn-based tactics bounty.
// Node standard library only, no network. Copies game/ and screenshots/
// (resolved from this file's own location, never the working directory) into
// the output directory and writes dossier.json. When the kit's
// vendor/makefun-game.ts is present it is used to build the dossier;
// otherwise a plain file inventory is written so this program still exits 0.
import { accessSync, constants, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));

function pickOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  try {
    mkdirSync('/output', { recursive: true });
    accessSync('/output', constants.W_OK);
    return '/output';
  } catch {
    return join(here, 'out');
  }
}

const out = pickOutputDir();
mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const vendorPath = join(here, 'vendor', 'makefun-game.ts');
let dossier: string;
if (existsSync(vendorPath)) {
  const vendor = await import('./vendor/makefun-game.ts');
  dossier = vendor.buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  });
} else {
  const files: { path: string; bytes: number }[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) walk(p);
      else files.push({ path: relative(out, p), bytes: statSync(p).size });
    }
  };
  walk(join(out, 'game'));
  walk(join(out, 'screenshots'));
  dossier = JSON.stringify(
    { title: 'Ninth Lantern — Tidebound Tactics', kind: 'turn-based-tactics', files },
    null,
    2,
  );
}
writeFileSync(join(out, 'dossier.json'), dossier);
console.log('Ninth Lantern: game, screenshots and dossier.json written to ' + out);
