export type Publication = {
  title: string;
  authors: string;
  venue: string;
  year: string;
  type: "Makale" | "Bildiri";
  url: string;
  tags: string[];
};

export const publications: Publication[] = [
  {
    title:
      "TurkPhish v2: A Template-Composed Generation Matrix for Turkish Phishing E-Mail Corpora, with a Leakage Audit and a Detection Benchmark",
    authors: "Çetlenbik, O. C., Süzen, A. A.",
    venue: "Applied Sciences, 16(16), 8274 (SCI-E)",
    year: "2026",
    type: "Makale",
    url: "https://doi.org/10.3390/app16168274",
    tags: ["Phishing", "NLP", "Veri Seti"],
  },
  {
    title:
      "Detection of False Data Injection Attacks (FDIA) Targeting Distribution Transformers in Smart Grids Using Hybrid Artificial Intelligence Methods",
    authors: "Akkan, R., Çetlenbik, O. C.",
    venue: "Journal of Information Assurance and Security, 21(4), 217–229 (ESCI)",
    year: "2026",
    type: "Makale",
    url: "https://doi.org/10.2478/ias-2026-0011",
    tags: ["Akıllı Şebeke", "FDIA", "Hibrit YZ"],
  },
  {
    title:
      "CAN Bus Ağlarında Makine ve Derin Öğrenme Tabanlı Saldırı Tespit Sistemleri: Yöntemler, Veri Setleri ve Açık Problemler Üzerine Kapsamlı Bir İnceleme",
    authors: "Çelik, E., Süzen, A. A., Çetlenbik, O. C.",
    venue:
      "9th International Conference on Contemporary Academic Research (ICCAR 2026), 162–170",
    year: "2026",
    type: "Bildiri",
    url: "https://as-proceeding.com/index.php/iccar/home",
    tags: ["CAN Bus", "Saldırı Tespiti", "Derin Öğrenme"],
  },
  {
    title:
      "Endüstriyel Kontrol Sistemlerinin Siber Güvenliğinde Büyük Dil Modelleri: Roller, Yöntemler ve Açık Sorunlar",
    authors: "Salman, B., Süzen, A. A., Çetlenbik, O. C.",
    venue:
      "9th International Conference on Contemporary Academic Research (ICCAR 2026), 171–179",
    year: "2026",
    type: "Bildiri",
    url: "https://as-proceeding.com/index.php/iccar/home",
    tags: ["EKS Güvenliği", "LLM", "Siber Güvenlik"],
  },
  {
    title:
      "Machine Learning and SHAP Analysis of the Thickness of Electrophoretically Deposited Hydroxyapatite Coatings on Titanium",
    authors: "Çetlenbik, O. C., Kırman, M.",
    venue:
      "MEETCON-X V. International Congress on Scientific Research, 333–339",
    year: "2026",
    type: "Bildiri",
    url: "https://www.meetcon.org/_files/ugd/614b1f_319b7bae6e57482f93ca6562a45c4890.pdf",
    tags: ["ML", "SHAP", "Biyomalzeme"],
  },
  {
    title:
      "Using Explainable Artificial Intelligence in Buy and Sell Signals in the Cryptocurrency Market",
    authors: "Çetlenbik, O. C., Süzen, A. A.",
    venue:
      "4th International Conference on Contemporary Academic Research (ICCAR 2025)",
    year: "2025",
    type: "Bildiri",
    url: "https://drive.google.com/file/d/1NaPQ5A7Tccv43LkdVjXhNv6Q6RRO3Hb2/view",
    tags: ["XAI", "Kripto", "Finans"],
  },
  {
    title: "IoT Security and Software Testing",
    authors: "Çetlenbik, O. C., Süzen, A. A., Duman, B.",
    venue: "Yalvaç Akademi Dergisi, Cilt 9",
    year: "2024",
    type: "Makale",
    url: "https://doi.org/10.57120/yalvac.1437571",
    tags: ["IoT", "Güvenlik", "Yazılım Testi"],
  },
  {
    title:
      "Hybrid Approaches to Price Prediction in Cryptocurrency Markets: Machine Learning and Technical Analysis",
    authors: "Çetlenbik, O. C., Süzen, A. A.",
    venue:
      "5th International Conference on Engineering and Applied Natural Sciences (ICEANS 2024)",
    year: "2024",
    type: "Bildiri",
    url: "https://drive.google.com/file/d/1FoUXnsnwrA5G1AOwAgNmqwIwLudu6XTI/view",
    tags: ["ML", "Kripto", "Teknik Analiz"],
  },
  {
    title: "Classification of Phishing Attacks Using the RoBERTa Model",
    authors: "Çetlenbik, O. C., Gürfidan, R., Süzen, A. A.",
    venue:
      "4th International Conference on Innovative Academic Studies (ICIAS 2024)",
    year: "2024",
    type: "Bildiri",
    url: "https://www.researchgate.net/publication/379119600_CLASSIFICATION_OF_PHISHING_ATTACKS_USING_THE_RoBERTa_MODEL",
    tags: ["NLP", "Phishing", "Transformer"],
  },
  {
    title: "Examining the Results of Phishing Attacks in a Sample Attack Simulation",
    authors: "Süzen, A. A., Çetlenbik, O. C.",
    venue: "1st International Conference on Innovative Academic Studies",
    year: "2022",
    type: "Bildiri",
    url: "https://www.researchgate.net/publication/363771750_Examining_the_Results_of_Phishing_Attacks_in_a_Sample_Attack_Simulation",
    tags: ["Phishing", "Simülasyon", "Sosyal Mühendislik"],
  },
];
