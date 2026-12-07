import type { Metadata } from "next";
import { cache } from "react";
import { seoMeta } from "@/lib/seo/metadata";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Presentation,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  FileText,
  Radio,
} from "lucide-react";
import { databaseConfigured, prisma } from "@/lib/prisma";
import { courseWeekParams } from "@/lib/staticParams";
import { Reveal } from "@/components/ui/Reveal";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";

type WeekLike = {
  notes: string | null;
  slides: string | null;
  resources: string | null;
  presentationSlug: string | null;
};

function weekHasContent(w: WeekLike): boolean {
  return Boolean(w.notes || w.slides || w.resources || w.presentationSlug);
}

// İçerik yalnızca admin panelden değişiyor ve her değişiklik önbelleği
// anında tazeliyor (bkz. lib/revalidate.ts). Bu süre sadece güvenlik ağı.
export const revalidate = 86400;

function parseWeek(week: string): number | null {
  if (!/^\d+$/.test(week)) return null;
  const n = Number(week);
  return Number.isInteger(n) ? n : null;
}

const loadCourse = cache(async (slug: string) => {
  if (!databaseConfigured()) return null;
  return prisma.course.findUnique({
    where: { slug },
    include: { weeks: { orderBy: { weekNumber: "asc" } } },
  });
});

export async function generateStaticParams() {
  return courseWeekParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; week: string }>;
}): Promise<Metadata> {
  const { slug, week } = await params;
  const weekNumber = parseWeek(week);
  const course = weekNumber == null ? null : await loadCourse(slug);
  const w = course?.weeks.find((item) => item.weekNumber === weekNumber);
  if (!course || !w) notFound();
  // Başlıkta ders adı da var: "8. Hafta · Ara Sınav" gibi başlıklar birçok
  // derste tekrarlandığı için arama sonuçlarında birbirinden ayrılamıyordu.
  return seoMeta({
    path: `/dersler/${slug}/hafta/${w.weekNumber}`,
    title: `${course.title} – ${w.weekNumber}. Hafta: ${w.topic}`,
    description: `${course.title} dersi ${w.weekNumber}. hafta: ${w.topic}. ${course.program}.`,
  });
}

export default async function WeekDetailPage({
  params,
}: {
  params: Promise<{ slug: string; week: string }>;
}) {
  const { slug, week } = await params;
  const weekNumber = parseWeek(week);
  const course = weekNumber == null ? null : await loadCourse(slug);
  if (!course) notFound();

  const current = course.weeks.find((w) => w.weekNumber === weekNumber);
  if (!current) notFound();

  const idx = course.weeks.findIndex((w) => w.weekNumber === weekNumber);
  // Önceki/sonraki haftaya içeriği OLAN ilk komşuyu bul — boş haftalara gitmesin.
  const prevWeek =
    course.weeks
      .slice(0, idx)
      .reverse()
      .find((w) => weekHasContent(w)) ?? null;
  const nextWeek =
    course.weeks.slice(idx + 1).find((w) => weekHasContent(w)) ?? null;

  const currentHasContent = weekHasContent(current);

  return (
    <section className="relative pt-32 pb-24 px-6">
      <div className="relative max-w-3xl mx-auto">
        <Reveal>
          <Link
            href={`/dersler/${course.slug}`}
            className="inline-flex items-center gap-2 text-sm text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            {course.title}
          </Link>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="text-xs uppercase tracking-[0.18em] text-[var(--accent)] font-mono mb-4">
            {current.weekNumber}. Hafta
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-[var(--fg)] leading-tight mb-8">
            {current.topic}
          </h1>
        </Reveal>

        {!currentHasContent && (
          <Reveal delay={0.15}>
            <div className="card rounded-lg p-12 text-center mb-12">
              <BookOpen className="w-10 h-10 text-[var(--fg-subtle)] mx-auto mb-4" />
              <p className="text-sm text-[var(--fg-muted)]">
                Bu hafta için henüz içerik eklenmedi.
              </p>
            </div>
          </Reveal>
        )}

        {(current.slides || current.presentationSlug) && (
          <Reveal delay={0.15}>
            <div className="flex flex-wrap items-center gap-3 mb-12">
              <Link
                href={`/dersler/${course.slug}/hafta/${current.weekNumber}/sunum`}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[var(--accent)] text-[var(--bg)] font-medium rounded-md hover:bg-[var(--accent-bright)] transition-colors"
              >
                <Presentation className="w-4 h-4" />
                Sunumu Başlat
              </Link>
              {/* İki içerik birden varsa React sunumu önceleniyor; markdown
                  slaytlar aksi hâlde hiçbir yerden erişilemez kalıyordu. */}
              {current.slides && current.presentationSlug && (
                <Link
                  href={`/dersler/${course.slug}/hafta/${current.weekNumber}/sunum?format=markdown`}
                  className="inline-flex items-center gap-2 px-5 py-3 border border-[var(--border-strong)] text-[var(--fg-muted)] font-medium rounded-md hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  Yazılı slaytlar
                </Link>
              )}
              <Link
                href="/canli"
                className="inline-flex items-center gap-2 px-5 py-3 border border-[var(--border-strong)] text-[var(--fg-muted)] font-medium rounded-md hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <Radio className="w-4 h-4" />
                Canlı derse katıl
              </Link>
            </div>
          </Reveal>
        )}

        {current.notes && (
          <Reveal delay={0.2}>
            <div className="mb-12">
              <h2 className="text-xs uppercase tracking-[0.18em] text-[var(--fg-subtle)] font-mono mb-4">
                Ders Notları
              </h2>
              <MarkdownRenderer content={current.notes} />
            </div>
          </Reveal>
        )}

        {current.resources && (
          <Reveal delay={0.25}>
            <div className="mb-12">
              <h2 className="text-xs uppercase tracking-[0.18em] text-[var(--fg-subtle)] font-mono mb-4">
                Kaynaklar
              </h2>
              <MarkdownRenderer content={current.resources} />
            </div>
          </Reveal>
        )}

        {/* Pagination */}
        <Reveal delay={0.3}>
          <div className="grid grid-cols-2 gap-3 mt-16 pt-8 border-t border-[var(--border)]">
            {prevWeek ? (
              <Link
                href={`/dersler/${course.slug}/hafta/${prevWeek.weekNumber}`}
                className="card rounded-lg p-4 hover:border-[var(--accent)]/40 group"
              >
                <div className="flex items-center gap-2 text-xs text-[var(--fg-subtle)] mb-1">
                  <ChevronLeft className="w-3 h-3" />
                  {prevWeek.weekNumber}. Hafta
                </div>
                <div className="text-sm text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors truncate">
                  {prevWeek.topic}
                </div>
              </Link>
            ) : (
              <div />
            )}
            {nextWeek ? (
              <Link
                href={`/dersler/${course.slug}/hafta/${nextWeek.weekNumber}`}
                className="card rounded-lg p-4 hover:border-[var(--accent)]/40 group text-right"
              >
                <div className="flex items-center justify-end gap-2 text-xs text-[var(--fg-subtle)] mb-1">
                  {nextWeek.weekNumber}. Hafta
                  <ChevronRight className="w-3 h-3" />
                </div>
                <div className="text-sm text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors truncate">
                  {nextWeek.topic}
                </div>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
