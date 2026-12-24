/**
 * Akademisyen araçları.
 *
 * Ortak ilke: işlem tarayıcıda yapılır, dosya sunucuya gitmez. Bu hem
 * gizlilik hem de kurulum kolaylığı sağlıyor — sayfa bir kez açıldıktan
 * sonra internetsiz de çalışıyor ve masaüstüne uygulama olarak kurulabiliyor.
 */

export type Tool = {
  slug: string;
  title: string;
  /** Kartta görünen tek cümlelik özet. */
  summary: string;
  /** Arama motoru açıklaması. */
  description: string;
  icon: string;
  /** Aracın çözdüğü somut sorun — kartta küçük punto. */
  problem: string;
  /** Dış servise istek gidiyor mu? Gizlilik rozeti bunu gösteriyor. */
  offline: boolean;
  /**
   * Çevrimdışı olmayan araçlarda rozet metni. Verilmezse CrossRef varsayılır
   * (ilk araçların hepsi CrossRef kullanıyordu).
   */
  agNotu?: string;
  keywords: string[];
};

export const tools: Tool[] = [
  {
    slug: "verim-sizdi",
    title: "Verim Sızdı, Ne Yapmalıyım?",
    summary:
      "Sızan bilgilerini işaretle; bugün, bu hafta ve sonrasında ne yapacağını sırasıyla gör.",
    description:
      "Bir kurumdan verin mi sızdı? Kurumu ya da sızan bilgileri seç, sana özel yapılacaklar listesini, KVKK başvuru dilekçesini ve son günleri al. Ücretsiz, üyeliksiz; seçimlerin tarayıcından çıkmaz.",
    icon: "ShieldAlert",
    problem: "Herkes için: \"Verileriniz etkilenmiş olabilir\" mesajı geldi, sonra?",
    offline: true,
    keywords: [
      "veri ihlali ne yapmalıyım",
      "verilerim sızdı",
      "kvkk başvuru dilekçesi",
      "kvkk veri ihlali 2026",
      "tc kimlik numaram çalındı",
      "adıma hat açılmış mı",
    ],
  },
  {
    slug: "2209a-on-kontrol",
    title: "2209-A Ön Kontrol",
    summary:
      "TÜBİTAK 2209-A başvuru metnini TYBS'ye girmeden önce bilgi notundaki kurallara göre kontrol eder.",
    description:
      "2209-A başvuru metnini TYBS'ye girmeden önce bilgi notundaki kurallara göre kontrol et: özet ve bölüm sınırları, 12 aylık çalışma takvimi, katkı toplamı, ayrı iş adımı olamayacak işler, atıf–kaynakça eşleşmesi, DOI ve kişisel veri. Ücretsiz, metin tarayıcıdan çıkmaz.",
    icon: "ClipboardCheck",
    problem: "Katkı toplamı 100 değil, literatür taraması iş adımı yapılmış, DOI eksik.",
    offline: true,
    keywords: [
      "2209-A",
      "tübitak 2209-a başvuru",
      "tybs",
      "2209-a çalışma takvimi",
      "başarı ölçütü",
      "2209-a kontrol listesi",
      "kaynakça doi",
    ],
  },
  {
    slug: "atif-denetleyici",
    title: "Atıf Denetleyici",
    summary:
      "Kaynakçanızdaki DOI'leri tek tek sorgulayıp gerçekten var olup olmadığını gösterir.",
    description:
      "Kaynakçanızı yapıştırın; her DOI CrossRef üzerinden sorgulanır, var olmayan ya da künyesi tutmayan kaynaklar işaretlenir. Yapay zekânın ürettiği uydurma atıfları yayına gitmeden yakalamak için.",
    icon: "FileSearch",
    problem: "Yapay zekâ var olmayan kaynak üretebiliyor.",
    offline: false,
    keywords: [
      "doi kontrol",
      "atıf doğrulama",
      "kaynakça denetimi",
      "sahte atıf",
      "crossref sorgulama",
    ],
  },
  {
    slug: "pdf-bolucu",
    title: "PDF Bölücü",
    summary:
      "Büyük PDF'i sayfa aralıklarına ya da eşit parçalara böler. Dosya bilgisayarınızdan çıkmaz.",
    description:
      "Büyük bir PDF'i sayfa aralığına göre ya da eşit parçalara bölün. Tüm işlem tarayıcıda yapılır, dosya hiçbir sunucuya yüklenmez.",
    icon: "Scissors",
    problem: "Yapay zekâ araçları 100 sayfadan büyük PDF'lerde görselleri okumuyor.",
    offline: true,
    keywords: [
      "pdf böl",
      "pdf ayır",
      "pdf sayfa çıkar",
      "büyük pdf küçültme",
      "pdf parçalama",
    ],
  },
  {
    slug: "anonimlestirici",
    title: "Anonimleştirici",
    summary:
      "Metindeki ad, e-posta, telefon, TC ve öğrenci numaralarını temizler.",
    description:
      "Bir belgeyi yapay zekâya ya da üçüncü tarafa vermeden önce kişisel verileri temizleyin: e-posta, telefon, TC kimlik, öğrenci numarası ve isimler. İşlem tarayıcıda yapılır.",
    icon: "EyeOff",
    problem: "Katılımcı ve öğrenci verisi araca girmeden temizlenmeli.",
    offline: true,
    keywords: [
      "kişisel veri temizleme",
      "anonimleştirme",
      "kvkk metin",
      "veri maskeleme",
      "tc kimlik gizleme",
    ],
  },
  {
    slug: "kaynakca-bicimlendirici",
    title: "Kaynakça Biçimlendirici",
    summary:
      "DOI listesinden APA, IEEE ve Vancouver biçiminde kaynakça üretir.",
    description:
      "DOI numaralarını yapıştırın; APA 7, IEEE ve Vancouver biçiminde hazır kaynakça alın. Künye bilgileri CrossRef'ten çekilir.",
    icon: "Quote",
    problem: "Her derginin kaynakça biçimi farklı ve elle çevirmek yorucu.",
    offline: false,
    keywords: [
      "apa kaynakça oluşturma",
      "ieee kaynakça",
      "vancouver kaynakça",
      "doi kaynakça çevirici",
      "kaynakça formatı",
    ],
  },
  {
    slug: "turkce-duzeltici",
    title: "Türkçe Karakter Düzeltici",
    summary:
      "Bozulmuş Türkçe metni onarır: “GÃ¶sterimler” gibi çıktıları düzeltir.",
    description:
      "Yanlış kodlama yüzünden bozulmuş Türkçe metni onarın. CSV, dışa aktarılan rapor ve eski veri dosyalarında sık görülen karakter bozulmalarını tek tıkla düzeltir.",
    icon: "Languages",
    problem: "Dışa aktarılan dosyalarda Türkçe harfler bozuk çıkıyor.",
    offline: true,
    keywords: [
      "türkçe karakter bozukluğu",
      "encoding düzeltme",
      "utf-8 bozuk metin",
      "csv türkçe karakter",
      "mojibake düzeltme",
    ],
  },
  {
    slug: "not-hesaplayici",
    title: "Not Hesaplayıcı",
    summary:
      "Ağırlıklı ortalama, harf notu dağılımı ve çan eğrisi hesaplar.",
    description:
      "Vize, final ve ödev ağırlıklarını girin; ağırlıklı ortalama, harf notu dağılımı ve isterseniz çan eğrisi uygulanmış sonuçları alın.",
    icon: "Calculator",
    problem: "Her dönem aynı hesabı elle kurmak zaman alıyor.",
    offline: true,
    keywords: [
      "ağırlıklı not hesaplama",
      "harf notu hesaplama",
      "çan eğrisi",
      "vize final ortalama",
      "not dağılımı",
    ],
  },
  {
    slug: "sinav-karistirici",
    title: "Sınav Karıştırıcı",
    summary:
      "Soru listesinden A/B/C formları üretir; soru ve şık sırasını karıştırır.",
    description:
      "Soruları yapıştırın; sıraları ve şıkları karıştırılmış birden çok sınav formu ile her formun cevap anahtarını alın.",
    icon: "Shuffle",
    problem: "Aynı sınavın farklı formlarını hazırlamak elle çok uzun sürüyor.",
    offline: true,
    keywords: [
      "sınav formu oluşturma",
      "soru karıştırma",
      "a b kitapçık",
      "cevap anahtarı",
      "şık karıştırma",
    ],
  },
  {
    slug: "metin-istatistikleri",
    title: "Metin İstatistikleri",
    summary:
      "Kelime, karakter ve okuma süresi sayar; dergi kelime sınırına uyup uymadığınızı gösterir.",
    description:
      "Metninizin kelime, karakter, cümle ve paragraf sayısını, okuma süresini ve en sık geçen kelimeleri gösterir. Dergi kelime sınırı girip kalan hakkınızı takip edebilirsiniz.",
    icon: "Type",
    problem: "Dergiler kelime sınırı koyuyor, Word'ün sayımı özet ve kaynakçayı da katıyor.",
    offline: true,
    keywords: [
      "kelime sayacı",
      "karakter sayma",
      "okuma süresi hesaplama",
      "kelime limiti",
      "metin istatistikleri",
    ],
  },
  {
    slug: "pdf-birlestirici",
    title: "PDF Birleştirici",
    summary:
      "Birden çok PDF'i tek dosyada birleştirir, sırasını sürükleyerek değiştirirsiniz.",
    description:
      "Birden çok PDF dosyasını tek bir dosyada birleştirin. Sırayı değiştirebilir, tek tek sayfa aralığı seçebilirsiniz. Tüm işlem tarayıcıda yapılır, dosya sunucuya yüklenmez.",
    icon: "Combine",
    problem: "Başvuru dosyaları tek PDF isteniyor, parçalar ayrı ayrı duruyor.",
    offline: true,
    keywords: [
      "pdf birleştir",
      "pdf birleştirme",
      "pdf tek dosya yapma",
      "birden fazla pdf",
      "pdf ekleme",
    ],
  },
  {
    slug: "bibtex-uretici",
    title: "BibTeX Üretici",
    summary:
      "DOI listesinden LaTeX için hazır .bib dosyası üretir.",
    description:
      "DOI numaralarını yapıştırın, LaTeX'te doğrudan kullanabileceğiniz BibTeX kayıtlarını alın. Anahtar adları düzenlenebilir, dosya olarak indirilebilir.",
    icon: "Braces",
    problem: "Her kaynağı elle BibTeX'e çevirmek uzun sürüyor.",
    offline: false,
    keywords: [
      "doi bibtex",
      "bibtex oluşturma",
      "latex kaynakça",
      "bib dosyası",
      "bibtex çevirici",
    ],
  },
  {
    slug: "yayin-listesi",
    title: "Yayın Listesi Düzenleyici",
    summary:
      "Yayınlarınızı türe ve yıla göre gruplayıp akademik başvuru biçiminde numaralandırır.",
    description:
      "Yayınlarınızı yapıştırın; makale, bildiri, kitap bölümü gibi türlere ayrılıp yıla göre sıralanır ve akademik başvuru dosyaları için numaralı liste hâlinde biçimlendirilir.",
    icon: "ListOrdered",
    problem: "Akademik başvurularda yayın listesini her seferinde elle düzenlemek gerekiyor.",
    offline: true,
    keywords: [
      "yayın listesi",
      "akademik özgeçmiş",
      "doçentlik başvuru dosyası",
      "yayın numaralandırma",
      "yayın listesi biçimlendirme",
    ],
  },
  {
    slug: "likert-ozetleyici",
    title: "Likert Anket Özetleyici",
    summary:
      "Anket verinizden madde bazında ortalama, standart sapma ve dağılım çıkarır.",
    description:
      "Likert tipi anket verinizi yapıştırın; her madde için ortalama, standart sapma, medyan ve yanıt dağılımını görün. Ters kodlanacak maddeleri işaretleyebilirsiniz.",
    icon: "BarChart3",
    problem: "Anket verisini betimlemek için her seferinde tablo kurmak gerekiyor.",
    offline: true,
    keywords: [
      "likert analizi",
      "anket ortalama hesaplama",
      "standart sapma hesaplama",
      "likert ölçek",
      "anket dağılımı",
    ],
  },
  {
    slug: "akademisyen-karti",
    title: "Akademisyen Kartı",
    summary:
      "Adınızı yazın; yayın, atıf ve h-indeks özetinizi LinkedIn'de paylaşılacak tek bir kart olarak alın.",
    description:
      "Adınızı ya da ORCID numaranızı girin; OpenAlex verisinden yayın sayısı, atıf, h-indeks, en çok atıf alan çalışma, en sık birlikte çalıştığınız yazarlar ve konularınız tek bir görsel kartta toplanır. PNG olarak indirin ya da tek tıkla LinkedIn'de paylaşın.",
    icon: "IdCard",
    problem:
      "Akademik profilinizi tek görselde anlatmak için her seferinde elle tasarım yapmak gerekiyor.",
    offline: false,
    agNotu:
      "Yayın verisi OpenAlex'ten çekilir — ad ya da ORCID dışında bilgi istenmez",
    keywords: [
      "akademisyen kartı",
      "h-indeks hesaplama",
      "atıf sayısı öğrenme",
      "openalex profil",
      "linkedin akademik paylaşım",
      "akademik özet kartı",
    ],
  },
  {
    slug: "ortak-yazar-agi",
    title: "Ortak Yazar Ağı",
    summary:
      "Kimlerle yazdığınızı tek görselde çıkarın; ortak yazarlarınızı etiketleyip LinkedIn'de paylaşın.",
    description:
      "Adınızı ya da ORCID numaranızı girin; OpenAlex verisinden ortak yazarlarınız, birlikte yazdığınız yayın sayısı, kurum ve ülke çeşitliliği bir ağ görseline dönüşür. PNG olarak indirin, hazır gönderi metniyle ortak yazarlarınızı etiketleyerek paylaşın.",
    icon: "Network",
    problem:
      "Akademik iş birliklerinizi ve araştırma grubunuzu anlatan bir görsel yok.",
    offline: false,
    agNotu:
      "Yayın verisi OpenAlex'ten çekilir — ad ya da ORCID dışında bilgi istenmez",
    keywords: [
      "ortak yazar ağı",
      "akademik iş birliği ağı",
      "co-author network",
      "openalex ortak yazar",
      "araştırma iş birliği haritası",
      "linkedin akademik paylaşım",
    ],
  },
  {
    slug: "docentlik-puan-hesaplayici",
    title: "Doçentlik Puan Hesaplayıcı",
    summary:
      "ÜAK 2026 Mart tablolarına göre yayınlarınızı girin; puanınızı, tavanları ve eksik kalan asgari koşulları görün.",
    description:
      "Temel alanınızı seçin, yayın ve faaliyetlerinizi girin; ÜAK doçentlik başvuru şartlarına göre puanınız yazar payı, madde tavanları ve doktora sonrası koşulu dikkate alınarak hesaplanır. Hangi asgari koşulun eksik kaldığını madde madde gösterir.",
    icon: "Gauge",
    problem:
      "ÜAK tablosundaki tavan ve yazar payı kurallarını elle uygulamak hataya çok açık.",
    offline: true,
    keywords: [
      "doçentlik puan hesaplama",
      "doçentlik başvuru şartları 2026",
      "üak doçentlik kriterleri",
      "doçentlik asgari koşullar",
      "doçentlik yazar payı",
      "doçentlik puan tablosu",
    ],
  },
];

export function getTool(slug: string) {
  return tools.find((t) => t.slug === slug);
}
