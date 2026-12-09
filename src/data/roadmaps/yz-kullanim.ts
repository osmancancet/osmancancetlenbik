import type { Resource, Roadmap } from "./types";
import { R } from "./resources";

/**
 * Yapay zekâyı öğrenmek ve mesleğe uygulamak.
 *
 *  - llm-ogrenme: LLM'ler nasıl çalışır, nasıl iyi kullanılır, nasıl derinleşilir.
 *  - claude-skills: Skill mantığı ve SKILL.md yazımı (ajanlara uzmanlık paketlemek).
 *  - sektörel haritalar: programcı olmayan meslek sahipleri için; ortak iskelet
 *    "temel → güvenli kullanım → mesleğe özgü işler → araç zinciri → kurumsallaşma".
 */

const r = (
  title: string,
  provider: string,
  url: string,
  kind: Resource["kind"],
  free = true,
  lang: Resource["lang"] = "en"
): Resource => ({ title, provider, url, kind, free, lang });

const A = {
  // ── LLM öğrenme ─────────────────────────────────────────────────
  elements: r("Elements of AI", "Helsinki Üniversitesi & MinnaLearn", "https://www.elementsofai.com", "kurs"),
  aiForEveryone: r("AI for Everyone", "DeepLearning.AI", "https://www.deeplearning.ai/courses/ai-for-everyone/", "kurs"),
  googleAiEssentials: r("Google AI Essentials", "Google", "https://grow.google/ai-essentials/", "kurs", false),
  aiFluency: r("AI Fluency: Framework & Foundations", "Anthropic", "https://www.anthropic.com/ai-fluency", "kurs"),
  anthropicAcademy: r("Anthropic Academy kursları", "Anthropic", "https://anthropic.skilljar.com", "platform"),
  b3b1: r("Neural Networks serisi", "3Blue1Brown", "https://www.3blue1brown.com/topics/neural-networks", "video"),
  karpathyIntro: r("Intro to Large Language Models", "Andrej Karpathy", "https://www.youtube.com/watch?v=zjkBMFhNj_g", "video"),
  illustratedTransformer: r("The Illustrated Transformer", "Jay Alammar", "https://jalammar.github.io/illustrated-transformer/", "dokuman"),
  attention: r("Attention Is All You Need", "Vaswani ve ark. · arXiv", "https://arxiv.org/abs/1706.03762", "dokuman"),
  promptGuideTr: r("Prompt Engineering Guide (Türkçe)", "DAIR.AI", "https://www.promptingguide.ai/tr", "dokuman", true, "tr"),
  learnPrompting: r("Learn Prompting", "learnprompting.org", "https://learnprompting.org", "kurs"),
  claudePrompting: r("Prompt mühendisliği rehberi", "Anthropic", "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview", "dokuman"),
  promptTutorial: r("Prompt Engineering Interactive Tutorial", "Anthropic", "https://github.com/anthropics/prompt-eng-interactive-tutorial", "pratik"),
  genAiBeginners: r("Generative AI for Beginners", "Microsoft", "https://github.com/microsoft/generative-ai-for-beginners", "kurs"),
  llmsFromScratch: r("Build a Large Language Model (From Scratch)", "Sebastian Raschka", "https://github.com/rasbt/LLMs-from-scratch", "kitap"),
  cs224n: r("CS224N: NLP with Deep Learning", "Stanford", "https://web.stanford.edu/class/cs224n/", "kurs"),
  ollama: r("Ollama ile yerel model çalıştırma", "Ollama", "https://ollama.com", "pratik"),
  owaspLlm: r("OWASP Top 10 for LLM Applications", "OWASP", "https://genai.owasp.org/llm-top-10/", "dokuman"),
  mcp: r("Model Context Protocol", "modelcontextprotocol.io", "https://modelcontextprotocol.io", "dokuman"),
  kvkk: r("KVKK rehber ve yayınları", "Kişisel Verileri Koruma Kurumu", "https://www.kvkk.gov.tr", "dokuman", true, "tr"),

  // ── Claude Skills ───────────────────────────────────────────────
  skillsOverview: r("Agent Skills — genel bakış", "Anthropic", "https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview", "dokuman"),
  skillsBest: r("Skill yazım en iyi uygulamaları", "Anthropic", "https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices", "dokuman"),
  skillsQuickstart: r("Agent Skills hızlı başlangıç", "Anthropic", "https://platform.claude.com/docs/en/agents-and-tools/agent-skills/quickstart", "dokuman"),
  skillsBlog: r("Equipping agents for the real world with Agent Skills", "Anthropic Engineering", "https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills", "dokuman"),
  skillsRepo: r("anthropics/skills örnek skill deposu", "Anthropic · GitHub", "https://github.com/anthropics/skills", "pratik"),
  skillsCookbook: r("Agent Skills Cookbook", "Anthropic", "https://platform.claude.com/cookbook/skills-notebooks-01-skills-introduction", "pratik"),
  claudeCodeSkills: r("Claude Code'da skill'ler", "Anthropic", "https://code.claude.com/docs/en/skills", "dokuman"),
  buildingAgents: r("Building effective agents", "Anthropic Engineering", "https://www.anthropic.com/engineering/building-effective-agents", "dokuman"),

  // ── Akademi ─────────────────────────────────────────────────────
  occSunum: r("Akademisyenler için Yapay Zekâ (sunum)", "Osman Can Çetlenbik", "https://osmancancetlenbik.com/sunumlar/akademisyenler-icin-yapay-zeka", "dokuman", true, "tr"),
  semanticScholar: r("Semantic Scholar", "Allen Institute for AI", "https://www.semanticscholar.org", "pratik"),
  elicit: r("Elicit", "Elicit", "https://elicit.com", "pratik", false),
  consensus: r("Consensus", "Consensus", "https://consensus.app", "pratik", false),
  researchRabbit: r("ResearchRabbit", "ResearchRabbit", "https://www.researchrabbit.ai", "pratik"),
  connectedPapers: r("Connected Papers", "Connected Papers", "https://www.connectedpapers.com", "pratik"),
  notebookLm: r("NotebookLM", "Google", "https://notebooklm.google.com", "pratik"),
  zotero: r("Zotero", "Corporation for Digital Scholarship", "https://www.zotero.org", "pratik"),
  cope: r("Yazarlık ve yapay zekâ araçları (COPE görüşü)", "COPE", "https://publicationethics.org/guidance/cope-position/authorship-and-ai-tools", "dokuman"),
  icmje: r("ICMJE Recommendations", "ICMJE", "https://www.icmje.org/recommendations/", "dokuman"),
  unescoGenAi: r("Guidance for generative AI in education and research", "UNESCO", "https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research", "dokuman"),
  yok: r("YÖK duyuru ve rehberleri", "Yükseköğretim Kurulu", "https://www.yok.gov.tr", "dokuman", true, "tr"),

  // ── Eğitim ──────────────────────────────────────────────────────
  unescoTeachers: r("AI competency framework for teachers", "UNESCO", "https://www.unesco.org/en/articles/ai-competency-framework-teachers", "dokuman"),
  khanAi: r("AI for education", "Khan Academy", "https://www.khanacademy.org/college-careers-more/ai-for-education", "kurs"),
  googleEducators: r("Generative AI for Educators", "Google", "https://grow.google/ai-for-educators/", "kurs"),
  oba: r("ÖBA — Öğretmen Bilişim Ağı", "Millî Eğitim Bakanlığı", "https://www.oba.gov.tr", "platform", true, "tr"),

  // ── Sağlık ──────────────────────────────────────────────────────
  whoLmm: r("Ethics and governance of AI for health: large multi-modal models", "Dünya Sağlık Örgütü", "https://www.who.int/publications/i/item/9789240084759", "dokuman"),
  aiHealthcare: r("AI in Healthcare Specialization", "Stanford / Coursera", "https://www.coursera.org/specializations/ai-healthcare", "kurs", false),
  aiMedicine: r("AI for Medicine Specialization", "DeepLearning.AI", "https://www.deeplearning.ai/courses/ai-for-medicine-specialization/", "kurs", false),
  pubmed: r("PubMed", "NIH / NLM", "https://pubmed.ncbi.nlm.nih.gov", "pratik"),
  nejmAi: r("NEJM AI", "NEJM Group", "https://ai.nejm.org", "dokuman", false),

  // ── Hukuk ───────────────────────────────────────────────────────
  euAiAct: r("AB Yapay Zekâ Yasası (EU AI Act) rehberi", "artificialintelligenceact.eu", "https://artificialintelligenceact.eu", "dokuman"),
  coeAi: r("Avrupa Konseyi ve yapay zekâ", "Avrupa Konseyi", "https://www.coe.int/en/web/artificial-intelligence", "dokuman"),
  aiLaw: r("AI & Law", "Lund Üniversitesi / Coursera", "https://www.coursera.org/learn/ai-law", "kurs"),
  mevzuat: r("Mevzuat Bilgi Sistemi", "T.C. Cumhurbaşkanlığı", "https://www.mevzuat.gov.tr", "pratik", true, "tr"),

  // ── İş dünyası ──────────────────────────────────────────────────
  pandasStart: r("pandas — Getting started", "pandas", "https://pandas.pydata.org/docs/getting_started/index.html", "dokuman"),
  skillshop: r("Google Skillshop", "Google", "https://skillshop.withgoogle.com", "platform"),
  hubspot: r("HubSpot Academy", "HubSpot", "https://academy.hubspot.com", "platform"),
  canvaSchool: r("Canva Design School", "Canva", "https://www.canva.com/designschool/", "kurs"),
  zapierLearn: r("Zapier otomasyon rehberleri", "Zapier", "https://zapier.com/learn", "dokuman"),
  n8n: r("n8n dokümantasyonu", "n8n", "https://docs.n8n.io", "dokuman"),
  startupSchool: r("Startup School", "Y Combinator", "https://www.startupschool.org", "kurs"),
  kosgeb: r("KOSGEB destek ve eğitimleri", "KOSGEB", "https://www.kosgeb.gov.tr", "platform", true, "tr"),
} satisfies Record<string, Resource>;

const temel = ["llm-ogrenme"];

/** Sektörel haritaların ortak ilk iki aşaması — her meslekte aynı zemin. */
const ortakTemel = (ornek: string) => ({
  title: "Yapay zekâ okuryazarlığı",
  summary: "Aracın ne olduğunu ve ne olmadığını bilmek.",
  topics: [
    "Üretken yapay zekâ ve LLM nedir, nasıl çalışır",
    "Neyi iyi, neyi kötü yapar; halüsinasyon",
    "Sohbet asistanları: Claude, ChatGPT, Gemini, Copilot",
    "İyi istem (prompt) yazmanın temelleri: rol, bağlam, örnek, çıktı biçimi",
    `İlk deneme: ${ornek}`,
  ],
  resources: [A.aiFluency, A.elements, A.promptGuideTr],
});

const ortakGuvenlik = (ozel: string[]) => ({
  title: "Güvenli ve sorumlu kullanım",
  summary: "Araçtan önce sınırlar: gizlilik, doğrulama, sorumluluk.",
  topics: [
    "Kişisel ve gizli veriyi araca vermemek (KVKK)",
    "Her çıktıyı doğrulamak: kaynak, sayı, atıf",
    "Kullanımı beyan etmek ve şeffaflık",
    "Kurumsal hesap ile kişisel hesap farkı, veri saklama ayarları",
    ...ozel,
  ],
  resources: [A.kvkk],
});

export const yzKullanimRoadmaps: Roadmap[] = [
  // ─────────────────────── LLM nasıl öğrenilir ──────────────────────
  {
    slug: "llm-ogrenme",
    title: "Yapay Zekâ ve LLM Nasıl Öğrenilir",
    summary: "Kullanıcıdan uzmana: LLM'ler nasıl çalışır, nasıl iyi kullanılır, nasıl derinleşilir.",
    description:
      "Yapay zekâyı ve büyük dil modellerini (LLM) sıfırdan öğrenmek isteyen herkes için sıralı bir yol: önce bilinçli kullanıcı olmak, sonra istem yazmak, modelin içini anlamak, araçlar ve ajanlarla çalışmak, kendi verinizle kullanmak ve değerlendirmek. İlk üç aşama kod gerektirmez.",
    icon: "Sparkles",
    category: "veri-yz",
    level: "Başlangıç",
    duration: "2-4 ay",
    roles: ["Her meslekten bilinçli kullanıcı", "Öğrenci", "Ürün yöneticisi", "Geliştirici adayı"],
    related: ["claude-skills", "yapay-zeka-muhendisligi", "yapay-zeka-makine-ogrenmesi", "akademisyenler-icin-yapay-zeka"],
    tools: ["Claude / ChatGPT / Gemini", "NotebookLM", "Ollama", "Python (isteğe bağlı)", "Hugging Face"],
    siteCourses: [{ slug: "uretken-yapay-zekalar", title: "Üretken Yapay Zekâlar" }],
    stages: [
      {
        title: "Büyük resim",
        summary: "Yapay zekâ, makine öğrenmesi, derin öğrenme ve LLM arasındaki ilişki.",
        topics: ["Yapay zekâ → makine öğrenmesi → derin öğrenme → üretken YZ", "Model, eğitim, çıkarım (inference) kavramları", "LLM nedir: sıradaki parçayı tahmin eden model", "Model aileleri ve aralarındaki farklar", "Neler mümkün, neler abartı"],
        resources: [A.elements, A.aiForEveryone, A.karpathyIntro],
      },
      {
        title: "Bilinçli kullanıcı olmak",
        summary: "Sohbet asistanını her gün işe yarar biçimde kullanmak.",
        topics: ["Bağlam vermek: kim, ne için, hangi biçimde", "Dosya, görsel ve tablo ile çalışmak", "Web araması ve kaynak gösteren yanıtlar", "Halüsinasyonu fark etmek ve doğrulamak", "Gizlilik: neyi paylaşmamalı", "Uzun işlerde projeler ve hafıza özellikleri"],
        project: "Kendi işinizden üç tekrarlayan görevi seçip her biri için yeniden kullanılabilir bir istem yazmak.",
        resources: [A.aiFluency, A.googleAiEssentials],
      },
      {
        title: "İstem (prompt) yazımı",
        summary: "Modelden tutarlı ve denetlenebilir çıktı almak.",
        topics: ["Açık talimat ve başarı ölçütü", "Örnekle yönlendirme (few-shot)", "Rol ve sistem istemi", "Adım adım düşündürme", "Çıktı biçimini sabitlemek (tablo, JSON)", "Uzun belgeyle çalışma ve alıntı isteme", "İstemleri sürümlemek ve karşılaştırmak"],
        project: "Aynı görev için üç farklı istem yazıp çıktıları bir ölçüt listesine göre puanlamak.",
        resources: [A.promptGuideTr, A.claudePrompting, A.promptTutorial, A.learnPrompting],
      },
      {
        title: "Modelin içi",
        summary: "Kara kutuyu aralamak: token'dan transformer'a.",
        topics: ["Token ve tokenizasyon", "Gömme (embedding) vektörleri", "Dikkat (attention) mekanizması ve transformer", "Bağlam penceresi", "Ön eğitim, ince ayar, hizalama", "Sıcaklık ve örnekleme", "Akıl yürütme (thinking) kipleri"],
        resources: [A.b3b1, A.illustratedTransformer, A.attention],
      },
      {
        title: "Araçlar, ajanlar ve kendi veriniz",
        summary: "Modeli sohbetten çıkarıp iş yaptırmak.",
        topics: ["Araç kullanımı (tool use): modelin eylem yapması", "Ajan nedir, ne zaman gerekir", "MCP ile dış sistemlere bağlanmak", "Skill'ler: ajana uzmanlık paketlemek", "RAG: modeli kendi belgelerinizle beslemek", "Kod yazan ajanlar (Claude Code vb.)", "Yerelde açık model çalıştırmak"],
        project: "Kendi ders notlarınız ya da kurum belgelerinizle kaynak göstererek yanıt veren bir asistan (NotebookLM ya da basit bir RAG).",
        resources: [A.buildingAgents, A.mcp, A.ollama, R.hfLearn],
      },
      {
        title: "Değerlendirme, güvenlik ve etik",
        summary: "\"İşe yarıyor mu?\" sorusunu ölçerek yanıtlamak.",
        topics: ["Değerlendirme seti (eval) kurmak", "Yanlılık ve adalet", "Prompt injection ve veri sızıntısı", "Telif ve kişisel veri (KVKK)", "Maliyet ve gecikme", "İnsan denetiminin yeri"],
        resources: [A.owaspLlm, A.kvkk],
      },
      {
        title: "Derinleşmek (kod ile)",
        summary: "Kullanıcılıktan mühendisliğe geçmek isteyenler için.",
        topics: ["Python ve API ile model çağırmak", "Sıfırdan küçük bir dil modeli yazmak", "Hugging Face ekosistemi", "LoRA ile ince ayar", "Makale okuma alışkanlığı", "Sonraki harita: Yapay Zekâ Mühendisliği"],
        project: "Karpathy'nin serisini izleyerek karakter düzeyinde küçük bir dil modeli eğitmek.",
        resources: [R.karpathy, A.llmsFromScratch, A.genAiBeginners, A.cs224n],
      },
    ],
    resources: [A.aiFluency, A.elements, A.promptGuideTr, A.claudePrompting, A.b3b1, A.karpathyIntro, A.anthropicAcademy, R.hfLearn, R.dlaiShort, R.globalAiHub, R.btk],
    certifications: [],
    keywords: ["yapay zeka nasıl öğrenilir", "llm nasıl öğrenilir", "prompt mühendisliği öğrenme", "üretken yapay zeka yol haritası", "chatgpt claude nasıl kullanılır"],
  },

  // ───────────────────────── Claude Skills ──────────────────────────
  {
    slug: "claude-skills",
    title: "Claude Skills: Mantığı ve Yazımı",
    summary: "Bir işi bir kez tarif edip her seferinde aynı titizlikle yaptırmak: SKILL.md nasıl yazılır.",
    description:
      "Agent Skills, Claude'a alan uzmanlığı kazandıran klasörlerdir: bir SKILL.md dosyası, isteğe bağlı betikler ve başvuru belgeleri. Bu harita skill mantığını (kademeli yükleme), iyi bir SKILL.md yazmayı, betik ve kaynak eklemeyi, test etmeyi ve ekiple paylaşmayı adım adım anlatıyor.",
    icon: "Puzzle",
    category: "veri-yz",
    level: "Orta",
    duration: "2-4 hafta",
    roles: ["Yapay zekâ ile çalışan uzman", "Geliştirici", "Akademisyen", "Ekip lideri"],
    prerequisites: temel,
    related: ["yapay-zeka-muhendisligi", "akademisyenler-icin-yapay-zeka", "llm-ogrenme"],
    tools: ["Claude (claude.ai)", "Claude Code", "SKILL.md (Markdown + YAML)", "Python / Bash betikleri", "Git"],
    stages: [
      {
        title: "Skill nedir, ne değildir",
        summary: "İstem, proje talimatı, MCP ve skill arasındaki fark.",
        topics: ["Skill: talimat + betik + kaynak içeren klasör", "Tek seferlik istem ile yeniden kullanılabilir skill farkı", "Skill ile MCP farkı: bilgi/yöntem ile bağlantı", "Hazır skill'ler (Word, Excel, PowerPoint, PDF)", "Skill'lerin çalıştığı yerler: claude.ai, Claude Code, API", "Ne zaman skill yazmaya değer: tekrarlanan, kuralları belli işler"],
        resources: [A.skillsOverview, A.skillsBlog],
      },
      {
        title: "Kademeli yükleme mantığı",
        summary: "Skill'lerin bağlamı doldurmadan nasıl ölçeklendiği.",
        topics: ["1. kademe: ad ve açıklama her zaman yüklü (skill başına ~100 token)", "2. kademe: SKILL.md gövdesi yalnız tetiklenince okunur", "3. kademe: ek dosyalar ve betikler gerektiğinde açılır", "Betik çalışır, bağlama yalnız çıktısı girer", "Açıklamanın tetikleyici olarak rolü", "Bağlam penceresi neden ortak ve kıt bir kaynak"],
        resources: [A.skillsOverview],
      },
      {
        title: "İlk SKILL.md",
        summary: "Üst bilgi ve gövde: en küçük çalışan skill.",
        topics: ["Klasör yapısı: skill-adi/SKILL.md", "YAML üst bilgisi: name ve description", "Açıklama iki şeyi söyler: ne yapar, ne zaman kullanılır", "Gövde: adımlar, kurallar, örnek girdi-çıktı", "Kısa yazmak: Claude'un zaten bildiğini anlatmamak", "Skill'i kurmak ve tetiklendiğini doğrulamak"],
        project: "Sık yaptığınız bir iş için (ör. toplantı notunu tutanak biçimine çevirme) tek dosyalık bir skill.",
        resources: [A.skillsQuickstart, A.skillsRepo],
      },
      {
        title: "İyi talimat yazmak",
        summary: "Skill'in kalitesini belirleyen yazım kararları.",
        topics: ["Serbestlik derecesi: ne zaman kesin adım, ne zaman genel yön", "İş akışları ve denetim listeleri", "Geri besleme döngüsü: yap → doğrula → düzelt", "Şablon ve örnek kalıpları", "Tutarlı terim kullanımı", "Zamana bağlı bilgiden kaçınmak", "Açıklamayı üçüncü kişiyle ve tetikleyici kelimelerle yazmak"],
        resources: [A.skillsBest],
      },
      {
        title: "Betikler ve başvuru dosyaları",
        summary: "Talimatın yetmediği yerde kod ve belge.",
        topics: ["Belirlenimci işler için betik (Python / Bash)", "Uzun içeriği ayrı dosyalara bölmek", "Başvuruları tek seviye derinlikte tutmak", "Uzun dosyalara içindekiler eklemek", "Betikte hata mesajlarını açık yazmak", "Bağımlılıkları ve çalışma ortamını belirtmek"],
        project: "Bir PDF ya da Excel dosyasını doğrulayan betiği ve ayrı bir BASVURU.md dosyası olan çok dosyalı skill.",
        resources: [A.skillsCookbook, A.skillsRepo],
      },
      {
        title: "Test, sürümleme ve paylaşım",
        summary: "Skill'i ekibin güvenebileceği hâle getirmek.",
        topics: ["Önce değerlendirme senaryosu, sonra skill", "Tetiklenmesi gereken ve gerekmeyen örnekler", "Kullanacağınız her modelde denemek", "Git ile sürümleme", "Claude Code'da proje ve kişisel skill klasörleri", "Güvenlik: yalnız güvendiğiniz kaynaktan skill kurmak", "Skill'i gözlemleyerek yinelemek"],
        project: "Ekibinizin ortak kullandığı bir skill deposu: en az üç skill, her biri için test senaryoları.",
        resources: [A.claudeCodeSkills, A.skillsBest],
      },
    ],
    resources: [A.skillsOverview, A.skillsBest, A.skillsQuickstart, A.skillsBlog, A.skillsRepo, A.skillsCookbook, A.claudeCodeSkills, A.anthropicAcademy, A.buildingAgents],
    certifications: [],
    keywords: ["claude skills nasıl yazılır", "skill.md", "agent skills", "claude skill mantığı", "yapay zeka ajanı skill"],
  },

  // ───────────────────────── Akademisyenler ─────────────────────────
  {
    slug: "akademisyenler-icin-yapay-zeka",
    title: "Akademisyenler için Yapay Zekâ",
    summary: "Literatür taramadan hakem yanıtına: akademik işin hangi kısmı devredilir, hangisi edilmez.",
    description:
      "Akademisyenler ve lisansüstü öğrenciler için yapay zekâ yol haritası: literatür tarama, okuma ve not çıkarma, veri analizi, yazım ve dil düzeltme, ders hazırlığı ve ölçme, hakemlik süreçleri. Her aşamada yayın etiği ve beyan kuralları birlikte ele alınıyor.",
    icon: "GraduationCap",
    category: "sektorel",
    level: "Başlangıç",
    duration: "1-2 ay",
    roles: ["Öğretim elemanı", "Araştırmacı", "Yüksek lisans / doktora öğrencisi"],
    related: ["llm-ogrenme", "claude-skills", "ogretmenler-icin-yapay-zeka", "veri-bilimi"],
    tools: ["Claude / ChatGPT / Gemini", "NotebookLM", "Elicit / Consensus", "Semantic Scholar", "Zotero", "Python / R"],
    stages: [
      ortakTemel("bir makalenizin özetini üç farklı okuyucu kitlesi için yeniden yazdırmak"),
      ortakGuvenlik([
        "Yapay zekâ yazar olamaz: sorumluluk yazardadır",
        "Dergi ve kurum politikalarını okumak; kullanımı yöntem/teşekkür bölümünde beyan etmek",
        "Uydurma kaynak riski: her atfı asıl kaynaktan doğrulamak",
        "Hakemlik yaptığınız makaleyi araca yüklememek (gizlilik)",
        "Öğrenci verisi ve sınav kâğıtlarında gizlilik",
      ]),
      {
        title: "Literatür tarama ve okuma",
        summary: "Daha hızlı bulmak, daha dikkatli okumak.",
        topics: ["Anlamsal arama araçlarıyla kaynak bulmak", "Atıf ağlarıyla ilgili çalışmaları keşfetmek", "Makaleyi araca yükleyip sayfa göstererek soru sormak", "Kanıt tablosu çıkarmak (yöntem, örneklem, bulgu)", "Sistematik derlemede tarama ve eleme desteği", "Kaynak yöneticisiyle (Zotero) birlikte çalışmak"],
        project: "Kendi alanınızda 20 makalelik bir kanıt tablosu; her satırı asıl metinden doğrulanmış.",
        resources: [A.semanticScholar, A.elicit, A.consensus, A.researchRabbit, A.connectedPapers, A.notebookLm, A.zotero],
      },
      {
        title: "Analiz ve yazım",
        summary: "Düşünmeyi değil, angaryayı devretmek.",
        topics: ["Analiz kodu yazdırmak ve açıklatmak (Python / R)", "İstatistik seçiminde ikinci görüş almak, kararı kendiniz vermek", "Taslağı siz yazın, araç dil ve akışı düzeltsin", "Türkçe-İngilizce akademik çeviri ve terim tutarlılığı", "Hakem gözüyle ön inceleme yaptırmak", "Hakem yanıt mektubu taslağı", "Şekil ve tablo başlıkları, özet, anahtar kelimeler"],
        project: "Bir makale taslağınızı araca \"sert hakem\" rolüyle inceletip itirazları sınıflandırmak ve metni düzeltmek.",
        resources: [A.claudePrompting, A.occSunum],
      },
      {
        title: "Ders, ölçme ve danışmanlık",
        summary: "Öğretim yükünü hafifletmek.",
        topics: ["Ders planı, öğrenme çıktıları ve haftalık akış", "Soru bankası ve dereceli puanlama anahtarı (rubrik)", "Sunum ve örnek olay hazırlama", "Öğrenci ödevlerinde yapay zekâ politikası yazmak", "Yapay zekâya dayanıklı ödev tasarımı", "Tez danışmanlığında geri bildirim taslakları"],
        project: "Bir dersiniz için yapay zekâ kullanım politikası ve buna uygun yeniden tasarlanmış bir ödev.",
        resources: [A.unescoGenAi, A.khanAi],
      },
      {
        title: "Kendi iş akışınızı kurmak",
        summary: "Tek seferlik denemeden kalıcı sisteme.",
        topics: ["Tekrarlanan işler için istem kütüphanesi", "Proje alanları ve dosya düzeni", "Skill yazmak: makale değerlendirme, biçim denetimi", "Proje başvurusu (TÜBİTAK, BAP) taslak akışı", "Araştırma grubunda ortak kurallar", "Neyi asla devretmeyeceğinizi yazılı hâle getirmek"],
        project: "Hedef derginin yazım kurallarını denetleyen bir skill ya da denetim listesi istemi.",
        resources: [A.skillsOverview, A.cope, A.icmje, A.yok],
      },
    ],
    resources: [A.occSunum, A.aiFluency, A.promptGuideTr, A.semanticScholar, A.elicit, A.consensus, A.notebookLm, A.zotero, A.cope, A.icmje, A.unescoGenAi, A.yok],
    certifications: [],
    keywords: ["akademisyenler için yapay zeka", "akademik yazımda yapay zeka", "literatür taramada yapay zeka", "yapay zeka yayın etiği", "tez yazımında yapay zeka"],
  },

  // ─────────────────────────── Öğretmenler ──────────────────────────
  {
    slug: "ogretmenler-icin-yapay-zeka",
    title: "Öğretmenler için Yapay Zekâ",
    summary: "Ders planından ölçmeye: sınıfta ve hazırlıkta yapay zekâyı güvenle kullanmak.",
    description:
      "Okul öncesinden liseye öğretmenler için: ders planı ve etkinlik üretimi, farklılaştırılmış öğretim, ölçme-değerlendirme, veli iletişimi ve öğrencilere yapay zekâ okuryazarlığı kazandırma.",
    icon: "BookOpen",
    category: "sektorel",
    level: "Başlangıç",
    duration: "3-6 hafta",
    roles: ["Öğretmen", "Okul yöneticisi", "Rehber öğretmen", "Eğitim teknoloğu"],
    related: ["llm-ogrenme", "akademisyenler-icin-yapay-zeka"],
    tools: ["Claude / ChatGPT / Gemini", "NotebookLM", "Canva", "Sunum ve form araçları"],
    stages: [
      ortakTemel("bir kazanım için üç farklı seviyede etkinlik ürettirmek"),
      ortakGuvenlik([
        "Öğrenci adı, notu ve fotoğrafını araca yüklememek",
        "Yaş sınırları ve okul politikası",
        "Üretilen içeriği müfredat ve yaş düzeyine göre denetlemek",
      ]),
      {
        title: "Ders hazırlığı",
        summary: "Hazırlık süresini kısaltmak.",
        topics: ["Kazanımdan ders planı çıkarmak", "Etkinlik, çalışma kâğıdı ve örnek üretmek", "Farklılaştırma: aynı konuyu üç seviyede anlatmak", "Özel gereksinimli öğrenciler için uyarlama", "Görsel ve sunum hazırlamak", "Disiplinler arası proje fikirleri"],
        project: "Bir ünite için haftalık plan, üç seviyeli çalışma kâğıdı ve sunum.",
        resources: [A.googleEducators, A.khanAi, A.canvaSchool],
      },
      {
        title: "Ölçme ve geri bildirim",
        summary: "Adil ve hızlı değerlendirme.",
        topics: ["Soru yazımı ve çeldirici üretimi", "Dereceli puanlama anahtarı (rubrik)", "Yazılı ödevlere geri bildirim taslağı", "Sonuçlardan kazanım eksiklerini çıkarmak", "Nihai notu öğretmen verir: insan denetimi"],
        project: "Bir yazılı için rubrik ve anonimleştirilmiş üç ödeve geri bildirim.",
      },
      {
        title: "Sınıfta yapay zekâ okuryazarlığı",
        summary: "Öğrenciye aracı değil, aracı sorgulamayı öğretmek.",
        topics: ["Yapay zekâ nasıl çalışır: yaşa uygun anlatım", "Doğrulama ve kaynak sorgulama etkinlikleri", "Kopya yerine öğrenme aracı olarak kullanım", "Sınıf içi yapay zekâ kuralları", "Veli bilgilendirmesi"],
        project: "Öğrencilerle bir \"yapay zekâ yanılıyor mu?\" doğrulama etkinliği.",
        resources: [A.unescoTeachers, A.elements],
      },
      {
        title: "Okul düzeyinde yaygınlaştırma",
        summary: "Bireysel kullanımdan ortak uygulamaya.",
        topics: ["Zümre içi istem ve materyal paylaşımı", "Okul yapay zekâ politikası", "Hizmet içi eğitim planı", "İdari işler: tutanak, yazışma, duyuru taslakları"],
        resources: [A.oba, A.unescoGenAi],
      },
    ],
    resources: [A.aiFluency, A.googleEducators, A.khanAi, A.unescoTeachers, A.unescoGenAi, A.oba, A.promptGuideTr, A.elements],
    certifications: [],
    keywords: ["öğretmenler için yapay zeka", "eğitimde yapay zeka", "ders planı yapay zeka", "sınıfta chatgpt", "yapay zeka okuryazarlığı"],
  },

  // ───────────────────────────── Sağlık ─────────────────────────────
  {
    slug: "saglik-calisanlari-icin-yapay-zeka",
    title: "Sağlık Çalışanları için Yapay Zekâ",
    summary: "Klinik karar hekimde kalır; yapay zekâ okuma, yazma ve öğrenme yükünü azaltır.",
    description:
      "Hekim, hemşire, eczacı ve sağlık yöneticileri için: tıbbi literatürü taramak, hasta bilgilendirme metni ve epikriz taslağı hazırlamak, eğitim ve araştırmada kullanmak. Hasta verisi gizliliği ve klinik sorumluluk her aşamanın merkezinde.",
    icon: "HeartPulse",
    category: "sektorel",
    level: "Başlangıç",
    duration: "1-2 ay",
    roles: ["Hekim", "Hemşire", "Eczacı", "Sağlık yöneticisi", "Tıp öğrencisi"],
    related: ["llm-ogrenme", "akademisyenler-icin-yapay-zeka", "veri-bilimi"],
    tools: ["Claude / ChatGPT / Gemini (kurumsal)", "PubMed", "NotebookLM", "Elicit", "Python / R (araştırma için)"],
    stages: [
      ortakTemel("bir kılavuz özetini hasta diline çevirtmek"),
      ortakGuvenlik([
        "Hasta verisi özel nitelikli kişisel veridir: kimliksizleştirmeden araca girmemek",
        "Araç tıbbi cihaz değildir: tanı ve tedavi kararı hekimindir",
        "İlaç dozu ve etkileşimini her zaman resmî kaynaktan doğrulamak",
        "Kurumun izin verdiği araçları kullanmak",
      ]),
      {
        title: "Literatür ve sürekli eğitim",
        summary: "Güncel kalmak için daha az zaman harcamak.",
        topics: ["PubMed aramasını istemle kurmak (MeSH, PICO)", "Makale ve kılavuz özetleme, kanıt düzeyi sorgulama", "Vaka temelli kendini sınama soruları", "Uzmanlık ve sınav hazırlığı", "Konferans ve sunum hazırlığı"],
        project: "Bir klinik soru için PICO ile arama, beş makalelik kanıt özeti ve kaynak doğrulaması.",
        resources: [A.pubmed, A.elicit, A.notebookLm],
      },
      {
        title: "Yazım ve iletişim",
        summary: "Dokümantasyon yükünü hafifletmek.",
        topics: ["Hasta bilgilendirme ve onam metinlerini sadeleştirmek", "Kimliksiz notlardan epikriz / rapor taslağı", "Çeviri ve tıbbi terim tutarlılığı", "Eğitim materyali ve broşür", "Her metni imzalamadan önce satır satır okumak"],
        project: "Sık kullanılan bir işlem için okunabilirlik düzeyi düşürülmüş hasta bilgilendirme metni.",
      },
      {
        title: "Klinik yapay zekâyı değerlendirmek",
        summary: "Satıcı sunumunu eleştirel okuyabilmek.",
        topics: ["Duyarlılık, özgüllük, AUC ve klinik fayda", "Dış doğrulama ve veri kayması", "Yanlılık ve hasta grupları arası fark", "Düzenleyici çerçeve ve tıbbi cihaz yazılımı", "İş akışına yerleştirme ve otomasyon yanlılığı"],
        resources: [A.whoLmm, A.aiHealthcare, A.aiMedicine, A.nejmAi],
      },
      {
        title: "Araştırma ve kurum içi kullanım",
        summary: "Bireysel denemeden kurumsal uygulamaya.",
        topics: ["Etik kurul ve veri paylaşım koşulları", "Araştırma verisi analizi (Python / R)", "Bölüm içi kullanım kuralları", "Olay bildirimi: araç yanıldığında ne yapılır"],
        resources: [A.icmje, A.cope],
      },
    ],
    resources: [A.aiFluency, A.whoLmm, A.pubmed, A.aiHealthcare, A.aiMedicine, A.nejmAi, A.kvkk, A.promptGuideTr],
    certifications: [],
    keywords: ["sağlıkta yapay zeka", "hekimler için yapay zeka", "tıpta chatgpt", "klinik yapay zeka", "hemşireler için yapay zeka"],
  },

  // ───────────────────────────── Hukuk ──────────────────────────────
  {
    slug: "hukukcular-icin-yapay-zeka",
    title: "Hukukçular için Yapay Zekâ",
    summary: "Araştırma ve taslakta hız; uydurma içtihada karşı sıfır tolerans.",
    description:
      "Avukat, hâkim-savcı adayı, hukuk müşaviri ve hukuk öğrencileri için: mevzuat ve içtihat araştırması, sözleşme inceleme, dilekçe ve görüş taslağı, müvekkil iletişimi. Meslek sırrı, doğrulama yükümlülüğü ve yapay zekâ mevzuatı birlikte ele alınıyor.",
    icon: "Scale",
    category: "sektorel",
    level: "Başlangıç",
    duration: "1-2 ay",
    roles: ["Avukat", "Hukuk müşaviri", "Stajyer avukat", "Hukuk öğrencisi", "Uyum uzmanı"],
    related: ["llm-ogrenme", "bilgi-guvenligi-yonetimi", "akademisyenler-icin-yapay-zeka"],
    tools: ["Claude / ChatGPT / Gemini (kurumsal)", "Mevzuat ve içtihat veritabanları", "NotebookLM", "Belge karşılaştırma araçları"],
    siteCourses: [{ slug: "siber-guvenlik-ve-bilisim-hukuku", title: "Siber Güvenlik ve Bilişim Hukuku" }],
    stages: [
      ortakTemel("uzun bir sözleşme maddesini sade Türkçeyle özetletmek"),
      ortakGuvenlik([
        "Meslek sırrı: müvekkil bilgisini kimliksizleştirmeden araca girmemek",
        "Uydurma karar ve madde riski: her atfı resmî kaynaktan teyit etmek",
        "Dilekçenin sorumluluğu imzalayandadır",
        "Müvekkile yapay zekâ kullanımını açıklamak",
      ]),
      {
        title: "Araştırma",
        summary: "Daha hızlı bulmak, mutlaka doğrulamak.",
        topics: ["Hukuki soruyu alt sorulara bölmek", "Mevzuat metnini yükleyip madde göstererek sormak", "İçtihat özetleme ve karşılaştırma", "Karşı argüman ürettirmek", "Mehaz ve karşılaştırmalı hukuk taraması"],
        project: "Bir uyuşmazlık için araştırma notu; her atıf resmî kaynaktan doğrulanmış.",
        resources: [A.mevzuat, A.notebookLm],
      },
      {
        title: "Belge inceleme ve taslak",
        summary: "Okuma ve yazma yükünü azaltmak.",
        topics: ["Sözleşmede risk ve eksik madde taraması", "İki sürümü karşılaştırma", "Dilekçe ve ihtarname iskeleti", "Hukuki görüş taslağı", "Müvekkil için sade dilli özet", "Çeviri ve terim tutarlılığı"],
        project: "Bir sözleşme türü için denetim listesi istemi ve örnek inceleme raporu.",
        resources: [A.claudePrompting],
      },
      {
        title: "Yapay zekâ hukuku",
        summary: "Müvekkiller bu soruları soracak.",
        topics: ["AB Yapay Zekâ Yasası ve risk sınıfları", "KVKK ve otomatik karar verme", "Telif ve üretken yapay zekâ", "Sorumluluk: hata kimin", "Sözleşmelerde yapay zekâ hükümleri"],
        resources: [A.euAiAct, A.coeAi, A.aiLaw, A.kvkk],
      },
      {
        title: "Büro düzeyinde kullanım",
        summary: "Kişisel denemeden büro politikasına.",
        topics: ["Büro yapay zekâ politikası ve izinli araç listesi", "Şablon ve istem kütüphanesi", "Skill yazmak: sözleşme inceleme, dilekçe biçimi", "Kalite kontrol: ikinci göz kuralı"],
        resources: [A.skillsOverview],
      },
    ],
    resources: [A.aiFluency, A.mevzuat, A.euAiAct, A.coeAi, A.aiLaw, A.kvkk, A.promptGuideTr],
    certifications: [],
    keywords: ["hukukta yapay zeka", "avukatlar için yapay zeka", "sözleşme inceleme yapay zeka", "ab yapay zeka yasası", "hukuk chatgpt"],
  },

  // ─────────────────────── Finans ve muhasebe ───────────────────────
  {
    slug: "finans-muhasebe-icin-yapay-zeka",
    title: "Finans ve Muhasebe için Yapay Zekâ",
    summary: "Tablo, rapor ve mutabakat işlerinde hız; her rakamda doğrulama.",
    description:
      "Muhasebeci, mali müşavir, finans uzmanı ve denetçiler için: Excel ve veri işlerini hızlandırmak, rapor ve yorum yazmak, mevzuat takibi, bütçe ve tahmin çalışmaları. Sayısal doğruluk ve mali veri gizliliği öncelik.",
    icon: "Landmark",
    category: "sektorel",
    level: "Başlangıç",
    duration: "1-2 ay",
    roles: ["Mali müşavir", "Muhasebe uzmanı", "Finans analisti", "İç denetçi", "Bütçe uzmanı"],
    related: ["llm-ogrenme", "veri-analisti", "sql", "python"],
    tools: ["Claude / ChatGPT / Copilot (kurumsal)", "Excel", "Power BI", "Python (pandas)", "SQL"],
    stages: [
      ortakTemel("bir mizanı düz yazıyla yorumlatmak"),
      ortakGuvenlik([
        "Mali veri ve müşteri bilgisini kimliksizleştirmek",
        "Model hesap makinesi değildir: toplamları ve oranları kendiniz doğrulayın",
        "Mevzuat yorumunda resmî metne dönmek",
        "Yatırım tavsiyesi niteliğindeki çıktılara mesafe",
      ]),
      {
        title: "Excel ve veri işleri",
        summary: "Formül aramak yerine tarif etmek.",
        topics: ["Formül yazdırmak ve açıklatmak", "Veri temizleme ve biçim dönüştürme", "Makro / betik taslağı", "Pivot ve özet tablo tasarımı", "Hata ayıklama: \"bu formül neden yanlış?\""],
        project: "Dağınık bir banka ekstresini temizleyip kategorilere ayıran çalışma kitabı.",
        resources: [R.powerBi],
      },
      {
        title: "Rapor ve yorum",
        summary: "Rakamı anlatıya çevirmek.",
        topics: ["Aylık yönetim raporu taslağı", "Sapma analizi yorumu", "Sunum ve yönetici özeti", "Denetim bulgusu yazımı", "İngilizce raporlama ve çeviri"],
        project: "Bütçe-fiili karşılaştırmasından bir sayfalık yönetici özeti.",
      },
      {
        title: "Analiz ve otomasyon",
        summary: "Tekrarlanan işleri koda dökmek.",
        topics: ["SQL ile muhasebe verisi sorgulama", "Python (pandas) ile mutabakat", "Tahmin ve senaryo analizi", "Fatura ve belge verisi çıkarma", "Aykırı işlem (anomali) taraması"],
        project: "İki sistemin kayıtlarını eşleştirip farkları listeleyen mutabakat betiği.",
        resources: [A.pandasStart, R.sqlBolt, R.kaggleLearn],
      },
      {
        title: "Mevzuat ve kurumsal kullanım",
        summary: "Güvenilir bir düzen kurmak.",
        topics: ["Mevzuat değişikliği özeti ve doğrulaması", "İç kontrol: yapay zekâ çıktısında onay adımı", "İstem ve şablon kütüphanesi", "Denetim izi: ne, hangi araçla üretildi"],
        resources: [A.mevzuat, A.googleAiEssentials],
      },
    ],
    resources: [A.aiFluency, A.googleAiEssentials, R.powerBi, A.pandasStart, R.sqlBolt, A.kvkk, A.promptGuideTr],
    certifications: [],
    keywords: ["muhasebede yapay zeka", "finansta yapay zeka", "excel yapay zeka", "mali müşavir chatgpt", "finansal raporlama yapay zeka"],
  },

  // ─────────────────────── Pazarlama ve içerik ──────────────────────
  {
    slug: "pazarlama-icerik-icin-yapay-zeka",
    title: "Pazarlama ve İçerik için Yapay Zekâ",
    summary: "Fikirden yayına: marka sesini kaybetmeden içerik üretimini hızlandırmak.",
    description:
      "Pazarlama uzmanları, sosyal medya yöneticileri ve içerik üreticileri için: araştırma ve fikir, metin ve görsel üretimi, SEO ve yapay zekâ aramaları (GEO), kampanya analizi ve otomasyon.",
    icon: "Megaphone",
    category: "sektorel",
    level: "Başlangıç",
    duration: "3-6 hafta",
    roles: ["Pazarlama uzmanı", "Sosyal medya yöneticisi", "İçerik üreticisi", "Metin yazarı", "Marka yöneticisi"],
    related: ["llm-ogrenme", "ui-ux-tasarim", "veri-analisti", "kobi-girisimciler-icin-yapay-zeka"],
    tools: ["Claude / ChatGPT / Gemini", "Canva", "Görsel üretim araçları", "Google Analytics", "Otomasyon (Zapier / n8n)"],
    stages: [
      ortakTemel("bir ürün için beş farklı tonda tanıtım cümlesi yazdırmak"),
      ortakGuvenlik([
        "Telif ve marka hakları: görsel ve metinde benzerlik riski",
        "Yanıltıcı reklam ve tüketici mevzuatı",
        "Müşteri listesini araca yüklememek",
        "Yapay zekâ üretimi içeriği platform kurallarına göre etiketlemek",
      ]),
      {
        title: "Araştırma ve strateji",
        summary: "Üretmeden önce kimi hedeflediğinizi netleştirmek.",
        topics: ["Hedef kitle ve persona taslağı", "Rakip ve pazar özeti", "Müşteri yorumlarından içgörü çıkarmak", "İçerik takvimi", "Marka sesi rehberi yazmak"],
        project: "Bir marka için ses rehberi ve aylık içerik takvimi.",
        resources: [A.hubspot],
      },
      {
        title: "İçerik üretimi",
        summary: "Taslağı araç çıkarır, son hâli siz verirsiniz.",
        topics: ["Blog, bülten ve sosyal medya metinleri", "Bir içeriği farklı kanallara uyarlamak", "Görsel üretimi ve düzenleme", "Kısa video senaryosu", "A/B testi için varyasyonlar", "Editör denetimi: doğruluk ve ton"],
        project: "Tek bir blog yazısından beş kanala uyarlanmış içerik seti.",
        resources: [A.canvaSchool, A.claudePrompting],
      },
      {
        title: "Görünürlük: SEO ve yapay zekâ aramaları",
        summary: "Hem arama motorunda hem yapay zekâ yanıtlarında yer almak.",
        topics: ["Anahtar kelime ve arama niyeti", "Yapılandırılmış veri ve sayfa içi düzen", "Yapay zekâ yanıtlarında kaynak gösterilmek (GEO)", "Özgün ve uzmanlık gösteren içerik", "Performans ölçümü"],
        resources: [A.skillshop],
      },
      {
        title: "Analiz ve otomasyon",
        summary: "Ölçmek ve tekrarlanan işleri devretmek.",
        topics: ["Kampanya verisini yorumlatmak", "Rapor taslağı ve yönetici özeti", "Müşteri mesajlarına yanıt taslakları", "Zapier / n8n ile iş akışı", "Marka sesi için skill ya da özel talimat"],
        project: "Haftalık performans raporunu veriden otomatik taslaklayan iş akışı.",
        resources: [A.zapierLearn, A.n8n],
      },
    ],
    resources: [A.aiFluency, A.googleAiEssentials, A.hubspot, A.skillshop, A.canvaSchool, A.zapierLearn, A.promptGuideTr],
    certifications: [],
    keywords: ["pazarlamada yapay zeka", "içerik üretiminde yapay zeka", "sosyal medya yapay zeka", "geo yapay zeka arama", "metin yazarlığı chatgpt"],
  },

  // ──────────────────────── KOBİ ve girişimci ───────────────────────
  {
    slug: "kobi-girisimciler-icin-yapay-zeka",
    title: "KOBİ ve Girişimciler için Yapay Zekâ",
    summary: "Küçük ekiple büyük iş: müşteri hizmeti, teklif, muhasebe ve otomasyonda yapay zekâ.",
    description:
      "Küçük işletme sahipleri ve girişimciler için: günlük yazışma ve teklif hazırlama, müşteri hizmeti, pazarlama, basit otomasyonlar ve fikri hızlıca ürüne dönüştürme. Bütçe dostu araçlar ve kademeli geçiş.",
    icon: "Store",
    category: "sektorel",
    level: "Başlangıç",
    duration: "3-6 hafta",
    roles: ["İşletme sahibi", "Girişimci", "Serbest çalışan", "Operasyon sorumlusu"],
    related: ["llm-ogrenme", "pazarlama-icerik-icin-yapay-zeka", "finans-muhasebe-icin-yapay-zeka", "claude-skills"],
    tools: ["Claude / ChatGPT / Gemini", "E-tablo", "Zapier / n8n", "Canva", "Kodsuz / az kodlu araçlar"],
    stages: [
      ortakTemel("bir müşteri e-postasına üç farklı tonda yanıt yazdırmak"),
      ortakGuvenlik([
        "Müşteri verisi ve ticari sırlar",
        "Ücretsiz araçların veri kullanım koşullarını okumak",
        "Müşteriye otomatik yanıtta insan devri",
      ]),
      {
        title: "Günlük işler",
        summary: "Her gün zaman kazandıran kullanım.",
        topics: ["E-posta, teklif ve sözleşme taslağı", "Toplantı notu ve görev listesi", "Ürün açıklaması ve katalog metni", "Çeviri ve yabancı müşteri yazışması", "Tablo ve basit rapor"],
        project: "İşletmeniz için beş hazır istem: teklif, şikâyet yanıtı, ürün açıklaması, toplantı özeti, haftalık rapor.",
        resources: [A.googleAiEssentials],
      },
      {
        title: "Müşteri ve pazarlama",
        summary: "Küçük bütçeyle görünür olmak.",
        topics: ["Sık sorulan sorular ve yanıt şablonları", "Sosyal medya içerik takvimi", "Görsel hazırlama", "Müşteri yorumlarını analiz etmek", "Web sitesi metinleri"],
        resources: [A.canvaSchool, A.hubspot],
      },
      {
        title: "Otomasyon",
        summary: "Elle yapılan tekrarları devretmek.",
        topics: ["Form → e-tablo → e-posta akışı", "Fatura ve belgeden veri çıkarma", "Zapier / n8n ile yapay zekâ adımı", "Basit sohbet asistanı (kendi belgelerinizle)", "Hangi iş otomasyona değer: süre × sıklık hesabı"],
        project: "Gelen talep formunu sınıflandırıp ilgili kişiye yönlendiren iş akışı.",
        resources: [A.zapierLearn, A.n8n],
      },
      {
        title: "Fikirden ürüne",
        summary: "Yazılımcı olmadan ilk sürümü çıkarmak.",
        topics: ["İş fikrini ve müşteriyi doğrulamak", "Yapay zekâ ile prototip (kod yazan ajanlar)", "Kodsuz araçların sınırı", "Ne zaman bir geliştiriciye ihtiyaç var", "Maliyet takibi ve ölçeklenme"],
        resources: [A.startupSchool, A.kosgeb, A.buildingAgents],
      },
    ],
    resources: [A.aiFluency, A.googleAiEssentials, A.zapierLearn, A.n8n, A.canvaSchool, A.hubspot, A.startupSchool, A.kosgeb, A.promptGuideTr],
    certifications: [],
    keywords: ["kobi yapay zeka", "girişimciler için yapay zeka", "küçük işletme yapay zeka", "iş otomasyonu yapay zeka", "yapay zeka ile verimlilik"],
  },
];
