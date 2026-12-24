/**
 * KVKK'nın Aralık 2026'da ilan ettiği veri ihlali bildirimlerinden, geniş
 * kitleyi ilgilendirenler. Her kayıt kurumun duyuru metninden elle çıkarıldı.
 *
 * Yeni kayıt eklerken: duyuruda yazmayan veri türünü işaretleme. Duyuru tek
 * tek alan yerine yalnızca "iletişim", "kimlik" gibi kategori veriyorsa
 * `kategoriDuzeyi: true` yaz; arayüz bunu kullanıcıya söylüyor.
 */

export const VERI_TURLERI = [
  { id: "eposta", ad: "E-posta adresi" },
  { id: "parola", ad: "Parola (şifreli/hash'li olsa da)" },
  { id: "telefon", ad: "Telefon numarası" },
  { id: "adres", ad: "Ev / teslimat adresi" },
  { id: "siparis", ad: "Sipariş veya rezervasyon bilgisi" },
  { id: "tckn", ad: "T.C. kimlik numarası" },
  { id: "kimlik-belgesi", ad: "Kimlik kartı fotoğrafı / fotokopisi" },
  { id: "kart", ad: "Banka / kredi kartı bilgisi" },
  { id: "saglik", ad: "Sağlık bilgisi" },
  { id: "cocuk", ad: "Çocuğuma ait bilgi" },
] as const;

export type VeriTuru = (typeof VERI_TURLERI)[number]["id"];

export type Ihlal = {
  id: string;
  ad: string;
  /** Kimler etkilendi — duyurudaki ilgili kişi grubu. */
  kim: string;
  /** Duyurudaki sayı; belirlenmediyse öyle yazılır. */
  sayi: string;
  veriler: VeriTuru[];
  kategoriDuzeyi?: boolean;
  not?: string;
  kaynak: string;
};

export const IHLAL_GUNCELLEME = "24 Aralık 2026";

const kvkk = (yol: string) =>
  `https://www.kvkk.gov.tr/Icerik/${yol.replace("/", "/kamuoyu-duyurusu-veri-ihlali-bildirimi-")}`;

export const ihlaller: Ihlal[] = [
  { id: "adu", ad: "Aydın Adnan Menderes Üniversitesi", kim: "Öğrenciler, mezunlar, öğrenci adayları", sayi: "Belirlenmedi", veriler: ["tckn", "eposta", "telefon"], kaynak: kvkk("9254/aydin-adnan-menderes-universitesi-rektorlugu") },
  { id: "adiyorem", ad: "Adıyörem Grup (bayi sipariş sistemi)", kim: "Bayi sistemi kullanıcıları", sayi: "1.858", veriler: ["kart", "parola", "eposta"], not: "Kart numarası, son kullanma tarihi ve CVV2 açık metin olarak ele geçirildi.", kaynak: kvkk("9253/adiyorem-grup-gida-insaat-lojistik-turizm-sanayi-ve-ticaret-limited-sirketi") },
  { id: "arzum", ad: "Arzum", kim: "Sanal mağaza müşterileri", sayi: "Belirlenmedi", veriler: ["eposta", "adres", "siparis"], kaynak: kvkk("9304/arzum-elektrikli-ev-aletleri-san-ve-tic-a-s") },
  { id: "az-otel", ad: "AZ Otel İşletmeleri (Corendon Hotels)", kim: "Müşteriler", sayi: "70.000", veriler: ["eposta", "telefon", "adres", "siparis"], kategoriDuzeyi: true, not: "Duyuruda finans verileri ile görsel ve işitsel kayıtlar da sayılıyor.", kaynak: kvkk("9275/az-otel-isletmeleri-a-s") },
  { id: "backloggd", ad: "Backloggd", kim: "Kullanıcılar, çocuklar", sayi: "Türkiye'den yaklaşık 22.010", veriler: ["eposta", "parola"], kaynak: kvkk("9252/backloggd-llc") },
  { id: "beykent", ad: "İstanbul Beykent Üniversitesi", kim: "Hastalar ve öğrenciler", sayi: "2.500'e yakın", veriler: ["tckn", "eposta", "telefon", "saglik"], kategoriDuzeyi: true, kaynak: kvkk("9315/istanbul-beykent-universitesi") },
  { id: "caykur", ad: "ÇAYKUR (sanal mağaza)", kim: "Sanal mağaza müşterileri", sayi: "Belirlenmedi", veriler: ["eposta", "adres"], kaynak: kvkk("9305/cay-isletmeleri-genel-mudurlugu") },
  { id: "diyanet-vakfi", ad: "Türkiye Diyanet Vakfı (arşiv sistemi)", kim: "Çalışanlar, öğrenciler, bağışçılar, vakıfla yazışanlar", sayi: "Belirlenmedi", veriler: ["tckn", "kimlik-belgesi", "eposta", "telefon", "adres"], not: "Arşivde tapu taramaları ve dilekçeler de var.", kaynak: kvkk("9255/turkiye-diyanet-vakfi") },
  { id: "eve-online", ad: "Fenris Creations (EVE Online)", kim: "Müşteriler, çalışanlar", sayi: "Türkiye'den tahminen 100.000 ve üzeri", veriler: ["eposta", "parola"], kaynak: kvkk("9318/fenris-creations-hf") },
  { id: "hotels-com", ad: "Hotels.com", kim: "Müşteriler", sayi: "Türkiye'den 1.058", veriler: ["eposta", "siparis"], kaynak: kvkk("9256/hotels-com-l-p") },
  { id: "isbir", ad: "İşbir Sünger", kim: "Sanal mağaza müşterileri", sayi: "Belirlenmedi", veriler: ["eposta", "adres"], kaynak: kvkk("9307/isbir-sunger-sanayi-a-s") },
  { id: "kutahya-porselen", ad: "Kütahya Porselen", kim: "Üyeliksiz ve pazaryeri siparişleri", sayi: "7 kişi doğrulandı, inceleme sürüyor", veriler: ["eposta", "telefon", "adres", "siparis"], kaynak: kvkk("9308/kutahya-porselen-sanayi-a-s") },
  { id: "lg", ad: "LG Electronics", kim: "Kullanıcılar ve müşteriler", sayi: "Kesinleşmedi", veriler: ["eposta", "siparis"], kaynak: kvkk("9258/lg-electronics-incorporation") },
  { id: "loop", ad: "Loop Ödeme (Starpay)", kim: "Veliler, çocuklar, müşteriler", sayi: "1.057", veriler: ["tckn", "telefon", "cocuk"], not: "Kimlik ve telefon bilgisi 164 kişi için geçerli; 893 kişide ad, soyad ve doğum yılı.", kaynak: kvkk("9291/loop-odeme-hizmetleri-ve-elektronik-para-a-s") },
  { id: "lr", ad: "LR Health & Beauty", kim: "Müşteriler", sayi: "Türkiye'den 18.491", veriler: ["eposta", "telefon", "adres", "siparis"], kaynak: kvkk("9317/lr-health-beauty-systems-pazarlama-ve-tic-ltd-sti") },
  { id: "media-markt", ad: "Media Markt", kim: "10 Eylül – 22 Ekim 2026 arası sipariş verenler", sayi: "86.394", veriler: ["eposta", "siparis"], kaynak: kvkk("9260/media-markt-turkey-ticaret-limited-sirketi") },
  { id: "nestle", ad: "Nestlé Türkiye", kim: "Çalışanlar ve iş başvurusu yapanlar", sayi: "Tahminen 122.540", veriler: ["tckn", "eposta", "telefon", "adres", "saglik"], kategoriDuzeyi: true, not: "Mükerrer kayıt olup olmadığı araştırılıyor.", kaynak: kvkk("9295/nestle-turkiye-gida-sanayi-a-s") },
  { id: "peninsula", ad: "The Peninsula İstanbul", kim: "Otel misafirleri", sayi: "Tahminen 1.367", veriler: ["telefon", "siparis"], not: "Gerçek rezervasyon bilgisi içeren sahte WhatsApp mesajları gönderildi.", kaynak: kvkk("9296/pit-istanbul-otel-isletmeciligi-a-s-the-peninsula-istanbul") },
  { id: "roman", ad: "Roman", kim: "Sanal mağaza müşterileri", sayi: "Belirlenmedi", veriler: ["eposta", "adres"], kaynak: kvkk("9311/roman-hazir-giyim-ve-tekstil-san-tic-a-s") },
  { id: "saracoglu", ad: "Saraçoğlu Naturel", kim: "Sanal mağaza müşterileri", sayi: "Belirlenmedi", veriler: ["eposta", "adres"], kaynak: kvkk("9312/saracoglu-naturel-gida-urunleri-anonim-sirketi") },
  { id: "teknosa", ad: "Teknosa", kim: "Müşteriler", sayi: "28 kişi doğrulandı, 40.000+ kayıt iddiası teyitsiz", veriler: ["telefon", "adres", "siparis"], kaynak: kvkk("9290/teknosa-ic-ve-dis-ticaret-anonim-sirketi") },
  { id: "veriban", ad: "Veriban (e-fatura)", kim: "Portal kullanıcıları, başvuru yapanlar, faturada adı geçenler", sayi: "Belirlenmedi", veriler: ["parola", "eposta", "telefon"], kategoriDuzeyi: true, not: "İki aşamalı doğrulama (OTP) verileri de etkilendi.", kaynak: kvkk("9262/veriban-elektronik-veri-isleme-ve-saklama-hizmetleri-as") },
  { id: "volt-lines", ad: "Volt Lines", kim: "Çalışanlar, kullanıcılar, öğrenciler, çocuklar", sayi: "21.009", veriler: ["eposta", "telefon", "adres"], not: "527 kişinin T.C. kimlik numarası da etkilendi; bildirim aldıysan onu da işaretle.", kaynak: kvkk("9263/volt-lines-akilli-ulasim-teknolojileri-ve-tasimacilik-as") },
];
