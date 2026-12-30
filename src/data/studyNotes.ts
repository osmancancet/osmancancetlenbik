/**
 * Çalışma Notları — ders başına indirilebilir PDF çalışma kağıtları.
 * Dosyalar public/dosyalar/calisma-notlari/<slug>.pdf altında durur.
 */
export type StudyNote = {
  slug: string;
  code: string;
  course: string;
  scope: string;
  summary: string;
  questions: number;
};

export const STUDY_NOTES_DIR = "/dosyalar/calisma-notlari";

export const studyNotes: StudyNote[] = [
  {
    slug: "programlama-temelleri",
    code: "BVA 1101",
    course: "Programlama Temelleri",
    scope: "1–13. hafta",
    summary:
      "Algoritmalar, akış diyagramları, veri türleri, karar ve döngü yapıları üzerine 200 test sorusu; listeler, tablolar, metinler ve fonksiyonlar üzerine 50 klasik (açık uçlu) soru.",
    questions: 250,
  },
  {
    slug: "uretken-yapay-zekalar",
    code: "BVA 1203",
    course: "Üretken Yapay Zekâlar",
    scope: "8 tematik bölüm + 9–15. hafta",
    summary:
      "Halüsinasyon, deepfake ve doğrulama, telif, KVKK, AB Yapay Zekâ Yasası, akademik dürüstlük; ayrıca sohbet araçları, istem yazma, görsel ve ses üretimi, araştırma araçları ve ajanlar.",
    questions: 250,
  },
  {
    slug: "is-sagligi-ve-guvenligi",
    code: "BVA 1109",
    course: "İş Sağlığı ve Güvenliği",
    scope: "1–7. hafta",
    summary:
      "İlk yardımın temel ilkeleri, olay yeri değerlendirmesi, ilk yardım malzemeleri, kişisel emniyet, risk kontrol hiyerarşisi ve kişisel koruyucu donanımlar.",
    questions: 100,
  },
  {
    slug: "buyuk-veri-icin-bulut-bilisim",
    code: "BVA 2103",
    course: "Büyük Veri için Bulut Bilişim",
    scope: "1–15. hafta",
    summary:
      "Bulut ve büyük veri kavramları, hizmet ve dağıtım modelleri, AWS · Azure · GCP, depolama; ayrıca Hadoop, MapReduce, Spark ve RDD, bulutta analitik, makine öğrenimi ve güvenlik.",
    questions: 250,
  },
  {
    slug: "sosyal-ag-analizi",
    code: "BVA 2105",
    course: "Sosyal Ağ Analizi",
    scope: "1–15. hafta",
    summary:
      "Merkezilik ölçüleri, ağ görselleştirme, ERGM, topluluk tespiti, boylamsal analiz; ayrıca çok seviyeli ağlar, yayılım, dayanıklılık, örnekleme, ağ temelli makine öğrenimi ve etik.",
    questions: 250,
  },
  {
    slug: "veri-gorsellestirme",
    code: "BVA 2107",
    course: "Veri Görselleştirme",
    scope: "1–15. hafta",
    summary:
      "Araçlar, veri türleri, veri temizleme, görsel algı ve renk teorisi; ayrıca çubuk, çizgi, dağılım ve pasta grafikleri, ısı ve ağaç haritaları, Plotly ve D3, gösterge paneli tasarımı.",
    questions: 250,
  },
  {
    slug: "siber-guvenlik-ve-bilisim-hukuku",
    code: "BVA 2205",
    course: "Siber Güvenlik ve Bilişim Hukuku",
    scope: "1–15. hafta",
    summary:
      "CIA üçlüsü, ağ analizi, kriptografi, OWASP Top 10, kimlik yönetimi, uç nokta güvenliği; ayrıca sızma testi, bulut güvenliği, SOC ve SIEM, olay müdahalesi, tehdit istihbaratı ve Türk bilişim hukuku.",
    questions: 250,
  },
  {
    slug: "kullanici-arayuzu-tasarimi",
    code: "BVA 2245",
    course: "Kullanıcı Arayüzü Tasarımı",
    scope: "1–15. hafta",
    summary:
      "UI/UX temelleri, kullanıcı araştırması, bilgi mimarisi, Gestalt, tipografi ve renk; ayrıca wireframe ve prototip, bileşenler, tasarım sistemleri, WCAG 2.2 ve kullanılabilirlik testi.",
    questions: 250,
  },
];
