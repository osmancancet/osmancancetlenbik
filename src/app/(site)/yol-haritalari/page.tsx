import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import {
  allResources,
  categories,
  categoryOrder,
  getRoadmap,
  roadmaps,
  spotlight,
  topicCount,
  tracks,
} from "@/data/roadmaps";
import { seoMeta } from "@/lib/seo/metadata";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/seo/jsonLd";
import { Counter } from "@/components/ui/Counter";
import { RoadmapIcon } from "@/components/roadmaps/RoadmapIcon";
import { RoadmapExplorer, type RoadmapCard } from "./RoadmapExplorer";
import { RouteShowcase, type ShowcaseTrack } from "./RouteShowcase";
import "./roadmaps.css";

export const metadata: Metadata = seoMeta({
  path: "/yol-haritalari",
  title: "Yol Haritaları — Programlama Dilleri, Yapay Zekâ, Siber Güvenlik",
  description:
    "Adım adım yol haritaları: Python, Go, Rust, JavaScript gibi 14 programlama dili; yapay zekâ, siber güvenlik, büyük veri, DevOps ve bulut. Her aşamada ücretsiz kaynaklar.",
  keywords: [
    "yazılım yol haritası",
    "roadmap",
    "programlama dili nasıl öğrenilir",
    "go yol haritası",
    "python yol haritası",
    "yapay zeka nasıl öğrenilir",
    "siber güvenlik yol haritası",
    "büyük veri yol haritası",
    "ücretsiz yazılım kursları",
  ],
});

export default function YolHaritalariPage() {
  const cards: RoadmapCard[] = roadmaps.map((r) => ({
    slug: r.slug,
    title: r.title,
    summary: r.summary,
    icon: r.icon,
    category: r.category,
    level: r.level,
    duration: r.duration,
    stageCount: r.stages.length,
    topicCount: topicCount(r),
    haystack: [...r.roles, ...r.tools, ...r.keywords].join(" "),
  }));

  const stats = [
    { value: roadmaps.length, label: "yol haritası" },
    { value: roadmaps.reduce((n, r) => n + r.stages.length, 0), label: "aşama" },
    { value: roadmaps.reduce((n, r) => n + topicCount(r), 0), label: "konu" },
    {
      value: new Set(roadmaps.flatMap((r) => allResources(r).map((x) => x.url))).size,
      label: "kurs ve kaynak",
    },
  ];

  const showcase: ShowcaseTrack[] = tracks.map((t) => ({
    title: t.title,
    goal: t.goal,
    steps: t.steps
      .map(getRoadmap)
      .filter((r) => r !== undefined)
      .map((r) => ({ slug: r.slug, title: r.title, icon: r.icon })),
  }));
  const featured = spotlight.map(getRoadmap).filter((r) => r !== undefined);

  return (
    <PageShell
      eyebrow="Yol Haritaları"
      title="Nereden başlamalı?"
      subtitle="Dil dil, alan alan adım adım yol haritaları: hangi konuyu hangi sırayla öğreneceğiniz, her aşamada ne inşa edeceğiniz, hangi kaynakların işe yaradığı. İlerlemenizi işaretleyebilirsiniz — kayıt yalnızca tarayıcınızda tutulur."
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          breadcrumbJsonLd([
            { name: "Ana Sayfa", path: "/" },
            { name: "Yol Haritaları", path: "/yol-haritalari" },
          ])
        )}
      />

      <dl className="grid grid-cols-2 md:grid-cols-4 gap-px mb-10 rounded-lg overflow-hidden border border-[var(--border)] bg-[var(--border)]">
        {stats.map((s) => (
          <div key={s.label} className="bg-[var(--bg-card)] px-5 py-4">
            <dt className="text-[11px] font-mono uppercase tracking-wider text-[var(--fg-subtle)]">
              {s.label}
            </dt>
            <dd className="text-3xl font-semibold text-[var(--accent)] tabular-nums">
              <Counter value={s.value} duration={1200} />
            </dd>
          </div>
        ))}
      </dl>

      <section aria-labelledby="one-cikanlar" className="mb-16">
        <h2 id="one-cikanlar" className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--fg-subtle)] mb-3">
          <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" />
          Yeni eklenenler
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((r) => (
            <li key={r.slug}>
              <Link
                href={`/yol-haritalari/${r.slug}`}
                className="group rm-card card rounded-lg p-4 h-full flex items-start gap-3 hover:border-[var(--accent)]/40"
              >
                <span className="rm-icon grid place-items-center w-9 h-9 shrink-0 rounded-md border border-[var(--border-strong)] bg-[var(--accent-soft)]">
                  <RoadmapIcon name={r.icon} className="w-4 h-4 text-[var(--accent)]" />
                </span>
                <span className="min-w-0">
                  <span className="flex items-center gap-1 text-sm font-semibold text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
                    {r.title}
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[var(--fg-subtle)] group-hover:text-[var(--accent)]" />
                  </span>
                  <span className="block text-xs text-[var(--fg-muted)] mt-1 leading-snug">
                    {r.duration} · {r.stages.length} aşama
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <RouteShowcase tracks={showcase} />

      <RoadmapExplorer cards={cards} categories={categories} order={categoryOrder} />

      <p className="mt-16 text-xs text-[var(--fg-subtle)] max-w-3xl leading-relaxed">
        Süreler günde 1-2 saat ayıran biri için kaba tahmindir. Bağlantılar ilgili
        platformun ana sayfasına verilmiştir; kurs içerikleri ve ücretler
        platformlar tarafından değiştirilebilir.
      </p>
    </PageShell>
  );
}
