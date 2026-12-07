"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { arcPoint, easeThrow, flightDuration, isWinterSeason, type Point } from "@/lib/winter";

/**
 * Yılbaşı teması: logonun yanında kardan adam; sayfada bir yere tıklanınca
 * oraya kavisli bir kar topu fırlatır, top çarpınca dağılır.
 *
 * - Tıklamayı asla engellemez: çizim, `pointer-events: none` bir canvas'ta.
 * - Canvas ilk atışta oluşur, hareket bitince döngü kendini durdurur.
 * - "Hareketi azalt" tercihinde atış yapılmaz.
 * - Kardan adama tıklamak atışı kapatır/açar (tercih saklanır).
 */

const STORAGE_KEY = "kar-topu";
const MAX_BALLS = 10;
const MIN_GAP_MS = 90;

const LABELS: Record<Locale, { off: string; on: string }> = {
  tr: { off: "Kar topu atışını kapat", on: "Kar topu atışını aç" },
  en: { off: "Turn off snowball throwing", on: "Turn on snowball throwing" },
  de: { off: "Schneeballwerfen ausschalten", on: "Schneeballwerfen einschalten" },
  ar: { off: "إيقاف رمي كرات الثلج", on: "تشغيل رمي كرات الثلج" },
};

type Ball = { from: Point; to: Point; start: number; dur: number; spin: number };
type Flake = { x: number; y: number; vx: number; vy: number; r: number; born: number; life: number };
type Splat = { x: number; y: number; born: number; blobs: { dx: number; dy: number; r: number }[] };

function lightTheme() {
  return document.documentElement.getAttribute("data-theme") === "light";
}

class SnowLayer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private balls: Ball[] = [];
  private flakes: Flake[] = [];
  private splats: Splat[] = [];
  private raf = 0;
  private dpr = 1;

  constructor() {
    const c = document.createElement("canvas");
    c.setAttribute("aria-hidden", "true");
    c.dataset.snowLayer = "";
    Object.assign(c.style, {
      position: "fixed",
      inset: "0",
      width: "100vw",
      height: "100vh",
      pointerEvents: "none",
      zIndex: "60",
    });
    document.body.appendChild(c);
    this.canvas = c;
    this.ctx = c.getContext("2d")!;
    this.resize();
    window.addEventListener("resize", this.resize);
  }

  private resize = () => {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(window.innerWidth * this.dpr);
    this.canvas.height = Math.round(window.innerHeight * this.dpr);
  };

  get busy() {
    return this.balls.length;
  }

  throw(from: Point, to: Point) {
    const now = performance.now();
    this.balls.push({
      from,
      to,
      start: now,
      dur: flightDuration(from, to),
      spin: (Math.random() - 0.5) * 10,
    });
    if (!this.raf) this.raf = requestAnimationFrame(this.frame);
  }

  private impact(p: Point, now: number) {
    const n = 12 + Math.floor(Math.random() * 5);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = 0.08 + Math.random() * 0.22; // px/ms
      this.flakes.push({
        x: p.x,
        y: p.y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s - 0.12,
        r: 1.2 + Math.random() * 2.4,
        born: now,
        life: 450 + Math.random() * 400,
      });
    }
    const blobs = Array.from({ length: 6 }, () => ({
      dx: (Math.random() - 0.5) * 14,
      dy: (Math.random() - 0.5) * 10,
      r: 3 + Math.random() * 5,
    }));
    this.splats.push({ x: p.x, y: p.y, born: now, blobs });
  }

  private frame = (now: number) => {
    const { ctx, dpr } = this;
    const light = lightTheme();
    const fill = light ? "#ffffff" : "#f4f8fb";
    const shade = light ? "#c9d6e2" : "#cfdce8";
    const edge = light ? "rgba(70, 92, 112, 0.55)" : "rgba(160, 185, 205, 0.45)";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Lekeler (çarpma izi): hızla büyüyüp söner.
    this.splats = this.splats.filter((s) => {
      const t = (now - s.born) / 650;
      if (t >= 1) return false;
      ctx.globalAlpha = (1 - t) * 0.85;
      ctx.fillStyle = shade;
      const grow = 0.6 + Math.min(1, t * 4) * 0.6;
      for (const b of s.blobs) {
        ctx.beginPath();
        ctx.arc(s.x + b.dx * grow, s.y + b.dy * grow, b.r * grow, 0, Math.PI * 2);
        ctx.fill();
      }
      return true;
    });

    // Kırıntılar: yerçekimiyle düşer.
    this.flakes = this.flakes.filter((f) => {
      const age = now - f.born;
      if (age >= f.life) return false;
      const x = f.x + f.vx * age;
      const y = f.y + f.vy * age + 0.0006 * age * age;
      ctx.globalAlpha = 1 - age / f.life;
      ctx.fillStyle = fill;
      ctx.strokeStyle = edge;
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.arc(x, y, f.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      return true;
    });

    // Uçan toplar.
    ctx.globalAlpha = 1;
    this.balls = this.balls.filter((b) => {
      const raw = (now - b.start) / b.dur;
      if (raw >= 1) {
        this.impact(b.to, now);
        return false;
      }
      const t = easeThrow(raw);
      const p = arcPoint(b.from, b.to, t);
      // Ekrana doğru gelme hissi: yol boyunca hafifçe büyür.
      const r = 6 + 4 * Math.sin(Math.PI * Math.min(1, raw * 0.9 + 0.1)) + raw * 2.5;
      const g = ctx.createRadialGradient(p.x - r * 0.35, p.y - r * 0.35, r * 0.15, p.x, p.y, r);
      g.addColorStop(0, "#ffffff");
      g.addColorStop(0.65, fill);
      g.addColorStop(1, shade);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(b.spin * raw);
      ctx.translate(-p.x, -p.y);
      ctx.fillStyle = g;
      ctx.strokeStyle = edge;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Yüzeydeki küçük kar pürüzü — dönüşü görünür kılar.
      ctx.fillStyle = shade;
      ctx.beginPath();
      ctx.arc(p.x + r * 0.35, p.y + r * 0.2, r * 0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return true;
    });

    ctx.globalAlpha = 1;
    if (this.balls.length || this.flakes.length || this.splats.length) {
      this.raf = requestAnimationFrame(this.frame);
    } else {
      this.raf = 0;
      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  };

  destroy() {
    cancelAnimationFrame(this.raf);
    window.removeEventListener("resize", this.resize);
    this.canvas.remove();
  }
}

export function Snowman({ locale }: { locale: Locale }) {
  const [inSeason, setInSeason] = useState(true);
  const [enabled, setEnabled] = useState(true);
  const [throwKey, setThrowKey] = useState(0);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const layerRef = useRef<SnowLayer | null>(null);
  const lastRef = useRef(0);
  const t = LABELS[locale];

  // Sunucu çıktısı sezonu derleme anında belirler; bayatlamışsa burada düzelt.
  useEffect(() => {
    setInSeason(isWinterSeason());
    try {
      if (localStorage.getItem(STORAGE_KEY) === "off") setEnabled(false);
    } catch {}
  }, []);

  const onDocClick = useCallback((e: MouseEvent) => {
    // Klavyeyle tetiklenen "click" (Enter/Boşluk) konumsuzdur: atış yok.
    if (e.button !== 0 || e.detail === 0) return;
    const btn = buttonRef.current;
    if (!btn || btn.contains(e.target as Node)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const now = performance.now();
    if (now - lastRef.current < MIN_GAP_MS) return;
    lastRef.current = now;

    const layer = (layerRef.current ??= new SnowLayer());
    if (layer.busy >= MAX_BALLS) return;

    const r = btn.getBoundingClientRect();
    // Kaldırılmış elin ucu: SVG'nin sağ üstü (çizim RTL'de de aynalanmıyor).
    const hand = { x: r.left + 0.9 * r.width, y: r.top + 0.37 * r.height };
    layer.throw(hand, { x: e.clientX, y: e.clientY });
    setThrowKey((k) => k + 1);
  }, []);

  useEffect(() => {
    if (!inSeason || !enabled) return;
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [inSeason, enabled, onDocClick]);

  useEffect(
    () => () => {
      layerRef.current?.destroy();
      layerRef.current = null;
    },
    []
  );

  if (!inSeason) return null;

  const toggle = () => {
    const next = !enabled;
    setEnabled(next);
    try {
      localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
    } catch {}
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={enabled ? t.off : t.on}
      title={enabled ? t.off : t.on}
      className={`snowman shrink-0 -my-3 w-9 h-11 rounded-md transition-opacity hover:opacity-100 ${
        enabled ? "opacity-100" : "opacity-55"
      }`}
    >
      <svg viewBox="0 0 40 50" className="w-full h-full overflow-visible" aria-hidden>
        <defs>
          <radialGradient id="snowman-body" cx="38%" cy="32%" r="75%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="70%" stopColor="#eef4f9" />
            <stop offset="100%" stopColor="#c8d6e3" />
          </radialGradient>
        </defs>

        {/* Gölge */}
        <ellipse cx="20" cy="47.5" rx="11" ry="1.8" fill="var(--fg)" opacity="0.15" />

        <g className="snowman-sway">
          {/* Sol kol (sabit) */}
          <path d="M11 30 L3 25 M6 27 L4 23.5" stroke="#7a5230" strokeWidth="1.6" strokeLinecap="round" fill="none" />

          {/* Gövde */}
          <circle cx="20" cy="36" r="11" fill="url(#snowman-body)" stroke="#9fb2c3" strokeWidth="0.8" />
          <circle cx="20" cy="32" r="1.1" fill="#1d2b36" />
          <circle cx="20" cy="36.5" r="1.1" fill="#1d2b36" />
          <circle cx="20" cy="41" r="1.1" fill="#1d2b36" />

          {/* Kafa */}
          <circle cx="20" cy="17.5" r="7.5" fill="url(#snowman-body)" stroke="#9fb2c3" strokeWidth="0.8" />
          <circle cx="17.3" cy="16" r="0.95" fill="#1d2b36" />
          <circle cx="22.7" cy="16" r="0.95" fill="#1d2b36" />
          <path d="M20 18 L26.5 19.3 L20 19.8 Z" fill="#f08a24" />
          <path d="M17 21.2 Q20 23 23 21.2" stroke="#1d2b36" strokeWidth="0.7" strokeLinecap="round" fill="none" />

          {/* Atkı */}
          <path d="M12.8 23.6 Q20 27.4 27.2 23.6 L27.2 26.2 Q20 29.6 12.8 26.2 Z" fill="#d62f3a" />
          <path d="M23.5 26.5 L25.5 33.5 L22.6 33.8 L21.6 27.3 Z" fill="#b8232e" />
          <path d="M14.5 25 L15.6 26.8 M18 26.2 L18.8 28 M22 26.2 L22.6 27.8" stroke="#ffffff" strokeWidth="0.7" opacity="0.7" />

          {/* Silindir şapka */}
          <rect x="12.5" y="9.6" width="15" height="1.9" rx="0.9" fill="#1d2b36" />
          <rect x="15" y="2.4" width="10" height="7.8" rx="1" fill="#1d2b36" />
          <rect x="15" y="7.4" width="10" height="1.6" fill="#d62f3a" />

          {/* Sağ kol (atan el) + eldeki kar topu */}
          <g key={throwKey} className={throwKey ? "snowman-arm snowman-arm--throw" : "snowman-arm"}>
            <path d="M29 30 L36 20 M34 23 L37.5 22" stroke="#7a5230" strokeWidth="1.6" strokeLinecap="round" fill="none" />
            {enabled && <circle cx="36.3" cy="18.6" r="2.4" fill="#ffffff" stroke="#9fb2c3" strokeWidth="0.6" className="snowman-ball" />}
          </g>
        </g>
      </svg>
    </button>
  );
}
