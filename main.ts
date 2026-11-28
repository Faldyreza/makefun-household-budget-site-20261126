// RUMAH TANGGA — program entri (Node 22, pustaka standar saja).
//
// Situsnya adalah file statis di app/ (HTML + CSS + JS vanilla, tanpa build step,
// tanpa request jaringan) dan tangkapan layarnya di screenshots/. Program ini
// menyerahkan keduanya ke /output dan menulis /output/dossier.json memakai
// buildDossier dari vendor/makefun-frontend.ts (salinan kit, tidak diubah).
// Di luar grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Dua kali jalan harus menulis byte yang sama: direktori output dibersihkan
// dulu supaya tidak ada sisa jalan sebelumnya yang ikut tersalin.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Bersihkan output lama agar hasil jalan ini hanya berisi apa yang diserahkan.
rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

const appDir = join(repoRoot, 'app');
if (!existsSync(appDir)) throw new Error('app/ tidak ditemukan di ' + repoRoot);
cpSync(appDir, join(outDir, 'app'), { recursive: true });

const shotsDir = join(repoRoot, 'screenshots');
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(outDir, 'screenshots'), { recursive: true });
}

// Batas mengikuti gate scorer: teks dossier maks 160 KiB, maks 4 screenshot
// @ 256 KiB, app/ maks 993 entri dan 16 MiB.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);
