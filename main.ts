// VIETSTAT ATLAS — Entrypoint for make.fun's national statistics site competition (Node 22, stdlib only).
// Copies static app/ and browser-captured screenshots/ into MAKEFUN_OUTPUT_DIR (or /output), normalizes
// read permissions for sandbox collection, and writes dossier.json via vendor/makefun-frontend.ts.

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

try {
  process.umask(0o022);
} catch {
  // Ignore in environments where process.umask is restricted
}

function ensureChildWorldReadable(targetPath: string): void {
  const info = statSync(targetPath);
  if (info.isDirectory()) {
    try {
      chmodSync(targetPath, 0o755);
    } catch {}
    for (const child of readdirSync(targetPath)) {
      ensureChildWorldReadable(join(targetPath, child));
    }
  } else {
    try {
      chmodSync(targetPath, 0o644);
    } catch {}
  }
}

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outputDir, 'app'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });

const screenshotsSrc = join(repoRoot, 'screenshots');
if (existsSync(screenshotsSrc)) {
  cpSync(screenshotsSrc, join(outputDir, 'screenshots'), { recursive: true });
}

const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
} as const;

const dossierBytes = buildDossier(outputDir, DOSSIER_CAPS);

writeFileSync(join(outputDir, 'dossier.json'), dossierBytes);
for (const entry of readdirSync(outputDir)) {
  ensureChildWorldReadable(join(outputDir, entry));
}
