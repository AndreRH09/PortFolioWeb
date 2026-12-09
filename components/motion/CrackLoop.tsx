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
 *
 * Performance: the canvas only covers the zone (+PAD), the glow is a pre-blurred sprite built once,
 * and dots/particles are batched into a few paths per frame (one fill per colour/alpha bucket).
 */

const INK = "#26282c", OR = "#f97316", TE = "#0d9488", TAU = Math.PI * 2, PITCH = 7, PAD = 64;
const DARK = ["#71717a", "#5b5e64", "#52525b", "#3f3f46", "#26282c"];
const LIGHT = ["#d4d4d8", "#c4c4c8", "#b4b4b8", "#a1a1aa", "#a1a1aa", "#8a8d92"];
const AL = [0.5, 0.65, 0.8]; // particle alpha buckets
const cl = (x: number, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const sm = (x: number) => x * x * (3 - 2 * x);
const oQuart = (x: number) => 1 - (1 - x) ** 4;
const ioCubic = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - ((-2 * x + 2) ** 3) / 2);
const hash = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const invCubic = (y: number) => { let a = 0, b = 1; for (let i = 0; i < 18; i++) { const m = (a + b) / 2; if (ioCubic(m) < y) a = m; else b = m; } return (a + b) / 2; };

type Zone = { x: number; y: number; w: number; h: number };
type Dot = { x: number; y: number; id: number; base: string; acc: string; d: number; dy: number; hot: string };
type Part = { tx: number; ty: number; sx: number; sy: number; a: number; b: number; dl: number; sz: number; k: number; or: boolean; lx: number; lv: number; born: number; down: boolean };

export default function CrackLoop() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current, hero = cv?.parentElement;
    const ctx = cv?.getContext("2d");
    if (!cv || !hero || !ctx) return;
    const c = ctx;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    let W = 0, Z: Zone = { x: 0, y: 0, w: 0, h: 0 }, ox = 0, oy = 0, cw = 0, ch = 0;
    let D: Dot[] = [], A: Part[] = [], maxD = 0, glow: HTMLCanvasElement | null = null, visible = true, raf = 0;

    // Desktop: right of the name (+40px) to the content edge, same top/bottom as the hero text. Mobile: above the text.
    const zone = (): Zone => {
      const hr = hero.getBoundingClientRect(), inner = hero.querySelector(".hero-in") as HTMLElement, txtEl = hero.querySelector(".hero-txt"), name = hero.querySelector("h1 .n1");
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
      W = hero.getBoundingClientRect().width;
      D = []; A = []; glow = null; Z = zone();
      if (Z.w < 120 || Z.h < 120) { cv.style.display = "none"; return; }
      ox = Math.floor(Z.x - PAD); oy = Math.floor(Z.y - PAD); cw = Math.ceil(Z.w + PAD * 2); ch = Math.ceil(Z.h + PAD * 2);
      Object.assign(cv.style, { display: "block", left: `${ox}px`, top: `${oy}px`, width: `${cw}px`, height: `${ch}px` });
      cv.width = cw * dpr; cv.height = ch * dpr;
      c.setTransform(dpr, 0, 0, dpr, -ox * dpr, -oy * dpr); // draw in hero coordinates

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
        if (inn) D.push({ x, y, id, base: LIGHT[(hash(id) * LIGHT.length) | 0], acc: DARK[(hash(id + 0.2) * DARK.length) | 0], d: Math.hypot(x - cx, y - cy), dy: Math.abs(y - cy), hot: hash(id + 0.6) < 0.5 ? OR : TE });
      }
      let seed = 7; const rng = () => (seed = (seed * 16807) % 2147483647) / 2147483647, reach = Z.h / 2 + s * 6;
      for (let i = 0, n = Math.min(D.length * 4, W < 760 ? 2500 : 5000); i < n; i++) {
        const d = D[(rng() * D.length) | 0];
        A.push({ tx: d.x + (rng() - 0.5) * s * 1.2, ty: d.y + (rng() - 0.5) * s * 1.2, sx: Z.x - 30 + rng() * (Z.w + 60), sy: Z.y - 30 + rng() * (Z.h + 60), a: rng() * TAU, b: rng() * TAU, dl: 0.15 + rng() * 0.35, sz: Math.max(0.6 + rng() * 0.8, 0.9 / dpr), k: (rng() * AL.length) | 0, or: rng() < 0.5, lx: (rng() - 0.5) * 2, lv: 0.6 + rng() * 0.8, born: invCubic(cl(d.dy / reach)) * 0.75, down: d.y > cy });
      }

      // Glow sprite: blurred once here instead of a canvas filter every frame.
      if ("filter" in c) {
        glow = document.createElement("canvas"); glow.width = cv.width; glow.height = cv.height;
        const g = glow.getContext("2d");
        if (g) {
          g.setTransform(dpr, 0, 0, dpr, -ox * dpr, -oy * dpr); g.filter = `blur(${s * 1.3}px)`; g.globalAlpha = 0.3; g.fillStyle = "#71717a"; g.beginPath();
          for (let i = 0; i < D.length; i += 2) { g.moveTo(D[i].x + s * 0.9, D[i].y); g.arc(D[i].x, D[i].y, s * 0.9, 0, TAU); }
          g.fill();
        } else glow = null;
      }
      draw(reduce ? 0 : lastF);
    };

    // Batched dots: one path and one fill per colour.
    const groups = new Map<string, number[]>();
    const add = (col: string, x: number, y: number, r: number) => { let a = groups.get(col); if (!a) groups.set(col, (a = [])); a.push(x, y, r); };
    const flush = () => {
      for (const [col, a] of groups) {
        if (!a.length) continue;
        c.fillStyle = col; c.beginPath();
        for (let i = 0; i < a.length; i += 3) { c.moveTo(a[i] + a[i + 2], a[i + 1]); c.arc(a[i], a[i + 1], a[i + 2], 0, TAU); }
        c.fill(); a.length = 0;
      }
    };

    // particle buckets: [flying x alpha] then [landed x alpha]
    const buckets: number[][] = Array.from({ length: AL.length * 2 }, () => []);
    let lastF = 0;
    function draw(f: number) {
      lastF = f;
      c.clearRect(ox, oy, cw, ch);
      if (!D.length) return;
      const s = PITCH, r0 = s * 0.34, t = (f - 120) / 130, t3 = (f - 250) / 100;

      if (f < 120) {
        const front = oQuart(cl(f / 100)) * (maxD + s * 6), fin = cl(f / 8);
        for (const d of D) {
          const acc = cl((front - d.d) / (s * 5)), k = Math.exp(-(((front - d.d) / (s * 2.5)) ** 2)) * fin;
          add(k > 0.55 ? INK : acc > 0.5 ? d.acc : d.base, d.x, d.y, r0 * (1 + 0.15 * acc + 0.45 * k));
        }
        flush(); return;
      }

      if (f < 250) {
        const sub = 1 - 0.5 * sm(cl((t - 0.2) / 0.4)), fade = 1 - sm(cl((t - 0.62) / 0.16)), g = sm(cl(t / 0.35)), app = sm(cl(t / 0.08)), ga = Math.sin(Math.PI * cl((t - 0.45) / 0.27));
        if (fade > 0) { c.globalAlpha = sub * fade; for (const d of D) add(d.acc, d.x, d.y, r0 * 1.15); flush(); }
        if (ga > 0 && glow) { c.globalAlpha = ga; c.drawImage(glow, ox, oy, cw, ch); }
        if (fade > 0) {
          // 2 states (flying / landed) x alpha buckets = a handful of fills for thousands of particles
          for (const b of buckets) b.length = 0;
          for (const p of A) {
            const e = sm(cl((t - p.dl) / 0.12));
            let x = p.tx, y = p.ty;
            if (e < 1) {
              x = mix(mix(p.sx, p.tx + (p.sx - p.tx) * 0.4, g) + Math.sin(t * 8 + p.a) * 12 * (1 - e), p.tx, e);
              y = mix(mix(p.sy, p.ty + (p.sy - p.ty) * 0.4, g) + Math.cos(t * 7 + p.b) * 9 * (1 - e), p.ty, e);
            }
            buckets[(e >= 1 ? AL.length : 0) + p.k].push(x - p.sz / 2, y - p.sz / 2, p.sz);
          }
          c.fillStyle = INK;
          buckets.forEach((a, i) => {
            if (!a.length) return;
            c.globalAlpha = AL[i % AL.length] * app * fade * (i >= AL.length ? 0.55 : 0.7); c.beginPath();
            for (let j = 0; j < a.length; j += 3) c.rect(a[j], a[j + 1], a[j + 2], a[j + 2]);
            c.fill();
          });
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
          c.fillStyle = gr; c.fillRect(bx - 90, -span, 180, span * 2); // only the band, not the whole square
          c.restore();
        }
        return;
      }

      if (t3 >= 0.95) { for (const d of D) add(d.base, d.x, d.y, r0); flush(); return; }
      const fr = ioCubic(cl(t3 / 0.75)) * (Z.h / 2 + s * 6);
      for (const d of D) {
        const a = cl((fr - d.dy) / (s * 3)); if (!a) continue;
        const col = cl((fr - d.dy) / (s * 9)) < 1 ? d.hot : d.base;
        if (a >= 1) add(col, d.x, d.y, r0);
        else { c.globalAlpha = a; c.fillStyle = col; c.beginPath(); c.arc(d.x, d.y, r0, 0, TAU); c.fill(); c.globalAlpha = 1; }
      }
      flush();
      // rift particles: 2 colours x 4 life buckets
      for (let col = 0; col < 2; col++) for (let lb = 0; lb < 4; lb++) {
        c.fillStyle = col ? OR : TE; c.globalAlpha = (1 - (lb + 0.5) / 4) * 0.9; c.beginPath();
        for (let i = 0; i < A.length; i += 3) {
          const p = A[i]; if (p.or !== !!col || t3 < p.born) continue;
          const life = cl((t3 - p.born) / 0.2); if (life >= 1 || Math.min(3, (life * 4) | 0) !== lb) continue;
          const z = Math.max(p.sz * 1.6, 1.1 / dpr);
          c.rect(p.tx + p.lx * s * 1.2 * life - z / 2, p.ty + (p.down ? 1 : -1) * p.lv * s * 5 * life - z / 2, z, z);
        }
        c.fill();
      }
      c.globalAlpha = 1;
    }

    const ro = new ResizeObserver(build); ro.observe(hero);
    document.fonts?.ready.then(build);
    const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting; }); io.observe(hero);
    const t0 = performance.now();
    const loop = (now: number) => { if (visible && !document.hidden) draw(((now - t0) / 1000 * 60) % 360); raf = requestAnimationFrame(loop); };
    if (!reduce) raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, []);

  return <canvas ref={ref} aria-hidden="true" />;
}
