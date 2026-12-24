import type { VeriTuru } from "@/data/veriIhlalleri";

/** Sızan veri türlerinden kişiye özel yapılacaklar listesi üretir. Saf fonksiyonlar. */

export type Oncelik = "hemen" | "bu-hafta" | "surekli";

export type Adim = {
  id: string;
  oncelik: Oncelik;
  baslik: string;
  aciklama: string;
  baglanti?: { ad: string; url: string };
  /** Boşsa her durumda gösterilir; doluysa türlerden biri yeterli. */
  icin: VeriTuru[];
};

export const ONCELIK_ADI: Record<Oncelik, string> = {
  hemen: "Bugün yap",
  "bu-hafta": "Bu hafta yap",
  surekli: "Bundan sonra dikkat et",
};

const ADIMLAR: Adim[] = [
  {
    id: "kart-kapat",
    oncelik: "hemen",
    icin: ["kart"],
    baslik: "Kartını kapattır, yenisini iste",
    aciklama:
      "Bankanı kartın arkasındaki numaradan ara. Yeni kart gelene kadar eski kartı internet alışverişine kapat, son hareketleri kontrol et ve tanımadığın işleme itiraz et.",
  },
  {
    id: "parola-degistir",
    oncelik: "hemen",
    icin: ["parola"],
    baslik: "Parolanı değiştir, aynısını kullandığın her yerde de",
    aciklama:
      "Saldırganlar sızan parolayı başka sitelerde de dener. Önce e-posta hesabından başla: diğer hesapların parolası oradan sıfırlanır. Parola hash'li sızdıysa da değiştir.",
  },
  {
    id: "iki-asama",
    oncelik: "hemen",
    icin: ["parola", "eposta"],
    baslik: "E-postanda iki aşamalı doğrulamayı aç",
    aciklama:
      "Parolan bilinse bile hesabına girilmesini zorlaştırır. Seçenek varsa SMS yerine doğrulama uygulaması ya da geçiş anahtarı (passkey) kullan.",
  },
  {
    id: "hat-sorgula",
    oncelik: "hemen",
    icin: ["tckn", "kimlik-belgesi"],
    baslik: "Adına açılmış telefon hattı var mı, bak",
    aciklama:
      "e-Devlet'teki Mobil Hat Sorgulama, adına kayıtlı hatları gösterir. Tanımadığın bir hat görürsen ilgili operatöre başvur.",
    baglanti: { ad: "e-Devlet: Mobil Hat Sorgulama", url: "https://www.turkiye.gov.tr/mobil-hat-sorgulama" },
  },
  {
    id: "kredi-sorgula",
    oncelik: "hemen",
    icin: ["tckn", "kimlik-belgesi"],
    baslik: "Adına kredi ya da kart çıkmış mı, bak",
    aciklama:
      "Türkiye Bankalar Birliği'nin Risk Merkezi Raporu'na e-Devlet'ten başvurabilirsin. Tanımadığın bir borç görürsen hem bankaya hem savcılığa başvur.",
    baglanti: { ad: "e-Devlet: Risk Merkezi Raporu", url: "https://www.turkiye.gov.tr/turkiye-bankalar-birligi-risk-merkezi-raporu-basvurusu" },
  },
  {
    id: "kimlik-yenile",
    oncelik: "bu-hafta",
    icin: ["kimlik-belgesi"],
    baslik: "Kimlik kartını yenilemeyi değerlendir",
    aciklama:
      "Yeni kartın seri numarası farklı olur. T.C. kimlik numaran değişmez, bu yüzden hat ve kredi kontrolünü yine de yap.",
  },
  {
    id: "sizinti-kontrol",
    oncelik: "bu-hafta",
    icin: ["eposta"],
    baslik: "E-postan başka sızıntılarda da geçiyor mu, bak",
    aciklama:
      "Have I Been Pwned, bilinen sızıntıları tarayan ücretsiz bir servistir. Yurt dışındadır ve e-posta adresini orada sen girersin; istemezsen bu adımı atla.",
    baglanti: { ad: "Have I Been Pwned", url: "https://haveibeenpwned.com/" },
  },
  {
    id: "kvkk-basvuru",
    oncelik: "bu-hafta",
    icin: [],
    baslik: "Kuruma sor: benim hangi verim sızdı?",
    aciklama:
      "KVKK'nın 11. maddesi sana bu soruyu sorma hakkı veriyor. Aşağıdaki hazır dilekçeyi kullanabilirsin. Kurum en geç 30 gün içinde, kural olarak ücretsiz cevap vermek zorunda.",
  },
  {
    id: "aile-uyar",
    oncelik: "bu-hafta",
    icin: ["cocuk", "adres", "telefon"],
    baslik: "Evdekileri uyar",
    aciklama:
      "Arayan kişi adını, adresini, hatta çocuğunun okulunu bilebilir. Ailece bir parola sözcüğü belirleyin: para isteyen \"yakınınız\" bunu bilmiyorsa telefonu kapatın.",
  },
  {
    id: "siparis-mesaji",
    oncelik: "surekli",
    icin: ["siparis"],
    baslik: "Gerçek sipariş numarası, mesajın gerçek olduğunu kanıtlamaz",
    aciklama:
      "\"Siparişiniz için ek ödeme\", \"rezervasyonunuzu doğrulayın\" gibi mesajlardaki bağlantıya tıklama. Uygulamayı ya da siteyi kendin açıp oradan kontrol et.",
  },
  {
    id: "kargo-mesaji",
    oncelik: "surekli",
    icin: ["adres", "telefon"],
    baslik: "Kargo, HGS ve icra mesajlarına şüpheyle bak",
    aciklama:
      "Adın ve adresin doğru yazılmış olabilir. Borcu ya da kargoyu mesajdaki bağlantıdan değil, kurumun kendi sitesinden veya e-Devlet'ten sorgula.",
  },
  {
    id: "telefon-aramasi",
    oncelik: "surekli",
    icin: ["telefon", "tckn", "kart"],
    baslik: "Arayan kimlik numaranı bilse de kod verme",
    aciklama:
      "Polis, savcı ya da banka görevlisi telefonda para, parola veya SMS kodu istemez. Kapat, kurumu resmî numarasından kendin ara.",
  },
  {
    id: "saglik-gizlilik",
    oncelik: "surekli",
    icin: ["saglik"],
    baslik: "Sağlık bilginle tehdit edilirsen ödeme yapma",
    aciklama:
      "Mesajları silmeden ekran görüntüsünü al ve savcılığa başvur. Sağlık verisi kanunda özel nitelikli veri sayılır.",
  },
];

const SIRA: Oncelik[] = ["hemen", "bu-hafta", "surekli"];

export function planUret(secili: readonly VeriTuru[]) {
  if (secili.length === 0) return [];
  const uygun = ADIMLAR.filter(
    (a) => a.icin.length === 0 || a.icin.some((t) => secili.includes(t))
  );
  return SIRA.map((oncelik) => ({
    oncelik,
    adimlar: uygun.filter((a) => a.oncelik === oncelik),
  })).filter((g) => g.adimlar.length > 0);
}

function gunEkle(iso: string, gun: number): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return null;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  if (d.getUTCMonth() !== +m[2] - 1 || d.getUTCDate() !== +m[3]) return null;
  d.setUTCDate(d.getUTCDate() + gun);
  return d;
}

const bicim = (d: Date) =>
  d.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/**
 * KVKK m.13: kurum en geç 30 günde cevaplar. m.14: Kurula şikâyet, cevabın
 * öğrenilmesinden itibaren 30 ve her hâlde başvurudan itibaren 60 gün içinde.
 */
export function sureler(basvuruIso: string) {
  const cevap = gunEkle(basvuruIso, 30);
  const sikayet = gunEkle(basvuruIso, 60);
  if (!cevap || !sikayet) return null;
  return { cevapSonGun: bicim(cevap), sikayetSonGun: bicim(sikayet) };
}

export function dilekce({ kurum, adSoyad }: { kurum: string; adSoyad: string }) {
  return `${kurum.trim() || "[KURUM ADI]"} (Veri Sorumlusu) Dikkatine

Konu: 6698 sayılı Kanun'un 11. maddesi kapsamında bilgi talebi

Kurumunuzda yaşanan veri ihlaline ilişkin olarak, 6698 sayılı Kişisel Verilerin Korunması Kanunu'nun 11. ve 13. maddeleri uyarınca aşağıdaki hususlarda tarafıma bilgi verilmesini talep ederim:

1. Kişisel verilerimin işlenip işlenmediği ve hangi verilerimin işlendiği,
2. Verilerimin söz konusu ihlalden etkilenip etkilenmediği; etkilendiyse hangi verilerimin etkilendiği,
3. Kişisel verilerimin yurt içinde veya yurt dışında aktarıldığı üçüncü kişiler,
4. İhlalin olası sonuçları ile alınan ve almam önerilen önlemler,
5. İşlenmesini gerektiren sebepler ortadan kalkmış olan verilerimin silinmesi veya yok edilmesi ve bu işlemin verilerin aktarıldığı üçüncü kişilere bildirilmesi.

Talebimin Kanun'un 13. maddesi uyarınca en geç otuz gün içinde sonuçlandırılmasını, cevabın aşağıdaki iletişim adresime iletilmesini rica ederim. Kanun'dan doğan şikâyet ve tazminat haklarım saklıdır.

Ad Soyad: ${adSoyad.trim() || "[AD SOYAD]"}
T.C. Kimlik No: [KURUM İSTİYORSA ELLE YAZIN]
İletişim adresi: [E-POSTA VEYA ADRES]
Tarih: [TARİH]
İmza:`;
}
