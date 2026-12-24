import type { Metadata } from "next";
import { seoMeta } from "@/lib/seo/metadata";
import { PageShell } from "@/components/layout/PageShell";
import { yearbookOpen } from "@/lib/yillik";
import { Aydinlatma } from "./Aydinlatma";
import { YillikForm } from "./YillikForm";

export const metadata: Metadata = seoMeta({
  path: "/yillik",
  title: "Yıllık Formu",
  description:
    "Büyük Veri Analistliği Programı yıllığı için fotoğraf, yıllık yazısı ve hocalara teşekkür notu.",
  // Bağlantı yalnız sınıfla paylaşılır; arama sonuçlarına girmesi gerekmez.
  noindex: true,
});

// Kapanış tarihi geçince sayfa kendiliğinden kapansın.
export const revalidate = 300;

export default function YillikPage() {
  return (
    <PageShell
      eyebrow="Büyük Veri Analistliği"
      title="Yıllığa sayfanı ekle."
      subtitle="Bir fotoğraf, arkadaşlarına bir yazı ve hocalarına kısa bir teşekkür notu yeterli."
    >
      <div className="max-w-2xl">
        <div className="card rounded-lg p-6 md:p-8">
          {yearbookOpen() ? (
            <YillikForm />
          ) : (
            <p className="text-center py-10 text-[var(--fg)]">Yıllık formu kapandı.</p>
          )}
        </div>

        <Aydinlatma
          data="ad soyad, fotoğraf, kısa satır, yıllık yazısı, teşekkür notu ile onayınızın tarihi ve saati"
          extra="Sayfanızın ardından arkadaşlarınızın size yazdığı notlar, yazanın adıyla yer alabilir."
        />
      </div>
    </PageShell>
  );
}
