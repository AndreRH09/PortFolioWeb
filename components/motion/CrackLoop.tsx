"use client";

import { useEffect, useRef } from "react";

/*
 * Hero motion: crack loop. Spec: docs/specs/2026-12-09-portfolio-redesign.md ("Hero motion").
 * Storyboard: https://claude.ai/artifact/1Ciqq7QQLkviPGGHNkf2Rs
 * 360 frames at 60 fps (6 s), deterministic by frame.
 * f0-120   a wave from the crack's middle accents its greys
 * f120-250 particles land on the accented dots, glow, fade; light sweep over the zone
 * f250-350 orange/teal particles run along the crack and leave the original lead-grey crack (= f0)
 * Outside the crack: plain background.
 */

const INK = "#26282c", OR = "#f97316", TE = "#0d9488", TAU = Math.PI * 2, PITCH = 7;
const DARK = ["#71717a", "#5b5e64", "#52525b", "#3f3f46", "#26282c"];
const LIGHT = ["#d4d4d8", "#c4c4c8", "#b4b4b8", "#a1a1aa", "#a1a1aa", "#8a8d92"];
const cl = (x: number, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const sm = (x: number) => x * x * (3 - 2 * x);
const oQuart = (x: number) => 1 - (1 - x) ** 4;
const ioCubic = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - ((-2 * x + 2) ** 3) / 2);
const hash = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const invCubic = (y: number) => { let a = 0, b = 1; for (let i = 0; i < 18; i++) { const m = (a + b) / 2; if (ioCubic(m) < y) a = m; else b = m; } return (a + b) / 2; };

type Zone = { x: number; y: number; w: number; h: number };
type Dot = { x: number; y: number; id: number; base: string; acc: string; d: number; dy: number };
type Part = { tx: number; ty: number; sx: number; sy: number; a: number; b: number; dl: number; sz: number; al: number; c: string; lx: number; lv: number; born: number; down: boolean };

export default function CrackLoop() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current, hero = cv?.parentElement;
    const ctx = cv?.getContext("2d");
    if (!cv || !hero || !ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(devicePixelRatio || 1, 2), canFilter = "filter" in ctx;
    let W = 0, H = 0, Z: Zone = { x: 0, y: 0, w: 0, h: 0 }, D: Dot[] = [], A: Part[] = [], maxD = 0, visible = true, raf = 0;

    // Desktop: right of the name (+40px) to the content edge, same top/bottom as the hero text. Mobile: above the text.
    const zone = (): Zone => {
      const hr = cv.getBoundingClientRect(), inner = hero.querySelector(".hero-in") as HTMLElement, txtEl = hero.querySelector(".hero-txt"), name = hero.querySelector("h1 .n1");
      if (!inner || !txtEl || !name) return { x: 0, y: 0, w: 0, h: 0 };
      const cs = getComputedStyle(inner), ir = inner.getBoundingClientRect(), txt = txtEl.getBoundingClientRect();
      const left = ir.left - hr.left + parseFloat(cs.paddingLeft), right = ir.right - hr.left - parseFloat(cs.paddingRight);
      const rg = document.createRange(); rg.selectNodeContents(name);
      const x = rg.getBoundingClientRect().right - hr.left + 40;
      if (W >= 760 && right - x >= 180) return { x, y: txt.top - hr.top, w: right - x, h: txt.height };
      return { x: left, y: 96, w: right - left, h: Math.max(0, txt.top - hr.top - 32 - 96) };
    };
    const spine = (y: number) => { const u = (y - Z.y) / 22, j = Math.floor(u), o = (k: number) => (hash(k * 7.31 + 2) - 0.5) * Z.w * 0.09; return Z.x + Z.w / 2 + mix(o(j), o(j + 1), sm(u - j)); };
    const width = (y: number) => { const v = (y - Z.y) / 30, j = Math.floor(v), n = (k: number) => 0.55 + 0.9 * hash(k * 3.7 + 9); return Z.w * 0.07 * mix(n(j), n(j + 1), sm(v - j)) * Math.sin(Math.PI * cl((y - Z.y) / Z.h)) ** 0.5; };

    const build = () => {
      const r = cv.getBoundingClientRect(); W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      D = []; A = []; Z = zone();
      if (Z.w < 120 || Z.h < 120) return;
      const s = PITCH, cx = Z.x + Z.w / 2, cy = Z.y + Z.h / 2; maxD = Math.hypot(Z.w, Z.h) / 2;
      const br = [[0.36, 0.9, -0.45, 0.32, 0.032], [0.64, -0.85, 0.5, 0.3, 0.028], [0.2, -0.8, -0.6, 0.16, 0.02], [0.8, 0.75, 0.65, 0.14, 0.018]].map(([u, dx, dy, L, w]) => {
        const y = Z.y + Z.h * u, n = Math.hypot(dx, dy); return { x: spine(y), y, dx: dx / n, dy: dy / n, L: L * Z.w, w: w * Z.w };
      });
      for (let y = Z.y + s / 2, r = 0; y < Z.y + Z.h; y += s, r++) for (let x = Z.x + s / 2, q = 0; x < Z.x + Z.w; x += s, q++) {
        const id = r * 1009 + q, rag = (hash(id + 0.4) - 0.5) * s * 1.1;
        let inn = Math.abs(x - spine(y)) < width(y) + rag;
        if (!inn) for (const b of br) {
          const px = x - b.x, py = y - b.y, a = cl((px * b.dx + py * b.dy) / b.L);
          if (Math.hypot(px - b.dx * a * b.L, py - b.dy * a * b.L) < b.w * (1 - a) + rag * 0.6) { inn = true; break; }
        }
        if (inn) D.push({ x, y, id, base: LIGHT[(hash(id) * LIGHT.length) | 0], acc: DARK[(hash(id + 0.2) * DARK.length) | 0], d: Math.hypot(x - cx, y - cy), dy: Math.abs(y - cy) });
      }
      let seed = 7; const rng = () => (seed = (seed * 16807) % 2147483647) / 2147483647, reach = Z.h / 2 + s * 6;
      for (let i = 0, n = Math.min(D.length * 4, W < 760 ? 2500 : 5000); i < n; i++) {
        const d = D[(rng() * D.length) | 0];
        A.push({ tx: d.x + (rng() - 0.5) * s * 1.2, ty: d.y + (rng() - 0.5) * s * 1.2, sx: Z.x - 30 + rng() * (Z.w + 60), sy: Z.y - 30 + rng() * (Z.h + 60), a: rng() * TAU, b: rng() * TAU, dl: 0.15 + rng() * 0.35, sz: 0.6 + rng() * 0.8, al: 0.4 + rng() * 0.5, c: rng() < 0.5 ? OR : TE, lx: (rng() - 0.5) * 2, lv: 0.6 + rng() * 0.8, born: invCubic(cl(d.dy / reach)) * 0.75, down: d.y > cy });
      }
      if (reduce) draw(0);
    };

    const dot = (x: number, y: number, r: number) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); };
    function draw(f: number) {
      ctx!.clearRect(0, 0, W, H);
      if (!D.length) return;
      const c = ctx!, s = PITCH, r0 = s * 0.34, t = (f - 120) / 130, t3 = (f - 250) / 100, mn = 0.9 / dpr;
      if (f < 120) {
        const front = oQuart(cl(f / 100)) * (maxD + s * 6);
        for (const d of D) {
          const acc = cl((front - d.d) / (s * 5)), k = Math.exp(-(((front - d.d) / (s * 2.5)) ** 2)) * cl(f / 8);
          c.fillStyle = k > 0.55 ? INK : acc > 0.5 ? d.acc : d.base; dot(d.x, d.y, r0 * (1 + 0.15 * acc + 0.45 * k));
        }
        return;
      }
      if (f < 250) {
        const sub = 1 - 0.5 * sm(cl((t - 0.2) / 0.4)), fade = 1 - sm(cl((t - 0.62) / 0.16)), g = sm(cl(t / 0.35)), app = sm(cl(t / 0.08)), ga = Math.sin(Math.PI * cl((t - 0.45) / 0.27));
        if (fade > 0) { c.globalAlpha = sub * fade; for (const d of D) { c.fillStyle = d.acc; dot(d.x, d.y, r0 * 1.15); } }
        if (ga > 0 && canFilter) { c.save(); c.filter = `blur(${s * 1.3}px)`; c.globalAlpha = 0.3 * ga; c.fillStyle = "#71717a"; for (let i = 0; i < D.length; i += 2) dot(D[i].x, D[i].y, s * 0.9); c.restore(); }
        if (fade > 0) {
          c.fillStyle = INK;
          for (const p of A) {
            const e = sm(cl((t - p.dl) / 0.12));
            const wx = mix(p.sx, p.tx + (p.sx - p.tx) * 0.4, g) + Math.sin(t * 8 + p.a) * 12 * (1 - e);
            const wy = mix(p.sy, p.ty + (p.sy - p.ty) * 0.4, g) + Math.cos(t * 7 + p.b) * 9 * (1 - e);
            const z = Math.max(p.sz, mn);
            c.globalAlpha = p.al * app * fade * (e < 1 ? 0.7 : 0.55); c.fillRect(mix(wx, p.tx, e) - z / 2, mix(wy, p.ty, e) - z / 2, z, z);
          }
        }
        c.globalAlpha = 1;
        const ts = cl((t - 0.78) / 0.2);
        if (ts > 0 && ts < 1) {
          c.save(); c.beginPath(); c.roundRect(Z.x, Z.y, Z.w, Z.h, 14); c.clip();
          c.strokeStyle = `rgba(38,40,44,${0.12 * Math.sin(Math.PI * ts)})`; c.lineWidth = 1; c.strokeRect(Z.x + 0.5, Z.y + 0.5, Z.w - 1, Z.h - 1);
          c.translate(Z.x + Z.w / 2, Z.y + Z.h / 2); c.rotate(-0.5);
          const span = Math.hypot(Z.w, Z.h) / 2 + 80, bx = mix(-span, span, ts), gr = c.createLinearGradient(bx - 90, 0, bx + 90, 0);
          gr.addColorStop(0, "rgba(38,40,44,0)"); gr.addColorStop(0.32, "rgba(38,40,44,.07)"); gr.addColorStop(0.47, "rgba(255,255,255,.95)");
          gr.addColorStop(0.53, "rgba(255,255,255,.95)"); gr.addColorStop(0.68, "rgba(38,40,44,.07)"); gr.addColorStop(1, "rgba(38,40,44,0)");
          c.fillStyle = gr; c.fillRect(-span * 2, -span * 2, span * 4, span * 4); c.restore();
        }
        return;
      }
      if (t3 >= 0.95) { for (const d of D) { c.fillStyle = d.base; dot(d.x, d.y, r0); } return; }
      const fr = ioCubic(cl(t3 / 0.75)) * (Z.h / 2 + s * 6);
      for (const d of D) {
        const a = cl((fr - d.dy) / (s * 3)); if (!a) continue;
        c.globalAlpha = a; c.fillStyle = cl((fr - d.dy) / (s * 9)) < 1 ? (hash(d.id + 0.6) < 0.5 ? OR : TE) : d.base; dot(d.x, d.y, r0);
      }
      for (let i = 0; i < A.length; i += 3) {
        const p = A[i], life = cl((t3 - p.born) / 0.2); if (t3 < p.born || life >= 1) continue;
        const z = Math.max(p.sz * 1.6, 1.1 / dpr); c.globalAlpha = (1 - life) * 0.9; c.fillStyle = p.c;
        c.fillRect(p.tx + p.lx * s * 1.2 * life - z / 2, p.ty + (p.down ? 1 : -1) * p.lv * s * 5 * life - z / 2, z, z);
      }
      c.globalAlpha = 1;
    }

    const ro = new ResizeObserver(build); ro.observe(cv);
    document.fonts?.ready.then(build);
    const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting; }); io.observe(cv);
    const t0 = performance.now();
    const loop = (now: number) => { if (visible && !document.hidden) draw(((now - t0) / 1000 * 60) % 360); raf = requestAnimationFrame(loop); };
    if (!reduce) raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, []);

  return <canvas ref={ref} aria-hidden="true" />;
}
