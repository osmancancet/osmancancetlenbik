import type { Metadata } from "next";
import { seoMeta } from "@/lib/seo/metadata";
import { PageShell } from "@/components/layout/PageShell";
import { YEARBOOK_RETENTION_UNTIL, yearbookOpen } from "@/lib/yillik";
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

        <section
          id="aydinlatma-metni"
          className="mt-12 scroll-mt-28 text-sm text-[var(--fg-muted)] leading-relaxed space-y-3"
        >
          <h2 className="text-base font-medium text-[var(--fg)]">
            Kişisel verilerin korunması hakkında aydınlatma metni
          </h2>
          <p>
            Bu formla paylaştığınız veriler, 6698 sayılı Kişisel Verilerin Korunması
            Kanunu (KVKK) kapsamında veri sorumlusu sıfatıyla Osman Can Çetlenbik
            tarafından işlenir.
          </p>
          <p>
            <span className="text-[var(--fg)]">İşlenen veriler:</span> ad soyad, fotoğraf,
            kısa satır, yıllık yazısı, teşekkür notu ile onayınızın tarihi ve saati.
          </p>
          <p>
            <span className="text-[var(--fg)]">Amaç ve yayın:</span> Büyük Veri Analistliği
            Programı yıllığının hazırlanması. Yıllık, Manisa Teknik Bilimler Meslek
            Yüksekokulu’nun internet sitesinde herkese açık olarak yayınlanır.
          </p>
          <p>
            <span className="text-[var(--fg)]">Hukuki sebep ve aktarım:</span> verileriniz
            açık rızanıza dayanarak (KVKK m. 5/1) işlenir. Site, yurt dışında bulunabilen
            bulut sunucularında çalıştığı için verileriniz bu sunucularda saklanır; bu
            aktarım da açık rızanıza dayanır (KVKK m. 9).
          </p>
          <p>
            <span className="text-[var(--fg)]">Saklama süresi:</span> formla gönderilen
            kayıtlar en geç {YEARBOOK_RETENTION_UNTIL} tarihinde silinir. Yayınlanan
            yıllıktaki sayfanızın kaldırılmasını her zaman isteyebilirsiniz.
          </p>
          <p>
            <span className="text-[var(--fg)]">Haklarınız:</span> KVKK m. 11 uyarınca
            verilerinizin işlenip işlenmediğini öğrenme, düzeltilmesini veya silinmesini
            isteme ve rızanızı geri alma hakkına sahipsiniz. Talepleriniz için{" "}
            <a
              href="mailto:osman.cetlenbik@cbu.edu.tr"
              className="text-[var(--accent)] hover:underline"
            >
              osman.cetlenbik@cbu.edu.tr
            </a>{" "}
            adresine yazabilirsiniz.
          </p>
        </section>
      </div>
    </PageShell>
  );
}
