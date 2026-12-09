"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Brain,
  Briefcase,
  Clock,
  Cloud,
  Code,
  Crown,
  Languages,
  Layers,
  Search,
  Shield,
  Signal,
  Sprout,
  type LucideIcon,
} from "lucide-react";
import { RoadmapIcon } from "@/components/roadmaps/RoadmapIcon";
import type { CategoryInfo } from "@/data/roadmaps";
import type { Level, RoadmapCategory } from "@/data/roadmaps/types";
import { useProgressCounts } from "./progress";

export type RoadmapCard = {
  slug: string;
  title: string;
  summary: string;
  icon: string;
  category: RoadmapCategory;
  level: Level;
  duration: string;
  stageCount: number;
  topicCount: number;
  /** Aramada eşleşsin diye: roller, araçlar, anahtar kelimeler. */
  haystack: string;
};

const CATEGORY_ICON: Record<RoadmapCategory, LucideIcon> = {
  temel: Sprout,
  diller: Languages,
  sektorel: Briefcase,
  gelistirme: Code,
  "veri-yz": Brain,
  altyapi: Cloud,
  guvenlik: Shield,
  uzmanlik: Crown,
};

/** İmleci izleyen ışık: kartın üstündeki konumu CSS değişkenine yazar. */
function trackPointer(e: React.MouseEvent<HTMLElement>) {
  const card = (e.target as HTMLElement).closest<HTMLElement>(".rm-card");
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${e.clientX - r.left}px`);
  card.style.setProperty("--my", `${e.clientY - r.top}px`);
}

const LEVELS: Level[] = ["Başlangıç", "Orta", "İleri"];

/** "Güvenlik" ile "guvenlik" aynı sonucu versin. */
function fold(s: string) {
  return s
    .toLocaleLowerCase("tr")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ı/g, "i");
}

export function RoadmapExplorer({
  cards,
  categories,
  order,
}: {
  cards: RoadmapCard[];
  categories: Record<RoadmapCategory, CategoryInfo>;
  order: RoadmapCategory[];
}) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<RoadmapCategory | "hepsi">("hepsi");
  const [level, setLevel] = useState<Level | "hepsi">("hepsi");
  const progress = useProgressCounts(cards.map((c) => c.slug));

  const filtered = useMemo(() => {
    const q = fold(query.trim());
    return cards.filter(
      (c) =>
        (cat === "hepsi" || c.category === cat) &&
        (level === "hepsi" || c.level === level) &&
        (!q || fold(`${c.title} ${c.summary} ${c.haystack}`).includes(q))
    );
  }, [cards, query, cat, level]);

  const grouped = order
    .map((key) => ({ key, items: filtered.filter((c) => c.category === key) }))
    .filter((g) => g.items.length > 0);

  const chip = (active: boolean) =>
    `px-3 py-1.5 rounded-md text-xs font-mono border transition-colors ${
      active
        ? "border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-soft)]"
        : "border-[var(--border)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
    }`;

  const countBy = (key: RoadmapCategory) => cards.filter((c) => c.category === key).length;

  return (
    <div id="haritalar" className="scroll-mt-24" onMouseMove={trackPointer}>
      <h2 className="text-xl font-semibold text-[var(--fg)] mb-5">Alanınızı seçin</h2>
      <div className="grid gap-3 grid-cols-2 lg:grid-cols-4 mb-8">
        {order.map((key) => {
          const Icon = CATEGORY_ICON[key];
          const on = cat === key;
          return (
            <button
              key={key}
              type="button"
              aria-pressed={on}
              onClick={() => setCat(on ? "hepsi" : key)}
              className="rm-tile rm-card rm-reveal card rounded-lg p-4 text-start"
            >
              <span className="flex items-center justify-between gap-2 mb-3">
                <Icon className="rm-icon w-5 h-5 text-[var(--accent)]" aria-hidden />
                {categories[key].fresh ? (
                  <span className="rm-badge text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded text-[var(--accent)]">
                    Yeni
                  </span>
                ) : (
                  <span className="text-[11px] font-mono text-[var(--fg-subtle)] tabular-nums">
                    {countBy(key)}
                  </span>
                )}
              </span>
              <span className="block text-sm font-semibold text-[var(--fg)]">{categories[key].label}</span>
              <span className="block text-xs text-[var(--fg-muted)] mt-1 leading-snug">
                {categories[key].blurb}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-4 mb-10">
        <label className="relative block">
          <span className="sr-only">Yol haritalarında ara</span>
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--fg-subtle)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Dil, alan, meslek ya da araç ara: Go, Python, akademisyen, pentest, Spark…"
            className="w-full rounded-md border border-[var(--border)] bg-[var(--bg-card)] pl-10 pr-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:outline-none focus:border-[var(--accent)]"
          />
        </label>

        <div className="flex flex-wrap items-center gap-2">
          {cat !== "hepsi" && (
            <>
              <button type="button" className={chip(false)} onClick={() => setCat("hepsi")}>
                ✕ {categories[cat].label}
              </button>
              <span className="hidden sm:block w-px h-5 bg-[var(--border)] mx-1" />
            </>
          )}
          {(["hepsi", ...LEVELS] as const).map((l) => (
            <button key={l} type="button" className={chip(level === l)} onClick={() => setLevel(l)}>
              {l === "hepsi" ? "Her seviye" : l}
            </button>
          ))}
        </div>
      </div>

      {grouped.length === 0 && (
        <p className="text-sm text-[var(--fg-muted)] py-12 text-center">
          Bu aramaya uyan bir yol haritası yok. Farklı bir kelime deneyin.
        </p>
      )}

      <div className="space-y-14">
        {grouped.map((g) => (
          <section key={g.key} aria-labelledby={`kat-${g.key}`}>
            <div className="flex items-baseline justify-between gap-4 mb-5 border-b border-[var(--border)] pb-3">
              <h2 id={`kat-${g.key}`} className="text-xl font-semibold text-[var(--fg)]">
                {categories[g.key].label}
              </h2>
              <span className="text-xs text-[var(--fg-subtle)] font-mono text-end">
                {g.items.length} harita · {categories[g.key].blurb}
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map((c) => {
                const done = progress[c.slug] ?? 0;
                const pct = Math.round((done / c.topicCount) * 100);
                return (
                  <Link
                    key={c.slug}
                    href={`/yol-haritalari/${c.slug}`}
                    className="group rm-card rm-reveal card rounded-lg p-5 h-full flex flex-col hover:border-[var(--accent)]/40"
                  >
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <span className="rm-icon grid place-items-center w-10 h-10 rounded-md border border-[var(--border-strong)] bg-[var(--accent-soft)]">
                        <RoadmapIcon name={c.icon} className="w-4 h-4 text-[var(--accent)]" />
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[var(--fg-subtle)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>

                    <h3 className="text-base font-semibold text-[var(--fg)] mb-1.5 group-hover:text-[var(--accent)] transition-colors">
                      {c.title}
                    </h3>
                    <p className="text-sm text-[var(--fg-muted)] leading-relaxed flex-1">{c.summary}</p>

                    <div className="mt-4 pt-3 border-t border-[var(--border)] flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-mono text-[var(--fg-subtle)]">
                      <span className="inline-flex items-center gap-1">
                        <Signal className="w-3 h-3" /> {c.level}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {c.duration}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Layers className="w-3 h-3" /> {c.stageCount} aşama
                      </span>
                    </div>

                    {done > 0 && (
                      <div className="mt-3" aria-label={`İlerleme yüzde ${pct}`}>
                        <div className="h-1 rounded-full bg-[var(--border)] overflow-hidden">
                          <div className="h-full bg-[var(--accent)] transition-[width] duration-500" style={{ width: `${pct}%` }} />
                        </div>
                        <span className="mt-1 block text-[10px] font-mono text-[var(--accent)]">
                          %{pct} tamamlandı
                        </span>
                      </div>
                    )}
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
