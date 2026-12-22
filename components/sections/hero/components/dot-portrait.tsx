"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useTheme } from "next-themes";
import { useLocale } from "@/components/shared/locale-provider";
import { siteConfig } from "@/lib/site";

/** Dot colors — amber in dark theme, deep brown in light theme. */
const COLOR_DARK = "#e8a33d";
const COLOR_LIGHT = "#3a280e";
/** Formation duration (ms) — points born on the hero grid fly to place. */
const FORM_MS = 1800;
/** Fraction of FORM_MS spent staggering start times (rest is travel). */
const FORM_DELAY_SPAN = 0.2;
/** Diagonal flash after formation (ms). */
const FLASH_MS = 600;
/** Flash radius boost (1 = no boost). */
const FLASH_BOOST = 0.34;
/** Scroll at which dispersion starts (px). */
const DISPERSE_START = 0;
/** Scroll at which dots are fully dispersed (px). */
const DISPERSE_END = 500;
/** Disperse delay span — torso/contour leave first, face last. */
const DISPERSE_DELAY_SPAN = 0.3;
/** Dark-theme contour boost — keeps the silhouette readable, thin edge. */
const EDGE_BOOST = 0.22;
/** Alpha cutoff on the cutout matte — only points on the person. */
const ALPHA_MIN = 128;
/** Grid columns across the portrait width (cell = w / 144). */
const GRID_COLS = 144;
/** Particle budget so mid-size laptops stay smooth without looking sparse. */
const MAX_PARTICLES = 12000;
/** Alpha buckets for batched path fills. */
const ALPHA_LEVELS = 32;
/** Fallback hero grid size (CSS px) when the CSS value cannot be read. */
const HERO_GRID_FALLBACK = 72;
/** Face center as fractions of the portrait — eyes/glasses settle last. */
const FACE_CX = 0.5;
const FACE_CY = 0.34;
/**
 * Extended canvas margins beyond the portrait frame, as fractions of it
 * (left/right of width, top/bottom of height). Lets disperse drift across
 * the whole hero; the section's overflow-hidden clips at the hero boundary.
 * Single source of truth for the CSS insets and the build-time math.
 */
const EXT = { left: 2.3, right: 0.9, top: 0.75, bottom: 0.75 };

type Particle = {
  /** Formed target (extended-canvas coords — portrait rect + origin). */
  tx: number;
  ty: number;
  /** Grid intersection: formation birth point. */
  sx: number;
  sy: number;
  /** Disperse destination — dust that drifts outward and upward. */
  dx: number;
  dy: number;
  /** Quadratic Bezier control point — the smooth formation path. */
  qx: number;
  qy: number;
  /** Normalized formation delay — shoulders/contour first, face last. */
  delay: number;
  /** Dot radius in CSS px — luminance + bottom fade at build time. */
  size: number;
  /** Alpha ceiling. */
  alphaMax: number;
  /** Diagonal flash coordinate along the sweep axis (0..1). */
  fs: number;
  /** Departure stagger (0..span) — torso/contour first, face last. */
  dDelay: number;
  /** Perpendicular sway amplitude (px) and phase (rad). */
  dSway: number;
  dPhase: number;
  /** Fade window in staggered disperse space. */
  fd0: number;
  fd1: number;
};

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

/** Position hash in 0..1 — stable across rebuilds, never Math.random. */
function hash2(x: number, y: number): number {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

function isDarkTheme(): boolean {
  return document.documentElement.classList.contains("dark");
}

/** Grid step from the hero grid CSS (`background-size`), in CSS px. */
function readHeroGridSize(wrap: HTMLElement): number {
  const gridEl = wrap
    .closest("section")
    ?.querySelector<HTMLElement>(".hero-grid");
  if (!gridEl) return HERO_GRID_FALLBACK;
  const raw = getComputedStyle(gridEl).backgroundSize;
  const size = parseFloat(raw.split(" ")[0]);
  return Number.isFinite(size) && size >= 4 ? size : HERO_GRID_FALLBACK;
}

/**
 * Halftone portrait — hero right column (desktop only).
 *
 * State machine (never competing physics):
 *   enter     → FORM    points born on hero grid intersections fly in along
 *                        curved paths (shoulders/contour → face → eyes),
 *                        then one diagonal flash sweeps the portrait
 *   scroll    → DISPERSE dots open into drifting dust, shrink and fade,
 *                        staggered (torso/contour first, face last); re-forms
 *                        on scroll up
 *   offscreen → PAUSE   rAF stops (IntersectionObserver + visibilitychange)
 *   idle      → STOP    rAF stops when nothing moves
 *
 * The photo never paints: the <Image> stays opacity-0 from first render (a
 * noscript rule reveals it for no-JS) and only serves as the matte sampler.
 * Dot radius follows luminance (large bright dots in dark theme, large dark
 * dots in light theme) plus a soft fade at the bottom. Drawing is batched:
 * dots are grouped by alpha level and filled as one path per level.
 * Deterministic dispersion: per-particle values are precomputed at build;
 * scrollY is the only driver. Reduced motion paints the formed halftone
 * once, statically.
 */
export function DotPortrait() {
  const { locale } = useLocale();
  const shouldReduceMotion = useReducedMotion();
  const { resolvedTheme } = useTheme();

  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const particlesRef = useRef<Particle[]>([]);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const colorRef = useRef(COLOR_DARK);
  const sizeRef = useRef({ w: 0, h: 0 });
  const rafRef = useRef<number | null>(null);
  const formStartRef = useRef<number | null>(null);
  const clearedRef = useRef(false);
  const inViewRef = useRef(false);
  const runningRef = useRef(false);
  const readyRef = useRef(false);
  const bucketsRef = useRef<number[][]>([]);
  const lastDisperseRef = useRef(0);

  const { scrollY } = useScroll();
  const disperseMv = useTransform(
    scrollY,
    [DISPERSE_START, DISPERSE_END],
    [0, 1],
  );
  const disperseRef = useRef(0);
  const startRef = useRef<() => void>(() => {});

  const alt =
    locale === "es"
      ? `Retrato de ${siteConfig.profile.name} Valenzuela`
      : `Portrait of ${siteConfig.profile.name} Valenzuela`;

  useEffect(() => {
    const unsub = disperseMv.on("change", (v) => {
      disperseRef.current = v;
      // Scroll moved and the canvas is visible → wake the loop for a frame.
      if (inViewRef.current && readyRef.current) startRef.current();
    });
    return () => unsub();
  }, [disperseMv]);

  /** Rasterize the cutout at display size and build formation targets. */
  const buildParticles = useCallback(
    (img: HTMLImageElement, isDark: boolean, resetForm: boolean) => {
      const canvas = canvasRef.current;
      const wrap = wrapRef.current;
      if (!canvas || !wrap) return;

      const rect = wrap.getBoundingClientRect();
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);
      if (w < 40 || h < 40) return;

      // Portrait sub-rect centered inside the extended canvas: formed and
      // formation coordinates are offset by originX/originY so everything is
      // expressed in canvas space from here on.
      const originX = w * EXT.left;
      const originY = h * EXT.top;
      const canvasW = Math.round(w * (1 + EXT.left + EXT.right));
      const canvasH = Math.round(h * (1 + EXT.top + EXT.bottom));
      const canvasLeft = rect.left - originX;
      const canvasTop = rect.top - originY;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(canvasW * dpr);
      canvas.height = Math.round(canvasH * dpr);

      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctxRef.current = ctx;
      colorRef.current = isDark ? COLOR_DARK : COLOR_LIGHT;
      sizeRef.current = { w: canvasW, h: canvasH };

      // Hero grid geometry for the birth/dissolve points (page space).
      const gridSize = readHeroGridSize(wrap);
      const gridEl = wrap
        .closest("section")
        ?.querySelector<HTMLElement>(".hero-grid");
      const gridRect = (gridEl ?? wrap).getBoundingClientRect();
      const gridLeft = gridRect.left;
      const gridTop = gridRect.top;
      const snapX = (pageX: number) =>
        gridLeft +
        Math.round((pageX - gridLeft) / gridSize) * gridSize -
        canvasLeft;
      const snapY = (pageY: number) =>
        gridTop +
        Math.round((pageY - gridTop) / gridSize) * gridSize -
        canvasTop;

      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return;
      octx.drawImage(img, 0, 0, w, h);
      const { data } = octx.getImageData(0, 0, w, h);

      const cell = w / GRID_COLS;
      const faceX = w * FACE_CX;
      const faceY = h * FACE_CY;
      const maxFaceDist =
        Math.max(
          Math.hypot(0 - faceX, 0 - faceY),
          Math.hypot(w - faceX, 0 - faceY),
          Math.hypot(0 - faceX, h - faceY),
          Math.hypot(w - faceX, h - faceY),
        ) || 1;
      const particles: Particle[] = [];

      // Out-of-bounds reads as transparent so content touching the canvas
      // border is treated as contour — no hard rectangular edge can show.
      const alphaAt = (px: number, py: number): number => {
        if (px < 0 || py < 0 || px >= w || py >= h) return 0;
        return data[(py * w + px) * 4 + 3];
      };

      // Silhouette edge probe — ~4 px around the sample point.
      const edgeOffsets: ReadonlyArray<[number, number]> = [
        [4, 0],
        [-4, 0],
        [0, 4],
        [0, -4],
        [3, 3],
        [3, -3],
        [-3, 3],
        [-3, -3],
      ];

      for (let y = cell / 2; y < h; y += cell) {
        for (let x = cell / 2; x < w; x += cell) {
          if (particles.length >= MAX_PARTICLES) break;
          const px = Math.floor(x);
          const py = Math.floor(y);
          const idx = (py * w + px) * 4;
          if (data[idx + 3] < ALPHA_MIN) continue;

          const t =
            (0.2126 * data[idx] +
              0.7152 * data[idx + 1] +
              0.0722 * data[idx + 2]) /
            255;

          // Dark theme maps light pixels to large dots; light theme inverts.
          let v = isDark ? Math.pow(t, 0.95) : Math.pow(1 - t, 1.1);

          // Dark theme: keep the silhouette edge visible.
          if (isDark) {
            for (let e = 0; e < edgeOffsets.length; e++) {
              const [ox, oy] = edgeOffsets[e];
              if (alphaAt(px + ox, py + oy) < ALPHA_MIN) {
                v = Math.max(v, EDGE_BOOST);
                break;
              }
            }
          }

          // Fade the lower part of the portrait.
          const fade = clamp01((1 - y / h) / 0.32);
          const radius = cell * (0.1 + 0.48 * v) * (0.35 + 0.65 * fade);
          if (radius <= 0.3 || fade <= 0.02) continue;

          const tx = x + originX;
          const ty = y + originY;

          // Birth and dissolve point: nearest hero grid intersection.
          const sx = snapX(canvasLeft + tx);
          const sy = snapY(canvasTop + ty);

          // Smooth curved path: quadratic control point offset along the
          // normal, sign and magnitude from a stable hash.
          const vx = tx - sx;
          const vy = ty - sy;
          const len = Math.hypot(vx, vy);
          const bend = (hash2(px + 7, py + 3) - 0.5) * 0.9;
          const qx = (sx + tx) / 2 + (len > 0.001 ? -vy * bend : 0);
          const qy = (sy + ty) / 2 + (len > 0.001 ? vx * bend : 0);

          // Order: far from the face first (shoulders/contour), near the
          // face last (eyes/glasses). Slight per-point stagger keeps it soft.
          const nd = clamp01(Math.hypot(x - faceX, y - faceY) / maxFaceDist);
          const delay = Math.min(
            FORM_DELAY_SPAN,
            (1 - nd) * FORM_DELAY_SPAN + hash2(px + 31, py + 53) * 0.03,
          );
          const dDelay = Math.min(
            DISPERSE_DELAY_SPAN,
            (1 - nd) * DISPERSE_DELAY_SPAN + hash2(px + 17, py + 29) * 0.04,
          );

          // Dissolve sway + fade window (deterministic seeds).
          const h1 = hash2(px + 11, py + 5);
          const h3 = hash2(px + 61, py + 19);
          const h4 = hash2(px + 13, py + 71);
          const h5 = hash2(px + 97, py + 37);
          const h6 = hash2(px + 43, py + 7);
          const h7 = hash2(px + 23, py + 59);
          const h8 = hash2(px + 89, py + 41);
          const dSway = len * (0.2 + h5 * 0.35);
          const fd0 = 0.2 + h3 * 0.25;
          const fd1 = fd0 + 0.45 + h4 * 0.25;

          // Disperse destination: expand radially from the face, lift softly
          // upward like dust, plus a small per-point drift. Subtle, no snap.
          const rx = x - faceX;
          const ry = y - faceY;
          const rlen = Math.hypot(rx, ry) || 1;
          const spread = w * (0.05 + 0.16 * h8);
          const dx = tx + (rx / rlen) * spread * 0.85 + (h6 - 0.5) * w * 0.05;
          const dy = ty + (ry / rlen) * spread * 0.6 - h * (0.05 + 0.12 * h7);

          // Diagonal flash coordinate along the sweep axis (0..1).
          const nx = (tx - originX) / w;
          const ny = (ty - originY) / h;
          const fs = clamp01((nx + ny) * 0.5);

          particles.push({
            tx,
            ty,
            sx,
            sy,
            dx,
            dy,
            qx,
            qy,
            delay,
            size: radius,
            alphaMax: 1,
            fs,
            dDelay,
            dSway,
            dPhase: h1 * Math.PI * 2,
            fd0,
            fd1,
          });
        }
      }

      particlesRef.current = particles;
      readyRef.current = true;
      // Form starts only once the wrapper is actually in view (see IO).
      if (resetForm) formStartRef.current = null;
    },
    [],
  );

  /**
   * Draw one frame. Returns true while the animation still needs frames
   * (formation/flash running, scroll or pointer moved, or physics settling).
   */
  const paint = useCallback((now: number): boolean => {
    const ctx = ctxRef.current;
    const particles = particlesRef.current;
    if (!ctx || particles.length === 0) return false;

    const { w, h } = sizeRef.current;
    const disperse = disperseRef.current;
    const formStart = formStartRef.current;
    const disperseChanged = disperse !== lastDisperseRef.current;
    lastDisperseRef.current = disperse;

    // Fully dissolved (or FORM not armed): clear once. The extended canvas
    // is large — do not rewrite it on every idle frame.
    if (disperse >= 0.999 || formStart === null) {
      if (!clearedRef.current) {
        ctx.clearRect(0, 0, w, h);
        clearedRef.current = true;
      }
      return false;
    }
    clearedRef.current = false;

    const elapsed = now - formStart;
    const forming = elapsed < FORM_MS;
    const flashing = elapsed >= FORM_MS && elapsed < FORM_MS + FLASH_MS;

    // Flash band center sweeps across the diagonal (0..1).
    const flashT = flashing ? (elapsed - FORM_MS) / FLASH_MS : 0;
    const flashCenter = -0.18 + 1.36 * flashT;
    const FLASH_HALF = 0.18;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = colorRef.current;

    // Group dots by alpha level — one path fill per level, not per dot.
    let buckets = bucketsRef.current;
    if (buckets.length !== ALPHA_LEVELS) {
      buckets = Array.from({ length: ALPHA_LEVELS }, () => []);
      bucketsRef.current = buckets;
    }
    const lastLevel = ALPHA_LEVELS - 1;
    for (let b = 0; b < ALPHA_LEVELS; b++) buckets[b].length = 0;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      let x: number;
      let y: number;
      let r: number;
      let fade = 1;

      if (forming) {
        const ft = easeOutCubic(
          clamp01(
            elapsed / FORM_MS / (1 - FORM_DELAY_SPAN) -
              p.delay / (1 - FORM_DELAY_SPAN),
          ),
        );
        if (ft <= 0.001) continue;
        // Quadratic Bezier from the grid intersection to the target.
        const inv = 1 - ft;
        x = inv * inv * p.sx + 2 * inv * ft * p.qx + ft * ft * p.tx;
        y = inv * inv * p.sy + 2 * inv * ft * p.qy + ft * ft * p.ty;
        r = p.size * (0.55 + 0.45 * ft);
      } else {
        x = p.tx;
        y = p.ty;
        r = p.size;
        if (flashing) {
          const d = Math.abs(p.fs - flashCenter) / FLASH_HALF;
          if (d < 1) {
            // Smooth bump: radius grows slightly and returns.
            const bump = (1 - d) * (1 - d) * (3 - 2 * (1 - d));
            r *= 1 + FLASH_BOOST * bump;
          }
        }
      }

      // Scroll disperse (only once formed): dots open into dust — drift
      // outward and upward, sway gently and fade. No snap back to the grid.
      if (disperse > 0 && !forming) {
        const pd = clamp01((disperse - p.dDelay) / (1 - p.dDelay));
        // Smoothstep — gentle accel/decel.
        const prog = pd * pd * (3 - 2 * pd);
        const tdx = p.dx - p.tx;
        const tdy = p.dy - p.ty;
        x += tdx * prog;
        y += tdy * prog;
        const len = Math.hypot(tdx, tdy);
        if (len > 0.001) {
          const sway =
            Math.sin(p.dPhase + prog * Math.PI * 1.5) *
            p.dSway *
            Math.sin(prog * Math.PI);
          x += (-tdy / len) * sway;
          y += (tdx / len) * sway;
        }
        // Dots shrink a little as they turn to dust.
        r *= 1 - 0.45 * prog;
        fade = 1 - clamp01((pd - p.fd0) / (p.fd1 - p.fd0));
      }

      const alpha = fade * p.alphaMax;
      if (alpha < 0.02) continue;

      const level = Math.round(alpha * lastLevel);
      const bucket = buckets[level];
      bucket.push(x, y, r);
    }

    for (let b = 1; b <= lastLevel; b++) {
      const bucket = buckets[b];
      if (bucket.length === 0) continue;
      ctx.globalAlpha = b / lastLevel;
      ctx.beginPath();
      for (let i = 0; i < bucket.length; i += 3) {
        const x = bucket[i];
        const y = bucket[i + 1];
        const r = bucket[i + 2];
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, Math.PI * 2);
      }
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    return forming || flashing || disperseChanged;
  }, []);

  /** One-shot formed halftone for reduced motion — no rAF, no transitions. */
  const paintStatic = useCallback(() => {
    const ctx = ctxRef.current;
    const particles = particlesRef.current;
    if (!ctx || particles.length === 0) return;

    const { w, h } = sizeRef.current;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = colorRef.current;
    ctx.globalAlpha = 1;
    ctx.beginPath();
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (p.alphaMax < 0.02) continue;
      ctx.moveTo(p.tx + p.size, p.ty);
      ctx.arc(p.tx, p.ty, p.size, 0, Math.PI * 2);
    }
    ctx.fill();
  }, []);

  const loop = useCallback(
    function step(now: number) {
      if (!runningRef.current) return;
      const busy = paint(now);
      if (busy) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        // Idle: nothing moves → stop rAF.
        runningRef.current = false;
        rafRef.current = null;
      }
    },
    [paint],
  );

  const start = useCallback(() => {
    if (runningRef.current || shouldReduceMotion) return;
    runningRef.current = true;
    rafRef.current = requestAnimationFrame(loop);
  }, [loop, shouldReduceMotion]);

  useEffect(() => {
    startRef.current = start;
  }, [start]);

  const stop = useCallback(() => {
    runningRef.current = false;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  // In view → arm FORM once; out of view / hidden tab → PAUSE.
  useEffect(() => {
    if (shouldReduceMotion) return;
    const el = wrapRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          if (readyRef.current && formStartRef.current === null) {
            formStartRef.current = performance.now();
          }
          start();
        } else {
          stop();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);

    const onVis = () => {
      if (document.hidden) stop();
      else if (inViewRef.current) start();
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      stop();
    };
  }, [shouldReduceMotion, start, stop]);

  // Theme change → rebuild dots with the new color/size mapping, keeping
  // the formed state (no replay of the entry animation).
  const themeRef = useRef<boolean | null>(null);
  useEffect(() => {
    if (!resolvedTheme) return;
    const isDark = resolvedTheme === "dark";
    if (themeRef.current === isDark) return;
    themeRef.current = isDark;

    const img = imgRef.current;
    if (!img || !readyRef.current) return;
    buildParticles(img, isDark, false);
    if (shouldReduceMotion) {
      paintStatic();
    } else if (inViewRef.current) {
      start();
    }
  }, [resolvedTheme, buildParticles, paintStatic, shouldReduceMotion, start]);

  const handleImageLoad = useCallback(() => {
    const img = imgRef.current;
    if (!img || readyRef.current) return;
    const run = () => {
      const isDark = resolvedTheme ? resolvedTheme === "dark" : isDarkTheme();
      themeRef.current = isDark;
      buildParticles(img, isDark, true);
      if (shouldReduceMotion) {
        // Reduced motion: the formed halftone, drawn once — no FORM, no rAF.
        paintStatic();
        return;
      }
      // If the wrapper is already on screen (fast cache), arm FORM now.
      if (inViewRef.current && formStartRef.current === null) {
        formStartRef.current = performance.now();
      }
      start();
    };
    if (typeof img.decode === "function") {
      img.decode().then(run).catch(run);
    } else {
      run();
    }
  }, [buildParticles, paintStatic, resolvedTheme, shouldReduceMotion, start]);

  // A cached image can finish before hydration attaches onLoad — build anyway.
  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) handleImageLoad();
  }, [handleImageLoad]);

  useEffect(() => () => stop(), [stop]);

  return (
    <div
      ref={wrapRef}
      className="relative mx-auto aspect-2016/2112 w-full max-w-100 lg:max-w-115"
    >
      {/* Matte sampler only — opacity-0 from first paint; never painted. */}
      <Image
        ref={imgRef}
        src="/portrait-display.webp"
        alt={alt}
        fill
        sizes="(max-width: 1024px) 0px, 460px"
        className="dp-photo object-contain opacity-0"
        onLoad={handleImageLoad}
      />
      {/* Extended beyond the frame (EXT) so disperse drifts across the
          hero; zIndex -1 keeps the cloud behind the copy (readability, no
          contrast hit) and pointer-events-none keeps CTAs clickable. */}
      <canvas
        ref={canvasRef}
        className="absolute pointer-events-none"
        style={{
          left: `-${EXT.left * 100}%`,
          top: `-${EXT.top * 100}%`,
          width: `${(1 + EXT.left + EXT.right) * 100}%`,
          height: `${(1 + EXT.top + EXT.bottom) * 100}%`,
          zIndex: -1,
        }}
        aria-hidden="true"
      />
      {/* Amber halo ties the halftone to the hero grid language. */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 42%, color-mix(in oklch, var(--accent) 14%, transparent) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />
      {/* No-JS: reveal the photo so something always renders. */}
      <noscript
        dangerouslySetInnerHTML={{
          __html: "<style>.dp-photo{opacity:1!important}</style>",
        }}
      />
    </div>
  );
}
