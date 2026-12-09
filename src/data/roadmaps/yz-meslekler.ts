import type { Resource, Roadmap, Stage } from "./types";
import { R } from "./resources";

/**
 * Mesleğe göre yapay zekâ — ikinci grup.
 *
 * Programcı olmayan meslek sahipleri için. Her harita aynı iskeleti izler:
 * okuryazarlık → güvenli kullanım → mesleğe özgü işler → kurumda yaygınlaştırma.
 * İlk iki aşama ortak; meslek, kendi örneği ve kendi sınırlarıyla özelleştirir.
 */

const r = (
  title: string,
  provider: string,
  url: string,
  kind: Resource["kind"],
  free = true,
  lang: Resource["lang"] = "en"
): Resource => ({ title, provider, url, kind, free, lang });

const M = {
  // ── Ortak ───────────────────────────────────────────────────────
  elements: r("Elements of AI", "Helsinki Üniversitesi & MinnaLearn", "https://www.elementsofai.com", "kurs"),
  aiEssentials: r("Google AI Essentials", "Google", "https://grow.google/ai-essentials/", "kurs", false),
  promptGuideTr: r("Prompt Engineering Guide (Türkçe)", "DAIR.AI", "https://www.promptingguide.ai/tr", "dokuman", true, "tr"),
  learnPrompting: r("Learn Prompting", "learnprompting.org", "https://learnprompting.org", "kurs"),
  genAiBeginners: r("Generative AI for Beginners", "Microsoft", "https://github.com/microsoft/generative-ai-for-beginners", "kurs"),
  notebookLm: r("NotebookLM", "Google", "https://notebooklm.google.com", "pratik"),
  kvkk: r("KVKK rehber ve yayınları", "Kişisel Verileri Koruma Kurumu", "https://www.kvkk.gov.tr", "dokuman", true, "tr"),
  mevzuat: r("Mevzuat Bilgi Sistemi", "T.C. Cumhurbaşkanlığı", "https://www.mevzuat.gov.tr", "pratik", true, "tr"),
  nistRmf: r("AI Risk Management Framework", "NIST", "https://www.nist.gov/itl/ai-risk-management-framework", "dokuman"),
  euAi: r("AB yapay zekâ düzenleme çerçevesi", "Avrupa Komisyonu", "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai", "dokuman"),
  zapier: r("Zapier otomasyon rehberleri", "Zapier", "https://zapier.com/learn", "dokuman"),
  hubspot: r("HubSpot Academy", "HubSpot", "https://academy.hubspot.com", "platform"),
  skillshop: r("Google Skillshop", "Google", "https://skillshop.withgoogle.com", "platform"),

  // ── İnsan kaynakları ────────────────────────────────────────────
  aihr: r("AI in HR rehberi", "AIHR", "https://www.aihr.com/blog/ai-in-hr/", "dokuman"),

  // ── Mühendislik ─────────────────────────────────────────────────
  matlab: r("MATLAB Onramp ve kendi hızında kurslar", "MathWorks", "https://matlabacademy.mathworks.com", "kurs"),
  nvidiaDli: r("NVIDIA eğitim kataloğu", "NVIDIA", "https://www.nvidia.com/en-us/training/", "platform", false),
  mitOcw: r("MIT OpenCourseWare", "MIT", "https://ocw.mit.edu", "platform"),

  // ── Mimarlık ve tasarım ─────────────────────────────────────────
  figma: r("Figma kaynak kütüphanesi", "Figma", "https://www.figma.com/resource-library/", "dokuman"),
  archdaily: r("Mimarlıkta yapay zekâ yazıları", "ArchDaily", "https://www.archdaily.com/tag/artificial-intelligence", "dokuman"),
  ixdf: r("Tasarımda yapay zekâ", "Interaction Design Foundation", "https://www.interaction-design.org/literature/topics/ai", "dokuman"),

  // ── Gazetecilik ─────────────────────────────────────────────────
  journalismAi: r("JournalismAI", "LSE Polis", "https://www.journalismai.info", "platform"),
  gni: r("Google News Initiative eğitimleri", "Google", "https://newsinitiative.withgoogle.com/resources/trainings/", "kurs"),
  reuters: r("Reuters Institute araştırmaları", "Oxford Üniversitesi", "https://reutersinstitute.politics.ox.ac.uk", "dokuman"),
  knight: r("Gazeteciler için çevrimiçi kurslar", "Knight Center", "https://journalismcourses.org", "kurs"),
  teyit: r("Teyit doğrulama yöntemleri", "Teyit", "https://teyit.org", "dokuman", true, "tr"),

  // ── Kamu ────────────────────────────────────────────────────────
  oecdAi: r("OECD.AI politika gözlemevi", "OECD", "https://oecd.ai", "dokuman"),
  ukPlaybook: r("AI Playbook for the UK Government", "GOV.UK", "https://www.gov.uk/government/publications/ai-playbook-for-the-uk-government", "dokuman"),

  // ── Satış ve müşteri ────────────────────────────────────────────
  trailhead: r("Trailhead", "Salesforce", "https://trailhead.salesforce.com", "platform"),

  // ── Öğrenciler ──────────────────────────────────────────────────
  cs50ai: r("CS50's Introduction to AI with Python", "Harvard", "https://cs50.harvard.edu/ai/", "kurs"),
  learningHow: r("Learning How to Learn", "Coursera", "https://www.coursera.org/learn/learning-how-to-learn", "kurs"),
  khanAi: r("AI for education", "Khan Academy", "https://www.khanacademy.org/college-careers-more/ai-for-education", "kurs"),
  zotero: r("Zotero", "Corporation for Digital Scholarship", "https://www.zotero.org", "pratik"),

  // ── Çeviri ──────────────────────────────────────────────────────
  deepl: r("DeepL", "DeepL", "https://www.deepl.com", "pratik"),
  omegat: r("OmegaT (açık kaynak çeviri belleği aracı)", "OmegaT", "https://omegat.org", "pratik"),
  taus: r("TAUS yayınları", "TAUS", "https://www.taus.net", "dokuman"),
  mtLiteracy: r("Machine Translation Literacy", "Lynne Bowker", "https://sites.google.com/view/machinetranslationliteracy/", "dokuman"),

  // ── Turizm ──────────────────────────────────────────────────────
  unTourism: r("UN Tourism yayınları", "BM Turizm Örgütü", "https://www.unwto.org", "dokuman"),
  tursab: r("TÜRSAB", "Türkiye Seyahat Acentaları Birliği", "https://www.tursab.org.tr", "dokuman", true, "tr"),
  gbp: r("Google İşletme Profili yardım merkezi", "Google", "https://support.google.com/business", "dokuman", true, "tr"),

  // ── Tarım ───────────────────────────────────────────────────────
  fao: r("FAO elearning Academy", "FAO", "https://elearning.fao.org", "kurs"),
  tarimOrman: r("Tarım ve Orman Bakanlığı", "T.C. Tarım ve Orman Bakanlığı", "https://www.tarimorman.gov.tr", "dokuman", true, "tr"),
  plantix: r("Plantix", "Plantix", "https://plantix.net", "pratik"),
  copernicus: r("Copernicus Browser (uydu görüntüleri)", "Avrupa Uzay Ajansı", "https://browser.dataspace.copernicus.eu", "pratik"),
  nasaPower: r("NASA POWER iklim verisi", "NASA", "https://power.larc.nasa.gov", "pratik"),
} satisfies Record<string, Resource>;

const temel = (ornek: string): Stage => ({
  title: "Yapay zekâ okuryazarlığı",
  summary: "Aracın ne olduğunu ve ne olmadığını bilmek.",
  topics: [
    "Üretken yapay zekâ ve büyük dil modeli nedir, nasıl çalışır",
    "Neyi iyi, neyi kötü yapar; uydurma (halüsinasyon)",
    "Sohbet asistanları ve aralarındaki farklar",
    "İyi istem (prompt) yazmanın temelleri: rol, bağlam, örnek, çıktı biçimi",
    `İlk deneme: ${ornek}`,
  ],
  resources: [M.elements, M.aiEssentials, M.promptGuideTr],
});

const guvenlik = (ozel: string[], kaynak: Resource[] = []): Stage => ({
  title: "Güvenli ve sorumlu kullanım",
  summary: "Araçtan önce sınırlar: gizlilik, doğrulama, sorumluluk.",
  topics: [
    "Kişisel ve gizli veriyi araca vermemek (KVKK)",
    "Her çıktıyı doğrulamak: kaynak, sayı, atıf",
    "Kullanımı beyan etmek ve şeffaflık",
    "Kurumsal hesap ile kişisel hesap farkı, veri saklama ayarları",
    ...ozel,
  ],
  resources: [M.kvkk, ...kaynak],
});

type Meslek = Omit<Roadmap, "category" | "level" | "certifications" | "resources"> & {
  resources: Resource[];
};

const meslek = (m: Meslek): Roadmap => ({
  ...m,
  category: "sektorel",
  level: "Başlangıç",
  certifications: [],
});

export const yzMeslekRoadmaps: Roadmap[] = [
  // ───────────────────────── İnsan kaynakları ───────────────────────
  meslek({
    slug: "insan-kaynaklari-icin-yapay-zeka",
    title: "İnsan Kaynakları için Yapay Zekâ",
    summary: "İlandan işe alıştırmaya: hız kazanırken ayrımcılık ve gizlilik riskini yönetmek.",
    description:
      "İK uzmanları, işe alımcılar ve eğitim-gelişim ekipleri için: iş ilanı ve yetkinlik tanımı, mülakat hazırlığı, işe alıştırma ve eğitim içeriği, çalışan anketlerinin analizi. Aday verisi gizliliği ve önyargı denetimi her aşamada.",
    icon: "Users",
    duration: "3-6 hafta",
    roles: ["İK uzmanı", "İşe alım uzmanı", "Eğitim ve gelişim uzmanı", "İK iş ortağı"],
    related: ["satis-musteri-hizmetleri-icin-yapay-zeka", "kamu-calisanlari-icin-yapay-zeka"],
    tools: ["Sohbet asistanı (kurumsal hesap)", "E-tablo", "Anket araçları", "Aday takip sistemi"],
    stages: [
      temel("bir pozisyon için görev tanımını üç farklı kıdem düzeyine göre yazdırmak"),
      guvenlik(
        [
          "Özgeçmiş ve aday verisini kimliksizleştirmeden araca yüklememek",
          "İşe alım kararını araca bırakmamak: son karar insanda",
          "Önyargı: geçmiş veriyle eğitilen sistem geçmişteki ayrımcılığı tekrarlar",
          "Adaya otomatik değerlendirme yapıldığını bildirmek",
        ],
        [M.nistRmf]
      ),
      {
        title: "İşe alım",
        summary: "Hazırlık işini hızlandırmak, kararı insanda tutmak.",
        topics: ["İş ilanı ve yetkinlik profili taslağı", "İlanı kapsayıcı dil açısından gözden geçirtmek", "Yapılandırılmış mülakat soruları ve puanlama ölçeği", "Aday iletişimi şablonları (davet, ret, teklif)", "Mülakat notlarını özetlemek"],
        project: "Bir pozisyon için ilan, yapılandırılmış mülakat kılavuzu ve değerlendirme formu.",
        resources: [M.aihr],
      },
      {
        title: "Eğitim, gelişim ve çalışan deneyimi",
        summary: "İçerik üretimi ve geri bildirimi anlamlandırmak.",
        topics: ["İşe alıştırma planı ve ilk 90 gün programı", "Eğitim içeriği, sınav ve vaka üretimi", "Açık uçlu anket yanıtlarını temalara ayırmak", "Performans görüşmesine hazırlık notu", "Politika ve yönetmelikleri sade dile çevirmek"],
        project: "Kimliksiz anket yanıtlarından tema raporu ve üç eylem önerisi.",
        resources: [M.notebookLm],
      },
      {
        title: "Kurumda yaygınlaştırma",
        summary: "Bireysel denemeden İK politikasına.",
        topics: ["Çalışanlar için yapay zekâ kullanım yönergesi", "İzinli araç listesi ve veri sınıfları", "İstem ve şablon kütüphanesi", "Önyargı denetimi: sonuçları gruplara göre izlemek", "Çalışanlara yapay zekâ okuryazarlığı eğitimi"],
        resources: [M.euAi, M.kvkk],
      },
    ],
    resources: [M.elements, M.aiEssentials, M.aihr, M.nistRmf, M.euAi, M.kvkk, M.promptGuideTr],
    keywords: ["insan kaynaklarında yapay zeka", "işe alımda yapay zeka", "ik yapay zeka", "mülakat sorusu yapay zeka", "çalışan anketi analizi"],
  }),

  // ─────────────────────────── Mühendisler ──────────────────────────
  meslek({
    slug: "muhendisler-icin-yapay-zeka",
    title: "Mühendisler için Yapay Zekâ",
    summary: "Hesap, rapor ve standart taramasında yardımcı; imza ve sorumluluk mühendiste.",
    description:
      "İnşaat, makine, elektrik-elektronik, endüstri ve diğer mühendislik dallarında çalışanlar için: teknik rapor ve şartname yazımı, standart ve yönetmelik taraması, hesap betikleri, veri analizi ve bakım kayıtlarının yorumlanması.",
    icon: "Cog",
    duration: "1-2 ay",
    roles: ["İnşaat mühendisi", "Makine mühendisi", "Elektrik-elektronik mühendisi", "Endüstri mühendisi", "Proje mühendisi"],
    related: ["python", "veri-analisti", "gomulu-sistemler-iot"],
    tools: ["Sohbet asistanı (kurumsal hesap)", "Excel", "Python / MATLAB", "CAD ve analiz yazılımları", "NotebookLM"],
    stages: [
      temel("bir teknik şartname maddesini saha ekibinin anlayacağı dille yeniden yazdırmak"),
      guvenlik([
        "Hesap sonucunu elle ya da bağımsız yazılımla doğrulamadan kullanmamak",
        "Standart ve yönetmelik maddesini asıl metinden teyit etmek",
        "Proje çizimi ve ticari sırrı araca yüklememek",
        "İmza yetkisi ve mesleki sorumluluk devredilemez",
      ]),
      {
        title: "Dokümantasyon ve araştırma",
        summary: "Yazı işini kısaltmak.",
        topics: ["Teknik rapor, tutanak ve metraj açıklaması taslağı", "Şartname ve teklif dosyası karşılaştırma", "Standart ve yönetmelik metnini yükleyip madde göstererek sormak", "Tedarikçi dokümanlarını özetlemek", "Türkçe-İngilizce teknik çeviri ve terim tutarlılığı"],
        project: "İki tedarikçi teklifini teknik ölçütlere göre karşılaştıran tablo ve gerekçe notu.",
        resources: [M.notebookLm, M.mevzuat],
      },
      {
        title: "Hesap ve veri",
        summary: "Tekrarlayan hesabı betiğe dökmek.",
        topics: ["Excel formülü ve makro yazdırmak", "Python / MATLAB ile hesap betiği", "Birim dönüşümü ve boyut analizi denetimi", "Sensör ve test verisini temizleyip grafiğe dökmek", "Betiği bilinen bir örnekle sınamak"],
        project: "Elle yaptığınız bir hesabı betiğe çevirip üç bilinen örnekle doğrulamak.",
        resources: [M.matlab, R.kaggleLearn, M.mitOcw],
      },
      {
        title: "Tasarım, üretim ve bakım",
        summary: "Yapay zekânın sahaya değdiği yerler.",
        topics: ["Üretken tasarım ve topoloji optimizasyonu kavramı", "Kestirimci bakım: arıza verisinden örüntü", "Görüntü ile kalite kontrol", "Simülasyon sonuçlarını yorumlatmak", "Ne zaman uzman makine öğrenmesi ekibi gerekir"],
        resources: [M.nvidiaDli],
      },
      {
        title: "Ekip ve kurum düzeyi",
        summary: "Güvenilir bir düzen kurmak.",
        topics: ["Kontrol listesi: hangi çıktı kim tarafından doğrulanır", "Hesap ve rapor şablonları kütüphanesi", "Risk yönetimi çerçevesi", "Müşteri ve işverene yapay zekâ kullanımını bildirmek"],
        resources: [M.nistRmf],
      },
    ],
    resources: [M.elements, M.aiEssentials, M.matlab, M.mitOcw, M.nvidiaDli, R.kaggleLearn, M.nistRmf, M.promptGuideTr],
    keywords: ["mühendisler için yapay zeka", "mühendislikte yapay zeka", "inşaat mühendisliği yapay zeka", "makine mühendisliği yapay zeka", "teknik rapor yapay zeka"],
  }),

  // ───────────────────── Mimarlar ve tasarımcılar ───────────────────
  meslek({
    slug: "mimar-tasarimcilar-icin-yapay-zeka",
    title: "Mimarlar ve Tasarımcılar için Yapay Zekâ",
    summary: "Fikir ve görselleştirmede hız; özgünlük ve telif sizin sorumluluğunuzda.",
    description:
      "Mimarlar, iç mimarlar, grafik ve ürün tasarımcıları için: konsept araştırması, eskizden görsele geçiş, sunum ve müşteri iletişimi, tekrarlayan çizim ve dokümantasyon işleri.",
    icon: "Palette",
    duration: "3-6 hafta",
    roles: ["Mimar", "İç mimar", "Grafik tasarımcı", "Ürün tasarımcısı", "Görselleştirme uzmanı"],
    related: ["ui-ux-tasarim", "muhendisler-icin-yapay-zeka"],
    tools: ["Sohbet asistanı", "Görsel üretim araçları", "Figma", "CAD / BIM yazılımı", "Sunum araçları"],
    stages: [
      temel("bir tasarım brifini beş soruyla netleştirtmek"),
      guvenlik([
        "Telif: üretilen görselin başka bir esere benzerliği",
        "Müşteri projesini ve çizimini açık araçlara yüklememek",
        "Üretilmiş görseli gerçek fotoğraf gibi sunmamak",
        "Yönetmelik ve ölçü denetimi araca bırakılmaz",
      ]),
      {
        title: "Araştırma ve konsept",
        summary: "Boş sayfayla başlamamak.",
        topics: ["Brif analizi ve soru listesi", "Referans ve emsal araştırması", "Kavram ve anlatı (konsept metni) yazımı", "Renk, malzeme ve atmosfer panosu fikirleri", "Kullanıcı senaryoları"],
        project: "Bir proje için konsept metni, üç yön alternatifi ve atmosfer panosu.",
        resources: [M.archdaily, M.ixdf],
      },
      {
        title: "Görselleştirme",
        summary: "Eskizden ikna edici görsele.",
        topics: ["Metinden görsele: iyi görsel istemi yazmak", "Eskiz ya da kütle modelini görsele dönüştürmek", "Varyasyon üretmek ve seçmek", "Görsel düzenleme: nesne ekleme, çıkarma, genişletme", "Tutarlılık: aynı projeyi farklı açılardan üretmek"],
        project: "Tek bir eskizden üç farklı malzeme ve ışık senaryosu.",
        resources: [M.learnPrompting],
      },
      {
        title: "Sunum ve dokümantasyon",
        summary: "Müşteriye anlatmak ve işi belgelemek.",
        topics: ["Sunum akışı ve konuşma notu", "Proje açıklama raporu ve mahal listesi taslağı", "Müşteri e-postaları ve revizyon özeti", "Teklif ve iş programı", "Arayüz ve bileşen kütüphanesi düzeni"],
        resources: [M.figma],
      },
      {
        title: "Ofis düzeyinde kullanım",
        summary: "Kişisel denemeden ofis standardına.",
        topics: ["Ofisin görsel dili için istem kütüphanesi", "Müşteriyle yapay zekâ kullanımını sözleşmede açıklamak", "Arşiv ve dosya adlandırma düzeni", "Hangi aşamada üretilmiş görsel kullanılır, hangisinde kullanılmaz"],
        resources: [M.euAi],
      },
    ],
    resources: [M.elements, M.aiEssentials, M.archdaily, M.ixdf, M.figma, M.learnPrompting, M.promptGuideTr],
    keywords: ["mimarlıkta yapay zeka", "tasarımcılar için yapay zeka", "iç mimar yapay zeka", "yapay zeka ile görselleştirme", "grafik tasarım yapay zeka"],
  }),

  // ───────────────────────── Gazeteciler ────────────────────────────
  meslek({
    slug: "gazeteciler-icin-yapay-zeka",
    title: "Gazeteciler ve Medya için Yapay Zekâ",
    summary: "Araştırma ve yazı işinde destek; doğrulama ve editoryal karar insanda.",
    description:
      "Muhabirler, editörler ve içerik ekipleri için: belge ve veri taraması, röportaj dökümü, başlık ve özet, doğrulama ve üretilmiş içeriği tanıma. Okura karşı şeffaflık ve editoryal sorumluluk merkezde.",
    icon: "Megaphone",
    duration: "3-6 hafta",
    roles: ["Muhabir", "Editör", "Veri gazetecisi", "Sosyal medya editörü", "Doğrulama uzmanı"],
    related: ["veri-analisti", "cevirmenler-icin-yapay-zeka"],
    tools: ["Sohbet asistanı (kurumsal hesap)", "Döküm (transkripsiyon) araçları", "NotebookLM", "E-tablo", "Tersine görsel arama"],
    stages: [
      temel("uzun bir resmî raporu beş maddede özetletip her maddeyi asıl metinden doğrulamak"),
      guvenlik([
        "Kaynağın kimliğini ve yayımlanmamış belgeyi açık araçlara yüklememek",
        "Uydurma alıntı ve kaynak riski: her alıntıyı kayıttan teyit etmek",
        "Üretilmiş metin ve görseli okura açıkça belirtmek",
        "Yayın kararı ve sorumluluğu editördedir",
      ]),
      {
        title: "Araştırma ve haber toplama",
        summary: "Okuma yükünü azaltmak.",
        topics: ["Uzun belge ve rapor taraması, sayfa göstererek soru sormak", "Röportaj dökümü ve özetleme", "Soru listesi ve karşı görüş hazırlığı", "Zaman çizelgesi çıkarmak", "Yabancı dildeki kaynağı çevirip özetlemek"],
        project: "Bir kurum raporundan kaynaklı, sayfa numaralı bir bilgi notu.",
        resources: [M.notebookLm, M.gni],
      },
      {
        title: "Yazım ve yayın",
        summary: "Taslak hızlanır, üslup sizde kalır.",
        topics: ["Başlık ve spot alternatifleri", "Haberi farklı platformlara uyarlamak", "Yazım ve üslup kılavuzu denetimi", "Arama ve yapay zekâ yanıtlarında görünürlük", "Bülten ve özet üretimi"],
        resources: [M.knight],
      },
      {
        title: "Doğrulama ve üretilmiş içerik",
        summary: "Yeni dönemin temel becerisi.",
        topics: ["Tersine görsel arama ve üst veri incelemesi", "Üretilmiş görsel, ses ve videonun işaretleri", "Tespit araçlarının sınırları", "İddia doğrulama adımları", "Dezenformasyon kampanyalarını tanımak"],
        project: "Sosyal medyada dolaşan bir görsel için adım adım doğrulama dosyası.",
        resources: [M.teyit, M.journalismAi],
      },
      {
        title: "Haber merkezi politikası",
        summary: "Okurun güvenini korumak.",
        topics: ["Yayın organı için yapay zekâ ilkeleri", "Etiketleme ve açıklama kuralı", "İzinli araçlar ve veri sınıfları", "Veri gazeteciliğinde analiz ve görselleştirme"],
        resources: [M.reuters, M.journalismAi],
      },
    ],
    resources: [M.elements, M.journalismAi, M.gni, M.reuters, M.knight, M.teyit, M.notebookLm, M.promptGuideTr],
    keywords: ["gazetecilikte yapay zeka", "medyada yapay zeka", "haber doğrulama yapay zeka", "deepfake tespiti", "veri gazeteciliği yapay zeka"],
  }),

  // ──────────────────────── Kamu çalışanları ────────────────────────
  meslek({
    slug: "kamu-calisanlari-icin-yapay-zeka",
    title: "Kamu Çalışanları için Yapay Zekâ",
    summary: "Yazışma, mevzuat ve rapor işlerinde verim; vatandaş verisinde azami özen.",
    description:
      "Bakanlık, belediye, üniversite ve diğer kamu kurumlarında çalışanlar için: resmî yazı ve rapor taslağı, mevzuat taraması, toplantı tutanağı, vatandaş başvurularının sınıflandırılması. Hesap verebilirlik ve kişisel veri koruması öncelik.",
    icon: "Landmark",
    duration: "3-6 hafta",
    roles: ["Memur", "Uzman / uzman yardımcısı", "Belediye personeli", "Şef ve şube müdürü", "Bilgi işlem personeli"],
    related: ["insan-kaynaklari-icin-yapay-zeka", "bilgi-guvenligi-yonetimi"],
    tools: ["Kurumun izin verdiği sohbet asistanı", "Ofis yazılımları", "EBYS", "E-tablo", "NotebookLM"],
    siteCourses: [{ slug: "siber-guvenlik-ve-bilisim-hukuku", title: "Siber Güvenlik ve Bilişim Hukuku" }],
    stages: [
      temel("uzun bir genelgeyi birim personeli için bir sayfada özetletmek"),
      guvenlik(
        [
          "Vatandaş verisini ve gizlilik dereceli belgeyi araca yüklememek",
          "Yalnız kurumun izin verdiği araçları kullanmak",
          "İdari karar araca bırakılamaz: gerekçe ve sorumluluk görevlidedir",
          "Mevzuat atfını Resmî Gazete ve mevzuat sisteminden teyit etmek",
        ],
        [M.mevzuat]
      ),
      {
        title: "Yazışma ve dokümantasyon",
        summary: "Günlük yazı yükünü hafifletmek.",
        topics: ["Resmî yazı taslağı ve üslup denetimi", "Toplantı tutanağı ve karar özeti", "Bilgi notu ve brifing hazırlığı", "Uzun raporu yönetici özeti hâline getirmek", "Sunum taslağı"],
        project: "Bir toplantı kaydından tutanak, karar listesi ve sorumlu-tarih tablosu.",
        resources: [M.notebookLm],
      },
      {
        title: "Mevzuat ve analiz",
        summary: "Okuma ve karşılaştırma işleri.",
        topics: ["Mevzuat metnini yükleyip madde göstererek sormak", "Eski ve yeni düzenlemeyi karşılaştırmak", "Açık uçlu başvuru ve şikâyetleri temalara ayırmak", "E-tablo verisinden özet ve grafik", "Uluslararası örnek ve rapor taraması"],
        project: "Kimliksiz 100 başvurudan tema dağılımı ve öneri notu.",
        resources: [M.mevzuat, M.oecdAi],
      },
      {
        title: "Vatandaşa dönük hizmet",
        summary: "Hizmeti iyileştirirken hakları korumak.",
        topics: ["Bilgilendirme metinlerini sade dile çevirmek", "Sık sorulan sorular ve yanıt şablonları", "Sohbet robotlarında insan devri ve itiraz yolu", "Erişilebilirlik: farklı diller ve okuma düzeyleri", "Otomatik karar sistemlerinde şeffaflık"],
        resources: [M.ukPlaybook],
      },
      {
        title: "Kurum politikası",
        summary: "Bireysel kullanımdan kurumsal çerçeveye.",
        topics: ["Kurum içi yapay zekâ yönergesi", "Risk sınıflandırması ve onay süreci", "Satın almada sorulacak sorular", "Personel eğitimi ve farkındalık"],
        resources: [M.nistRmf, M.euAi, R.btk],
      },
    ],
    resources: [M.elements, M.aiEssentials, M.oecdAi, M.ukPlaybook, M.nistRmf, M.euAi, M.mevzuat, M.kvkk, R.btk, M.promptGuideTr],
    keywords: ["kamuda yapay zeka", "kamu çalışanları için yapay zeka", "belediyelerde yapay zeka", "resmi yazı yapay zeka", "memurlar için yapay zeka"],
  }),

  // ─────────────────── Satış ve müşteri hizmetleri ──────────────────
  meslek({
    slug: "satis-musteri-hizmetleri-icin-yapay-zeka",
    title: "Satış ve Müşteri Hizmetleri için Yapay Zekâ",
    summary: "Hazırlık ve yanıt süresini kısaltmak; müşteriyle ilişkiyi insan kurar.",
    description:
      "Satış temsilcileri, müşteri hizmetleri ve destek ekipleri için: görüşme hazırlığı, teklif ve e-posta taslağı, çağrı ve yazışma özeti, yanıt şablonları ve bilgi bankası.",
    icon: "Store",
    duration: "3-6 hafta",
    roles: ["Satış temsilcisi", "Müşteri temsilcisi", "Destek uzmanı", "Müşteri başarı yöneticisi", "Çağrı merkezi takım lideri"],
    related: ["insan-kaynaklari-icin-yapay-zeka", "veri-analisti"],
    tools: ["Sohbet asistanı (kurumsal hesap)", "CRM", "Destek / bilet sistemi", "E-tablo", "Otomasyon (Zapier vb.)"],
    stages: [
      temel("bir müşteri şikâyetine üç farklı tonda yanıt yazdırmak"),
      guvenlik([
        "Müşteri listesi ve kişisel veriyi açık araçlara yüklememek",
        "Fiyat, stok ve sözleşme bilgisini sistemden teyit etmek",
        "Otomatik yanıtta müşteriye insanla görüşme yolu bırakmak",
        "Yanıltıcı vaat ve tüketici mevzuatı",
      ]),
      {
        title: "Satış hazırlığı",
        summary: "Görüşmeye hazırlıklı girmek.",
        topics: ["Müşteri ve sektör araştırması özeti", "Görüşme planı ve itiraz karşılama notları", "Kişiselleştirilmiş e-posta ve teklif taslağı", "Görüşme notundan takip e-postası", "Kaybedilen fırsatların analizi"],
        project: "Bir müşteri için araştırma notu, görüşme planı ve takip e-postası.",
        resources: [M.hubspot, M.trailhead],
      },
      {
        title: "Destek ve yanıt",
        summary: "Hızlı ve tutarlı yanıt.",
        topics: ["Yanıt şablonları ve ton rehberi", "Uzun yazışmayı özetleyip devretmek", "Bilgi bankası makalesi yazmak", "Zor müşteriyle iletişim provası", "Çok dilli destek"],
        project: "En sık gelen on soru için bilgi bankası ve yanıt şablonları.",
        resources: [M.hubspot],
      },
      {
        title: "Analiz ve otomasyon",
        summary: "Geri bildirimi ölçmek, tekrarı devretmek.",
        topics: ["Şikâyet ve yorumları temalara ayırmak", "Haftalık rapor taslağı", "Bilet sınıflandırma ve yönlendirme", "CRM kaydını otomatik doldurma", "Sohbet robotunun sınırlarını belirlemek"],
        project: "Gelen talepleri sınıflandırıp ilgili kişiye yönlendiren iş akışı.",
        resources: [M.zapier, M.skillshop],
      },
      {
        title: "Ekip düzeyi",
        summary: "Kaliteyi korumak.",
        topics: ["Onaylı istem ve şablon kütüphanesi", "Kalite denetimi: örneklem okuma", "Müşteriye yapay zekâ kullanımını bildirmek", "Yeni temsilci eğitimi için senaryolar"],
        resources: [M.kvkk],
      },
    ],
    resources: [M.elements, M.aiEssentials, M.hubspot, M.trailhead, M.zapier, M.skillshop, M.promptGuideTr],
    keywords: ["satışta yapay zeka", "müşteri hizmetlerinde yapay zeka", "çağrı merkezi yapay zeka", "crm yapay zeka", "müşteri destek yapay zeka"],
  }),

  // ─────────────────────────── Öğrenciler ───────────────────────────
  meslek({
    slug: "ogrenciler-icin-yapay-zeka",
    title: "Öğrenciler için Yapay Zekâ",
    summary: "Ödevi yaptırmak değil, daha iyi öğrenmek: yapay zekâyı çalışma arkadaşı yapmak.",
    description:
      "Lise ve üniversite öğrencileri için: konu anlatımı ve kendini sınama, not ve kaynak düzeni, ödev ve proje sürecinde dürüst kullanım, sınav ve staj hazırlığı. Akademik dürüstlük kuralları baştan sona eşlik ediyor.",
    icon: "BookOpen",
    duration: "2-4 hafta",
    roles: ["Üniversite öğrencisi", "Lise öğrencisi", "Sınava hazırlanan aday", "Yeni mezun"],
    related: ["programlamaya-giris", "python"],
    tools: ["Sohbet asistanı", "NotebookLM", "Zotero", "Not uygulaması", "E-tablo"],
    siteCourses: [{ slug: "uretken-yapay-zekalar", title: "Üretken Yapay Zekâlar" }],
    stages: [
      temel("anlamadığınız bir konuyu önce on yaşındaki birine, sonra sınav düzeyinde anlattırmak"),
      guvenlik([
        "Dersin ve okulun yapay zekâ kuralını okumak; emin değilseniz hocaya sormak",
        "Araca yazdırılan metni kendi işiniz gibi teslim etmek intihaldir",
        "Uydurma kaynak: her kaynağı açıp gerçekten var mı diye bakmak",
        "Düşünmeyi devrederseniz öğrenmeyi de devredersiniz",
      ]),
      {
        title: "Öğrenme arkadaşı",
        summary: "Anlamak ve kalıcı kılmak.",
        topics: ["Konuyu farklı düzeylerde anlattırmak", "Kendi notlarınızdan soru ürettirip kendinizi sınamak", "Yanlış cevabınızın nedenini sordurmak", "Ders notu ve slayttan özet ve kavram haritası", "Aralıklı tekrar için çalışma planı"],
        project: "Bir dersin bir ünitesi için kendi notlarınızdan 30 soruluk deneme ve yanlış analizi.",
        resources: [M.learningHow, M.notebookLm, M.khanAi],
      },
      {
        title: "Ödev, proje ve araştırma",
        summary: "Süreçte destek, üründe emek sizin.",
        topics: ["Konu daraltma ve araştırma sorusu", "Kaynak bulma ve kaynak yöneticisi kullanımı", "Taslağı siz yazın, araç eleştirsin", "Dil ve akış düzeltmesi", "Kullanımı ödevde beyan etmek"],
        project: "Bir ödev için kullanım beyanı: hangi adımda, hangi araç, ne için.",
        resources: [M.zotero],
      },
      {
        title: "Kod, veri ve sunum",
        summary: "Bölüm fark etmeksizin işe yarayan beceriler.",
        topics: ["Hata mesajını açıklatmak, çözümü kendiniz yazmak", "E-tabloda formül ve grafik", "Sunum akışı ve konuşma provası", "Grup projesinde görev ve takvim planı"],
        resources: [M.cs50ai, R.kaggleLearn],
      },
      {
        title: "Staj ve kariyer hazırlığı",
        summary: "Mezuniyetten önce.",
        topics: ["Özgeçmiş ve ön yazıyı ilana göre uyarlamak", "Mülakat provası", "Alanınızda yapay zekânın değiştirdiği işleri araştırmak", "Portfolyo ve proje anlatımı", "Sürekli öğrenme planı"],
        resources: [M.aiEssentials, R.btk],
      },
    ],
    resources: [M.elements, M.learningHow, M.khanAi, M.notebookLm, M.zotero, M.cs50ai, M.promptGuideTr, R.btk],
    keywords: ["öğrenciler için yapay zeka", "yapay zeka ile ders çalışma", "ödevde yapay zeka", "üniversite öğrencisi yapay zeka", "sınava hazırlık yapay zeka"],
  }),

  // ─────────────────────────── Çevirmenler ──────────────────────────
  meslek({
    slug: "cevirmenler-icin-yapay-zeka",
    title: "Çevirmenler için Yapay Zekâ",
    summary: "Makine çevirisi ham maddedir; değer, son okuma ve uzmanlıkta.",
    description:
      "Çevirmenler, editörler ve yerelleştirme uzmanları için: makine çevirisi ve dil modellerini iş akışına yerleştirmek, son okuma (post-editing), terim yönetimi, kalite denetimi ve müşteriyle doğru fiyatlama.",
    icon: "Globe",
    duration: "3-6 hafta",
    roles: ["Serbest çevirmen", "Yerelleştirme uzmanı", "Editör / son okuyucu", "Proje yöneticisi", "Altyazı çevirmeni"],
    related: ["gazeteciler-icin-yapay-zeka"],
    tools: ["Makine çevirisi araçları", "Sohbet asistanı", "Çeviri belleği (CAT) aracı", "Terim tabanı", "Kalite denetim araçları"],
    stages: [
      temel("aynı paragrafı iki farklı araçla çevirip farkları sınıflandırmak"),
      guvenlik([
        "Gizlilik sözleşmeli metni açık araçlara yüklememek",
        "Müşteriye makine çevirisi kullanıldığını bildirmek",
        "Hukuki, tıbbi ve teknik metinde uzman denetimi şart",
        "Akıcı ama yanlış çeviri: akıcılık doğruluk demek değildir",
      ]),
      {
        title: "Makine çevirisi okuryazarlığı",
        summary: "Aracın nerede iyi, nerede kötü olduğunu bilmek.",
        topics: ["Sinirsel makine çevirisi ile dil modeli farkı", "Tipik hatalar: atlama, ekleme, terim tutarsızlığı, yanlış kayıt (register)", "Dil çiftine ve metin türüne göre kalite farkı", "Kaynak metni çeviriye hazırlamak (ön düzenleme)", "Hangi iş makineye uygun değil"],
        resources: [M.mtLiteracy, M.deepl],
      },
      {
        title: "Son okuma ve terim yönetimi",
        summary: "Asıl emeğin geçtiği yer.",
        topics: ["Hafif ve tam son okuma farkı", "Terim tabanı ve üslup kılavuzunu araca vermek", "Çeviri belleği ile birlikte kullanım", "Tutarlılık ve sayı / birim denetimi", "Geri çeviri ile kontrol ve sınırları"],
        project: "2000 kelimelik bir metinde makine çıktısı, son okuma ve hata sınıflandırma raporu.",
        resources: [M.omegat, M.taus],
      },
      {
        title: "Dil modelleriyle ileri kullanım",
        summary: "Çevirinin ötesindeki işler.",
        topics: ["Üsluba ve hedef kitleye göre uyarlama (transcreation)", "Terim çıkarma ve sözlükçe hazırlama", "Altyazıda karakter ve süre sınırına uydurma", "Kaynak metindeki belirsizlikleri işaretletmek", "İkinci göz: çeviriyi eleştirtmek"],
        project: "Bir pazarlama metninin üç farklı hedef kitleye uyarlanması.",
        resources: [M.learnPrompting],
      },
      {
        title: "İş modeli ve uzmanlaşma",
        summary: "Mesleği yeni koşullarda sürdürmek.",
        topics: ["Son okuma işinin fiyatlandırılması", "Müşteriye kalite düzeylerini anlatmak", "Uzmanlık alanı seçmek (hukuk, tıp, oyun, altyazı)", "Yerelleştirme ve kültürel danışmanlık hizmetleri"],
        resources: [M.taus],
      },
    ],
    resources: [M.elements, M.mtLiteracy, M.deepl, M.omegat, M.taus, M.learnPrompting, M.promptGuideTr],
    keywords: ["çeviride yapay zeka", "çevirmenler için yapay zeka", "makine çevirisi son okuma", "post editing", "yerelleştirme yapay zeka"],
  }),

  // ────────────────────── Turizm ve konaklama ───────────────────────
  meslek({
    slug: "turizm-konaklama-icin-yapay-zeka",
    title: "Turizm ve Konaklama için Yapay Zekâ",
    summary: "Çok dilli misafir iletişimi, yorum yönetimi ve içerikte küçük ekiple büyük iş.",
    description:
      "Otel, pansiyon, restoran, acente ve rehberlik hizmeti verenler için: çok dilli misafir yazışması, yorumlara yanıt, tanıtım içeriği, tur ve menü metinleri, doluluk ve talep verisinin yorumlanması.",
    icon: "Globe",
    duration: "3-6 hafta",
    roles: ["Otel / pansiyon işletmecisi", "Ön büro ve rezervasyon personeli", "Acente çalışanı", "Turist rehberi", "Restoran işletmecisi"],
    related: ["satis-musteri-hizmetleri-icin-yapay-zeka", "cevirmenler-icin-yapay-zeka"],
    tools: ["Sohbet asistanı", "Çeviri araçları", "Rezervasyon sistemi", "Google İşletme Profili", "E-tablo"],
    stages: [
      temel("bir misafir şikâyetine Türkçe, İngilizce ve Almanca yanıt yazdırmak"),
      guvenlik([
        "Misafir kimlik ve ödeme bilgisini araca yüklememek",
        "Fiyat, müsaitlik ve iptal koşulunu sistemden teyit etmek",
        "Çeviride alerjen ve sağlık bilgisini iki kez denetlemek",
        "Üretilmiş görseli gerçek oda / tesis fotoğrafı gibi kullanmamak",
      ]),
      {
        title: "Misafir iletişimi",
        summary: "Hızlı, sıcak ve çok dilli.",
        topics: ["Rezervasyon onayı, karşılama ve uğurlama mesajları", "Sık sorulan sorular ve yanıt şablonları", "Çok dilli yazışma ve ton ayarı", "Şikâyet yönetimi ve telafi önerisi", "Kişiye özel gezi ve restoran önerisi"],
        project: "Tesisiniz için üç dilde mesaj şablonu seti.",
        resources: [M.deepl],
      },
      {
        title: "Tanıtım ve yorum yönetimi",
        summary: "Görünür olmak ve itibarı korumak.",
        topics: ["Oda, tur ve menü metinleri", "Yorumlara kişisel ve tutarlı yanıt", "Yorumlardan tekrar eden sorunları çıkarmak", "Sosyal medya içerik takvimi", "Harita ve arama görünürlüğü"],
        project: "Son 50 yorumdan güçlü-zayıf yön özeti ve üç iyileştirme.",
        resources: [M.gbp, M.skillshop],
      },
      {
        title: "Planlama ve veri",
        summary: "Sezonu sezgiyle değil veriyle yönetmek.",
        topics: ["Doluluk ve gelir tablosunu yorumlatmak", "Sezon ve etkinliklere göre talep tahmini", "Fiyat senaryoları (karar sizde)", "Vardiya ve satın alma planı", "Tur programı ve rota taslağı"],
        resources: [M.unTourism],
      },
      {
        title: "İşletme düzeyi",
        summary: "Ekibin ortak düzeni.",
        topics: ["Onaylı şablon ve istem kütüphanesi", "Personel eğitimi için senaryolar", "Basit otomasyon: form → tablo → e-posta", "Sektör kuralları ve duyuruları takip"],
        resources: [M.tursab, M.zapier],
      },
    ],
    resources: [M.elements, M.aiEssentials, M.deepl, M.gbp, M.skillshop, M.unTourism, M.tursab, M.zapier, M.promptGuideTr],
    keywords: ["turizmde yapay zeka", "otelcilikte yapay zeka", "misafir iletişimi yapay zeka", "restoran yapay zeka", "seyahat acentesi yapay zeka"],
  }),

  // ───────────────────────── Tarım ve gıda ──────────────────────────
  meslek({
    slug: "tarim-gida-icin-yapay-zeka",
    title: "Tarım ve Gıda için Yapay Zekâ",
    summary: "Tarladan pazara: kayıt, planlama ve gözlemde yapay zekâ; karar yine üreticide.",
    description:
      "Çiftçiler, ziraat mühendisleri, kooperatif ve gıda işletmesi çalışanları için: üretim kaydı ve maliyet, hastalık ve zararlı tanımada destek, uydu ve hava verisini okumak, destek başvuruları ve pazarlama metinleri.",
    icon: "Layers",
    duration: "1-2 ay",
    roles: ["Çiftçi / üretici", "Ziraat mühendisi", "Kooperatif çalışanı", "Gıda işletmecisi", "Tarım danışmanı"],
    related: ["muhendisler-icin-yapay-zeka", "veri-analisti"],
    tools: ["Sohbet asistanı (telefon)", "E-tablo", "Bitki tanıma uygulamaları", "Uydu görüntü tarayıcıları", "Hava ve iklim verisi"],
    stages: [
      temel("bir gübreleme takvimini adım adım açıklatıp uzmanla karşılaştırmak"),
      guvenlik([
        "İlaç ve gübre dozunu etiketten ve ziraat mühendisinden teyit etmek",
        "Hastalık teşhisinde uygulama yalnız ön fikir verir",
        "Yöreye, toprağa ve çeşide göre değişen bilgiye dikkat",
        "Arazi ve işletme verisini kimlerle paylaştığınızı bilmek",
      ]),
      {
        title: "Kayıt, maliyet ve planlama",
        summary: "Defteri düzenli tutmak.",
        topics: ["Üretim ve masraf kaydı için e-tablo kurdurmak", "Maliyet ve kâr hesabı", "Ekim, sulama ve hasat takvimi", "İşçilik ve makine planı", "Destek ve hibe başvurusu metinleri"],
        project: "Bir üretim sezonu için gelir-gider tablosu ve iş takvimi.",
        resources: [M.tarimOrman],
      },
      {
        title: "Gözlem: bitki, toprak, hava",
        summary: "Veriyi okumayı öğrenmek.",
        topics: ["Fotoğraftan hastalık ve zararlı ön tanısı", "Uydu görüntüsünde bitki gelişim indeksini (NDVI) okumak", "Hava tahmini ve iklim verisiyle don / kuraklık riski", "Toprak analiz raporunu yorumlatmak", "Bulguyu uzmana götürmek için not hazırlamak"],
        project: "Kendi parseliniz için bir sezonluk uydu görüntüsü karşılaştırması.",
        resources: [M.plantix, M.copernicus, M.nasaPower],
      },
      {
        title: "Pazarlama ve satış",
        summary: "Ürünü değerinde satmak.",
        topics: ["Ürün hikâyesi ve etiket metni", "Çevrimiçi satış ilanı ve sosyal medya paylaşımı", "Müşteri mesajlarına yanıt", "Fiyat ve pazar araştırması özeti", "İhracat yazışmalarında çeviri"],
        resources: [M.skillshop],
      },
      {
        title: "Kooperatif ve işletme düzeyi",
        summary: "Bilgiyi ortaklaştırmak.",
        topics: ["Üyeler için ortak kayıt şablonu", "Gıda güvenliği ve izlenebilirlik kayıtları", "Akıllı tarım: sensör ve otomasyona giriş", "Eğitim ve yayım içerikleri"],
        resources: [M.fao],
      },
    ],
    resources: [M.elements, M.fao, M.tarimOrman, M.plantix, M.copernicus, M.nasaPower, M.skillshop, M.promptGuideTr],
    keywords: ["tarımda yapay zeka", "çiftçiler için yapay zeka", "akıllı tarım", "bitki hastalığı tanıma", "gıda sektörü yapay zeka"],
  }),
];
