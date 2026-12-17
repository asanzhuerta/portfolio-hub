// Imports SwipeSort's logo, social preview, screenshots and interactive mock-up
// from its own repo for the project page.
//
//   npm run swipesort                       (reads ../SwipeSort)
//   npm run swipesort -- "C:\path\to\SwipeSort"
//
// The mock-up is a static page. Here its type is served from this site instead of
// Google Fonts, so opening it makes no third-party requests (see the cookie policy).
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import sharp from "sharp";

const root = resolve(import.meta.dirname, "..");
const source = resolve(process.argv[2] ?? join(root, "..", "SwipeSort"));
const outDir = join(root, "public", "projects", "swipesort");

if (!existsSync(join(source, "branding", "logo.svg"))) {
  console.error(`No encuentro el repo de SwipeSort en ${source}. Pásale la ruta:\n  npm run swipesort -- C:\\ruta\\SwipeSort`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });

copyFileSync(join(source, "branding", "logo.svg"), join(outDir, "logo.svg"));
await sharp(join(source, "branding", "social-preview.png"))
  .resize(1200, 630, { fit: "cover" })
  .png({ compressionLevel: 9, palette: false })
  .toFile(join(outDir, "og.png"));

for (const name of ["carta", "duplicado", "proyecto", "resumen"]) {
  for (const lang of ["es", "en"]) {
    copyFileSync(join(source, "docs", "capturas", `${name}-${lang}.webp`), join(outDir, `${name}-${lang}.webp`));
  }
}

const face = (family, weight, file, extra = "") =>
  `@font-face{font-family:"${family}";font-weight:${weight};${extra}font-display:swap;src:url(fonts/${file}.woff2) format("woff2")}`;
const fonts = [
  face("Archivo", 600, "ArchivoSemiExpanded-SemiBold", "font-stretch:112.5%;"),
  face("Archivo", 700, "ArchivoSemiExpanded-Bold", "font-stretch:112.5%;"),
  face("IBM Plex Sans", 400, "IBMPlexSans-Regular"),
  face("IBM Plex Sans", 500, "IBMPlexSans-Medium"),
  face("IBM Plex Mono", 400, "IBMPlexMono-Regular"),
].join("\n");

const googleFonts = /<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^>]*>/;
const page = readFileSync(join(source, "docs", "maqueta", "index.html"), "utf8");
if (!googleFonts.test(page)) throw new Error("La maqueta ya no carga Google Fonts: revisa este script.");
writeFileSync(
  join(outDir, "maqueta.html"),
  page.replace(googleFonts, `<link rel="icon" href="logo.svg">\n<style>\n${fonts}\n</style>`),
);

console.log(`SwipeSort importado desde ${source}`);
