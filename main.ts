// Data Desa — program penyerahan (Node 22, pustaka standar saja).
// Menyalin app/ dan screenshots/ dari samping berkas ini ke /output
// lalu menulis /output/dossier.json dengan pustaka make.fun yang
// divendor di vendor/makefun-frontend.ts. Berkas vendor itu dibiarkan
// apa adanya: pemeriksa membandingkan dossier dengan salinannya sendiri.
//
// Di luar wadah penilai, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// Batas pemeriksa (gate.json): hanya text_max_bytes yang membentuk isi;
// batas lain menolak entri yang memang akan ditolak pemeriksa
// (lebih dari 4 tangkapan layar atau satu di atas 256 KiB; app/ di atas
// 993 berkas-direktori atau 16 MiB — dihitung bersama batas /output).
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

// Ringkasan singkat agar kegagalan terlihat tanpa membuka berkas.
console.log(`Data Desa: app/ dan screenshots/ disalin ke ${out}, dossier.json ditulis.`);
