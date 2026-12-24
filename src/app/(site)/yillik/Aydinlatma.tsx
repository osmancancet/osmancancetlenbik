import { YEARBOOK_RETENTION_UNTIL } from "@/lib/yillik";

/** Yıllık formlarının ortak KVKK aydınlatma metni. Metin değişirse onay sürümünü artırın. */
export function Aydinlatma({ data, extra }: { data: string; extra?: string }) {
  return (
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
        <span className="text-[var(--fg)]">İşlenen veriler:</span> {data}.
      </p>
      <p>
        <span className="text-[var(--fg)]">Amaç ve yayın:</span> Büyük Veri Analistliği
        Programı yıllığının hazırlanması. Yıllık, Manisa Teknik Bilimler Meslek
        Yüksekokulu’nun internet sitesinde herkese açık olarak yayınlanır. {extra}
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
  );
}
