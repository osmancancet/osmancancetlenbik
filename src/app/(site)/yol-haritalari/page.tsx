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
  title: "Yol Haritaları — Yapay Zekâ, Programlama Dilleri, Siber Güvenlik",
  description:
    "Adım adım yol haritaları: yapay zekâ ve LLM nasıl öğrenilir; akademisyen, öğretmen, hekim, hukukçu için yapay zekâ; Python, Go, Rust, JavaScript gibi 14 programlama dili; siber güvenlik, büyük veri, DevOps ve bulut. Her aşamada ücretsiz kaynaklar.",
  keywords: [
    "yazılım yol haritası",
    "roadmap",
    "programlama dili nasıl öğrenilir",
    "go yol haritası",
    "python yol haritası",
    "yapay zeka nasıl öğrenilir",
    "llm nasıl öğrenilir",
    "akademisyenler için yapay zeka",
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
      subtitle="Yapay zekâdan programlama dillerine, meslek meslek ve alan alan adım adım yol haritaları: hangi konuyu hangi sırayla öğreneceğiniz, her aşamada ne inşa edeceğiniz, hangi kaynakların işe yaradığı. İlerlemenizi işaretleyebilirsiniz — kayıt yalnızca tarayıcınızda tutulur."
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

      <section aria-labelledby="yz-vitrin" className="rm-ai relative mb-16 rounded-2xl border border-[var(--border-strong)] p-5 sm:p-8 overflow-hidden">
        <div aria-hidden className="rm-ai-orbit" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[var(--accent)] font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Öne çıkan
          </div>
          <h2 id="yz-vitrin" className="text-2xl md:text-3xl font-semibold tracking-tight text-[var(--fg)]">
            Yapay zekâyı öğrenin, işinize yerleştirin
          </h2>
          <p className="mt-2 text-[var(--fg-muted)] max-w-2xl">
            Kod bilmeden başlayın: önce modelin nasıl çalıştığını ve nasıl iyi kullanılacağını
            öğrenin, sonra kendi mesleğinize uygulayın.
          </p>

          <ul className="mt-6 grid gap-3 lg:grid-cols-3">
            {featured.map((r, i) => (
              <li key={r.slug} className={i === 0 ? "lg:row-span-3 lg:col-span-1" : "lg:col-span-2"}>
                <Link
                  href={`/yol-haritalari/${r.slug}`}
                  className={`group rm-card card rounded-xl h-full flex gap-4 hover:border-[var(--accent)]/50 ${
                    i === 0 ? "p-6 flex-col justify-between border-[var(--accent)]/40" : "p-4 items-center"
                  }`}
                >
                  <span
                    className={`rm-icon grid place-items-center shrink-0 rounded-lg border border-[var(--border-strong)] bg-[var(--accent-soft)] ${
                      i === 0 ? "w-14 h-14" : "w-10 h-10"
                    }`}
                  >
                    <RoadmapIcon name={r.icon} className={`text-[var(--accent)] ${i === 0 ? "w-6 h-6" : "w-4 h-4"}`} />
                  </span>
                  <span className="min-w-0 flex-1">
                    {i === 0 && (
                      <span className="rm-badge inline-block text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded text-[var(--accent)] mb-2">
                        Buradan başlayın
                      </span>
                    )}
                    <span
                      className={`block font-semibold text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors ${
                        i === 0 ? "text-xl" : "text-sm"
                      }`}
                    >
                      {r.title}
                    </span>
                    <span className={`block text-[var(--fg-muted)] mt-1 leading-snug ${i === 0 ? "text-sm" : "text-xs"}`}>
                      {r.summary}
                    </span>
                    <span className="block text-[11px] font-mono text-[var(--fg-subtle)] mt-2">
                      {r.level} · {r.duration} · {r.stages.length} aşama
                    </span>
                  </span>
                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 text-[var(--fg-subtle)] group-hover:text-[var(--accent)] transition-colors ${
                      i === 0 ? "absolute! top-5 end-5" : ""
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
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
