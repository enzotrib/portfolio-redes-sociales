// Genera imágenes de placeholder (SVG) para las piezas del portafolio.
// Reemplazá cada archivo por una imagen real y actualizá la ruta en src/data/portfolio.ts.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = join(process.cwd(), "public", "placeholders");
mkdirSync(outDir, { recursive: true });

const sizes = {
  carousel: [1080, 1350], // 4:5
  reel: [1080, 1920], // 9:16
  portrait: [1000, 1250], // 4:5
};

function placeholder({ file, w, h, label, sub }) {
  const pad = Math.round(w * 0.07);
  const labelSize = Math.round(w * 0.058);
  const subSize = Math.round(w * 0.026);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#17171b"/>
      <stop offset="0.55" stop-color="#101014"/>
      <stop offset="1" stop-color="#0a0a0c"/>
    </linearGradient>
    <pattern id="grid" width="${Math.round(w / 12)}" height="${Math.round(w / 12)}" patternUnits="userSpaceOnUse">
      <path d="M ${Math.round(w / 12)} 0 L 0 0 0 ${Math.round(w / 12)}" fill="none" stroke="#ffffff" stroke-opacity="0.035" stroke-width="1.5"/>
    </pattern>
    <radialGradient id="glow" cx="0.5" cy="0.42" r="0.62">
      <stop offset="0" stop-color="#c8a97e" stop-opacity="0.13"/>
      <stop offset="1" stop-color="#c8a97e" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  <rect width="${w}" height="${h}" fill="url(#grid)"/>
  <rect width="${w}" height="${h}" fill="url(#glow)"/>
  <rect x="${pad / 2}" y="${pad / 2}" width="${w - pad}" height="${h - pad}" fill="none" stroke="#ffffff" stroke-opacity="0.07" stroke-width="2"/>
  <g fill="#c8a97e" fill-opacity="0.85">
    <circle cx="${w / 2}" cy="${h / 2 - labelSize * 1.9}" r="${w * 0.012}"/>
  </g>
  <text x="50%" y="50%" text-anchor="middle" font-family="Segoe UI, Helvetica, Arial, sans-serif"
    font-size="${labelSize}" font-weight="600" letter-spacing="-0.02em" fill="#e9e9ee">${label}</text>
  <text x="50%" y="${h / 2 + labelSize * 1.1}" text-anchor="middle" font-family="Segoe UI, Helvetica, Arial, sans-serif"
    font-size="${subSize}" letter-spacing="0.18em" fill="#8d8d99">${sub}</text>
  <text x="${pad}" y="${h - pad}" font-family="Segoe UI, Helvetica, Arial, sans-serif"
    font-size="${subSize * 0.85}" letter-spacing="0.2em" fill="#6f6f7a">PLACEHOLDER</text>
</svg>
`;
  writeFileSync(join(outDir, file), svg, "utf8");
}

const items = [
  { file: "work-indumentaria-1.svg", size: "carousel", label: "Carrusel · lookbook", sub: "INDUMENTARIA" },
  { file: "work-indumentaria-2.svg", size: "carousel", label: "Carrusel · producto", sub: "INDUMENTARIA" },
  { file: "work-indumentaria-3.svg", size: "carousel", label: "Carrusel · lifestyle", sub: "INDUMENTARIA" },
  { file: "work-cafe-1.svg", size: "carousel", label: "Carrusel · apertura", sub: "CAFÉ DE ESPECIALIDAD" },
  { file: "work-cafe-2.svg", size: "carousel", label: "Carrusel · equipo", sub: "CAFÉ DE ESPECIALIDAD" },
  { file: "work-cafe-3.svg", size: "carousel", label: "Carrusel · menú", sub: "CAFÉ DE ESPECIALIDAD" },
  { file: "work-arquitectura-1.svg", size: "carousel", label: "Carrusel · obra", sub: "ARQUITECTURA" },
  { file: "work-arquitectura-2.svg", size: "carousel", label: "Carrusel · detalle", sub: "ARQUITECTURA" },
  { file: "work-arquitectura-3.svg", size: "carousel", label: "Carrusel · equipo", sub: "ARQUITECTURA" },
  { file: "work-finanzas-1.svg", size: "carousel", label: "Carrusel · educación", sub: "FINTECH" },
  { file: "work-finanzas-2.svg", size: "carousel", label: "Carrusel · tips", sub: "FINTECH" },
  { file: "work-finanzas-3.svg", size: "carousel", label: "Carrusel · testimonio", sub: "FINTECH" },
  { file: "reel-1.svg", size: "reel", label: "Reel 01", sub: "9:16" },
  { file: "reel-2.svg", size: "reel", label: "Reel 02", sub: "9:16" },
  { file: "reel-3.svg", size: "reel", label: "Reel 03", sub: "9:16" },
  { file: "reel-4.svg", size: "reel", label: "Reel 04", sub: "9:16" },
  { file: "reel-5.svg", size: "reel", label: "Reel 05", sub: "9:16" },
  { file: "reel-6.svg", size: "reel", label: "Reel 06", sub: "9:16" },
  { file: "retrato.svg", size: "portrait", label: "Tu foto", sub: "RETRATO" },
];

for (const item of items) {
  const [w, h] = sizes[item.size];
  placeholder({ ...item, w, h });
}

console.log(`OK: ${items.length} placeholders en public/placeholders`);
