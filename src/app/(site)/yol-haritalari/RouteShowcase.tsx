"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Route } from "lucide-react";
import { RoadmapIcon } from "@/components/roadmaps/RoadmapIcon";

export type ShowcaseTrack = {
  title: string;
  goal: string;
  steps: { slug: string; title: string; icon: string }[];
};

const W = 1000;
const H = 150;
const ROTATE_MS = 7000;

/** Durakların üstünden geçen yumuşak, dalgalı yol. */
function layout(n: number) {
  const nodes = Array.from({ length: n }, (_, i) => ({
    x: (W * (i + 0.5)) / n,
    y: i % 2 === 0 ? 100 : 50,
  }));
  const pts = [{ x: 0, y: 75 }, ...nodes, { x: W, y: 75 }];
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const p = pts[i - 1];
    const q = pts[i];
    const dx = (q.x - p.x) / 2;
    d += ` C ${p.x + dx} ${p.y}, ${q.x - dx} ${q.y}, ${q.x} ${q.y}`;
  }
  return { nodes, d };
}

/**
 * "Nereden başlamalıyım?" sorusunun cevabı: hedef seçilir, yol çizilir,
 * duraklar sırayla belirir. Kendi kendine döner; ziyaretçi bir hedefe
 * dokununca ya da üstünde durunca dönmeyi bırakır.
 */
export function RouteShowcase({ tracks }: { tracks: ShowcaseTrack[] }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!auto || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setActive((i) => (i + 1) % tracks.length), ROTATE_MS);
    return () => window.clearInterval(t);
  }, [auto, paused, tracks.length]);

  const track = tracks[active];
  const { nodes, d } = layout(track.steps.length);

  return (
    <section
      aria-labelledby="rotalar"
      className="mb-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="flex items-center gap-2 mb-2">
        <Route className="w-4 h-4 text-[var(--accent)]" />
        <h2 id="rotalar" className="text-xl font-semibold text-[var(--fg)]">
          Hedefinizi seçin, rotayı görün
        </h2>
      </div>
      <p className="text-sm text-[var(--fg-muted)] mb-5 max-w-2xl">
        Ne olmak istediğinizi biliyorsanız haritaları bu sırayla izleyin.
      </p>

      <div role="tablist" aria-label="Hedefe göre rotalar" className="flex gap-2 overflow-x-auto pb-3 -mx-6 px-6 sm:mx-0 sm:px-0 sm:flex-wrap">
        {tracks.map((t, i) => (
          <button
            key={t.title}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls="rota-paneli"
            onClick={() => {
              setActive(i);
              setAuto(false);
            }}
            className={`shrink-0 px-3.5 py-2 rounded-full text-sm border transition-colors ${
              i === active
                ? "border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-soft)]"
                : "border-[var(--border)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
            }`}
          >
            {t.title}
          </button>
        ))}
      </div>

      <div
        id="rota-paneli"
        role="tabpanel"
        aria-label={track.title}
        className="rm-stage rounded-xl border border-[var(--border)] p-5 sm:p-8 overflow-hidden"
      >
        <p className="text-[var(--fg)] text-lg font-medium">{track.goal}</p>
        <p className="text-xs font-mono text-[var(--fg-subtle)] mt-1">
          {track.steps.length} harita · sırayla
        </p>

        {/* key: hedef değişince yol baştan çizilsin */}
        <div key={active}>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="hidden sm:block w-full h-auto mt-4"
            aria-hidden
            focusable="false"
          >
            <path d={d} fill="none" stroke="var(--border-strong)" strokeWidth="2" strokeDasharray="2 8" />
            <path d={d} pathLength={1} fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" className="rm-path" />
            <path d={d} pathLength={1} fill="none" stroke="var(--accent-bright)" strokeWidth="5" strokeLinecap="round" className="rm-path-flow" />
            {nodes.map((n, i) => (
              <g key={i} className="rm-node" style={{ "--at": n.x / W } as React.CSSProperties}>
                <circle cx={n.x} cy={n.y} r="22" fill="var(--bg)" stroke="var(--accent)" strokeWidth="2" />
                <text
                  x={n.x}
                  y={n.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="18"
                  fontFamily="var(--font-geist-mono)"
                  fill="var(--accent)"
                >
                  {i + 1}
                </text>
              </g>
            ))}
          </svg>

          <ol
            className="mt-4 grid gap-2 sm:gap-3 sm:[grid-template-columns:repeat(var(--n),minmax(0,1fr))]"
            style={{ "--n": track.steps.length } as React.CSSProperties}
          >
            {track.steps.map((s, i) => (
              <li
                key={s.slug}
                className="rm-step"
                style={{ "--at": (i + 0.5) / track.steps.length } as React.CSSProperties}
              >
                <Link
                  href={`/yol-haritalari/${s.slug}`}
                  className="group flex sm:flex-col items-center sm:text-center gap-3 sm:gap-2 h-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 sm:py-3 hover:border-[var(--accent)] transition-colors"
                >
                  <span className="sm:hidden grid place-items-center w-6 h-6 shrink-0 rounded-full border border-[var(--accent)] text-[11px] font-mono text-[var(--accent)]">
                    {i + 1}
                  </span>
                  <RoadmapIcon name={s.icon} className="w-4 h-4 shrink-0 text-[var(--accent)]" />
                  <span className="text-sm text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors leading-snug">
                    {s.title}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>

        <Link
          href={`/yol-haritalari/${track.steps[0].slug}`}
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-[var(--accent)] text-[var(--bg)] px-4 py-2 text-sm font-medium hover:opacity-90 transition-opacity"
        >
          İlk adımdan başla
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
