/**
 * Fondo de aurora de la portada, uno por tema. Se rasteriza aquí en vez de
 * dibujarlo en el DOM: son unas 170 bandas con desenfoque, y así el navegador
 * solo estira una imagen pequeña. Como todo es borroso, 480x338 basta para
 * cualquier ancho.
 *
 * Uso: pnpm aurora
 */
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const out = join(dirname(fileURLToPath(import.meta.url)), "../public");

// [banda central, su final, banda alta, banda derecha] y factor de opacidad.
const THEMES = {
  light: { colors: ["#5fe3bd", "#d9f28a", "#a9ecd2", "#fde68a"], k: 1.1 },
  dark: { colors: ["#2dd4bf", "#a7f3d0", "#17908a", "#ff9f87"], k: 1 },
};

const gradient = (id, from, opacity, to) =>
  `<linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${from}" stop-opacity="0"/><stop offset="0.75" stop-color="${from}" stop-opacity="${opacity}"/><stop offset="1" stop-color="${to}" stop-opacity="0"/></linearGradient>`;

const band = (x, bottom, height, id, opacity) =>
  `<rect x="${x}" y="${(bottom - height).toFixed(0)}" width="20" height="${height}" fill="url(#${id})" opacity="${opacity.toFixed(2)}"/>`;

for (const [theme, { colors, k }] of Object.entries(THEMES)) {
  const [a, b, c, z] = colors;
  const bands = Array.from({ length: 80 }, (_, n) => {
    // Ocho bandas de sobra por lado, que luego se recortan: en el borde del
    // lienzo el desenfoque no tiene de dónde tomar color y aclara.
    const i = n - 8;
    const x = i * 20;
    return [
      band(x, 470 + 120 * Math.sin(i / 9 + 2), 420, "b", 0.35 + 0.35 * Math.sin(i / 5 + 1) ** 2),
      band(x, 300 + 110 * Math.sin(i / 7) + 40 * Math.sin(i / 2.3), 300, "a", Math.max(0.1, 0.15 + (i / 64) * 0.7)),
      i > 34 ? band(x, 250 + 90 * Math.sin(i / 6 + 4), 240, "c", Math.min(0.9, (i - 34) / 22)) : "",
    ].join("");
  }).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="338" viewBox="-160 0 1600 900"><defs><filter id="f" x="0" y="0" width="1" height="1"><feGaussianBlur stdDeviation="16 6"/></filter>${gradient("a", a, 0.45 * k, b)}${gradient("b", c, 0.5 * k, c)}${gradient("c", z, 0.42 * k, z)}</defs><g filter="url(#f)">${bands}</g></svg>`;
  const { size } = await sharp(Buffer.from(svg))
    .extract({ left: 60, top: 0, width: 480, height: 338 })
    .webp({ quality: 80, alphaQuality: 90, effort: 6 }).toFile(join(out, `aurora-${theme}.webp`));
  console.log(`public/aurora-${theme}.webp: ${(size / 1024).toFixed(1)} KB`);
}
