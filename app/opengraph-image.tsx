import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Andre Renzo Añazco Huamanquispe, full-stack developer in Arequipa, Peru";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Same crack geometry as components/motion/CrackLoop.tsx (frame 0), drawn bolder for a small preview card.
const hash = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const sm = (x: number) => x * x * (3 - 2 * x);
const cl = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const GREYS = ["#c4c4c8", "#a1a1aa", "#8a8d92", "#71717a", "#5b5e64", "#3f3f46"];

function crack(Z: { x: number; y: number; w: number; h: number }, s: number) {
  const spine = (y: number) => { const u = (y - Z.y) / 28, j = Math.floor(u), o = (k: number) => (hash(k * 7.31 + 2) - 0.5) * Z.w * 0.09; return Z.x + Z.w / 2 + mix(o(j), o(j + 1), sm(u - j)); };
  const width = (y: number) => { const v = (y - Z.y) / 38, j = Math.floor(v), n = (k: number) => 0.55 + 0.9 * hash(k * 3.7 + 9); return Z.w * 0.11 * mix(n(j), n(j + 1), sm(v - j)) * Math.sin(Math.PI * cl((y - Z.y) / Z.h)) ** 0.5; };
  const br = [[0.36, 0.9, -0.45, 0.32, 0.05], [0.64, -0.85, 0.5, 0.3, 0.045], [0.2, -0.8, -0.6, 0.16, 0.03], [0.8, 0.75, 0.65, 0.14, 0.03]].map(([u, dx, dy, L, w]) => {
    const y = Z.y + Z.h * u, n = Math.hypot(dx, dy); return { x: spine(y), y, dx: dx / n, dy: dy / n, L: L * Z.w, w: w * Z.w };
  });
  const out: { x: number; y: number; c: string }[] = [];
  for (let y = Z.y + s / 2, r = 0; y < Z.y + Z.h; y += s, r++) for (let x = Z.x + s / 2, q = 0; x < Z.x + Z.w; x += s, q++) {
    const id = r * 1009 + q, rag = (hash(id + 0.4) - 0.5) * s * 1.1;
    let inn = Math.abs(x - spine(y)) < width(y) + rag;
    if (!inn) for (const b of br) {
      const px = x - b.x, py = y - b.y, a = cl((px * b.dx + py * b.dy) / b.L);
      if (Math.hypot(px - b.dx * a * b.L, py - b.dy * a * b.L) < b.w * (1 - a) + rag * 0.6) { inn = true; break; }
    }
    if (inn) out.push({ x, y, c: GREYS[(hash(id) * GREYS.length) | 0] });
  }
  return out;
}

export default async function Image() {
  const font = await readFile(join(process.cwd(), "assets/Syncopate-Bold.ttf"));
  const dots = crack({ x: 720, y: 60, w: 420, h: 510 }, 10);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#fafaf9", fontFamily: "Syncopate" }}>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", left: 0, top: 0 }}>
          {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={3.4} fill={d.c} />)}
        </svg>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 0 84px 84px", gap: 20 }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 80, lineHeight: 1.02, color: "#26282c" }}>
            <span>ANDRE</span>
            <span>RENZO</span>
          </div>
          <div style={{ fontSize: 26, color: "#6e7177" }}>AÑAZCO HUAMANQUISPE</div>
          <div style={{ fontSize: 18, color: "#4a4d52", marginTop: 16 }}>FULL-STACK DEVELOPER, AREQUIPA, PERU</div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Syncopate", data: font, style: "normal", weight: 700 }] },
  );
}
