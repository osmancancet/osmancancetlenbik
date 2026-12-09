import type { Resource, Roadmap } from "./types";
import { C, R } from "./resources";

/**
 * Programlama dilleri — dil dil, adım adım.
 *
 * Her harita aynı iskeleti izliyor: kurulum → dilin temelleri → dili o dil
 * yapan özellik → araçlar ve test → ekosistem → ileri konular. Böylece bir
 * dili bitiren, ikincisinde neyin nerede olduğunu bilir.
 *
 * Kaynaklar dilin resmî dokümanı + bir kurs + bir pratik sitesi olacak
 * şekilde seçildi; bağlantılar tests/roadmaps altında biçimce denetleniyor.
 */

const r = (
  title: string,
  provider: string,
  url: string,
  kind: Resource["kind"],
  free = true,
  lang: Resource["lang"] = "en"
): Resource => ({ title, provider, url, kind, free, lang });

/** Exercism'in dile özel pratik parkuru. */
export const ex = (track: string, name: string) =>
  r(`Exercism ${name} parkuru`, "Exercism", `https://exercism.org/tracks/${track}`, "pratik");

export const L = {
  // Python
  automate: r("Automate the Boring Stuff with Python", "Al Sweigart", "https://automatetheboringstuff.com", "kitap"),
  realPython: r("Real Python rehberleri", "Real Python", "https://realpython.com", "dokuman", false),
  pyPackaging: r("Python Packaging User Guide", "PyPA", "https://packaging.python.org", "dokuman"),
  pytest: r("pytest dokümantasyonu", "pytest", "https://docs.pytest.org", "dokuman"),
  fastapi: r("FastAPI Tutorial", "FastAPI", "https://fastapi.tiangolo.com/tutorial/", "dokuman"),
  fluentPython: r("Fluent Python (2. baskı)", "Luciano Ramalho · O'Reilly", "https://www.oreilly.com/library/view/fluent-python-2nd/9781492056348/", "kitap", false),

  // JavaScript
  mdnJs: r("MDN JavaScript Guide", "Mozilla", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide", "dokuman"),
  eloquent: r("Eloquent JavaScript", "Marijn Haverbeke", "https://eloquentjavascript.net", "kitap"),
  ydkjs: r("You Don't Know JS Yet", "Kyle Simpson", "https://github.com/getify/You-Dont-Know-JS", "kitap"),
  js30: r("JavaScript30", "Wes Bos", "https://javascript30.com", "kurs"),
  nodeLearn: r("Node.js — Learn", "OpenJS Foundation", "https://nodejs.org/en/learn", "dokuman"),
  fccJs: r("JavaScript Algorithms and Data Structures", "freeCodeCamp", "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/", "kurs"),

  // TypeScript
  totalTs: r("Total TypeScript ücretsiz eğitimleri", "Matt Pocock", "https://www.totaltypescript.com/tutorials", "kurs"),
  tsEssentials: r("Total TypeScript Essentials", "Matt Pocock", "https://www.totaltypescript.com/books/total-typescript-essentials", "kitap"),
  typeChallenges: r("type-challenges", "Anthony Fu", "https://github.com/type-challenges/type-challenges", "pratik"),
  tsPlayground: r("TypeScript Playground", "Microsoft", "https://www.typescriptlang.org/play", "pratik"),
  tsEslint: r("typescript-eslint", "typescript-eslint", "https://typescript-eslint.io", "dokuman"),

  // Go
  goTour: r("A Tour of Go", "go.dev", "https://go.dev/tour/", "kurs"),
  goTutorials: r("Go resmî eğitimleri", "go.dev", "https://go.dev/doc/tutorial/", "dokuman"),
  goByExample: r("Go by Example", "Mark McGranaghan", "https://gobyexample.com", "dokuman"),
  effectiveGo: r("Effective Go", "go.dev", "https://go.dev/doc/effective_go", "dokuman"),
  goWithTests: r("Learn Go with Tests", "Chris James", "https://quii.gitbook.io/learn-go-with-tests", "kitap"),
  gophercises: r("Gophercises", "Jon Calhoun", "https://gophercises.com", "pratik"),
  goStd: r("Go standart kütüphanesi", "pkg.go.dev", "https://pkg.go.dev/std", "dokuman"),
  gopl: r("The Go Programming Language", "Donovan & Kernighan", "https://www.gopl.io", "kitap", false),
  go100: r("100 Go Mistakes and How to Avoid Them", "Teiva Harsanyi", "https://100go.co", "dokuman"),

  // Rust
  rustBook: r("The Rust Programming Language", "rust-lang.org", "https://doc.rust-lang.org/book/", "kitap"),
  rustlings: r("Rustlings", "rust-lang", "https://github.com/rust-lang/rustlings", "pratik"),
  rustByExample: r("Rust by Example", "rust-lang.org", "https://doc.rust-lang.org/rust-by-example/", "dokuman"),
  comprehensiveRust: r("Comprehensive Rust", "Google", "https://google.github.io/comprehensive-rust/", "kurs"),
  cargoBook: r("The Cargo Book", "rust-lang.org", "https://doc.rust-lang.org/cargo/", "dokuman"),
  tokio: r("Tokio Tutorial", "Tokio", "https://tokio.rs/tokio/tutorial", "dokuman"),
  rustCli: r("Command Line Applications in Rust", "Rust CLI WG", "https://rust-cli.github.io/book/", "kitap"),
  zero2prod: r("Zero To Production In Rust", "Luca Palmieri", "https://www.zero2prod.com", "kitap", false),

  // Java
  devJava: r("dev.java — Learn Java", "Oracle", "https://dev.java/learn/", "dokuman"),
  moocFi: r("Java Programming MOOC", "Helsinki Üniversitesi", "https://java-programming.mooc.fi", "kurs"),
  springGuides: r("Spring Guides", "Spring", "https://spring.io/guides", "dokuman"),
  baeldung: r("Baeldung Java rehberleri", "Baeldung", "https://www.baeldung.com", "dokuman"),
  hyperskill: r("Hyperskill (JetBrains Academy)", "JetBrains", "https://hyperskill.org", "platform", false),
  effectiveJava: r("Effective Java (3. baskı)", "Joshua Bloch · O'Reilly", "https://www.oreilly.com/library/view/effective-java-3rd/9780134686097/", "kitap", false),

  // C#
  csDocs: r("C# dokümantasyonu", "Microsoft Learn", "https://learn.microsoft.com/en-us/dotnet/csharp/", "dokuman"),
  fccCsharp: r("Foundational C# with Microsoft", "freeCodeCamp & Microsoft", "https://www.freecodecamp.org/learn/foundational-c-sharp-with-microsoft/", "kurs"),
  dotnetLearn: r(".NET öğrenme merkezi", "Microsoft", "https://dotnet.microsoft.com/en-us/learn", "platform"),
  aspnet: r("ASP.NET Core dokümantasyonu", "Microsoft Learn", "https://learn.microsoft.com/en-us/aspnet/core/", "dokuman"),
  unityLearn: r("Unity Learn", "Unity", "https://learn.unity.com", "platform"),
  csInDepth: r("C# in Depth", "Jon Skeet", "https://csharpindepth.com", "kitap", false),

  // C
  beejC: r("Beej's Guide to C Programming", "Brian “Beej” Hall", "https://beej.us/guide/bgc/", "kitap"),
  modernC: r("Modern C", "Jens Gustedt", "https://gustedt.gitlabpages.inria.fr/modern-c/", "kitap"),
  cRef: r("cppreference — C", "cppreference.com", "https://en.cppreference.com/w/c", "dokuman"),
  beejNet: r("Beej's Guide to Network Programming", "Brian “Beej” Hall", "https://beej.us/guide/bgnet/", "kitap"),
  buildLisp: r("Build Your Own Lisp", "Daniel Holden", "https://www.buildyourownlisp.com", "kitap"),
  valgrind: r("Valgrind Quick Start", "Valgrind", "https://valgrind.org/docs/manual/quick-start.html", "dokuman"),

  // C++
  learnCpp: r("LearnCpp.com", "learncpp.com", "https://www.learncpp.com", "kurs"),
  cppRef: r("cppreference — C++", "cppreference.com", "https://en.cppreference.com/w/", "dokuman"),
  coreGuidelines: r("C++ Core Guidelines", "Stroustrup & Sutter", "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines", "dokuman"),
  cherno: r("The Cherno C++ serisi", "The Cherno", "https://www.youtube.com/playlist?list=PLlrATfBNZ98dudnM48yfGUldqGD0S4FFb", "video"),
  cmake: r("CMake Tutorial", "Kitware", "https://cmake.org/cmake/help/latest/guide/tutorial/index.html", "dokuman"),
  godbolt: r("Compiler Explorer", "Matt Godbolt", "https://godbolt.org", "pratik"),
  hackingCpp: r("hacking C++", "hackingcpp.com", "https://hackingcpp.com", "dokuman"),

  // Kotlin
  kotlinDocs: r("Kotlin — Get started", "JetBrains", "https://kotlinlang.org/docs/getting-started.html", "dokuman"),
  kotlinKoans: r("Kotlin Koans", "JetBrains", "https://play.kotlinlang.org/koans/overview", "pratik"),
  androidBasics: r("Android Basics with Compose", "Google", "https://developer.android.com/courses/android-basics-compose/course", "kurs"),
  coroutines: r("Kotlin Coroutines Guide", "JetBrains", "https://kotlinlang.org/docs/coroutines-guide.html", "dokuman"),
  ktor: r("Ktor dokümantasyonu", "JetBrains", "https://ktor.io/docs/welcome.html", "dokuman"),

  // Swift
  swiftBook: r("The Swift Programming Language", "Apple", "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/", "kitap"),
  hws100: r("100 Days of SwiftUI", "Paul Hudson", "https://www.hackingwithswift.com/100/swiftui", "kurs"),
  developInSwift: r("Develop in Swift Tutorials", "Apple", "https://developer.apple.com/tutorials/develop-in-swift", "kurs"),
  swiftuiTutorials: r("SwiftUI Tutorials", "Apple", "https://developer.apple.com/tutorials/swiftui", "kurs"),
  cs193p: r("CS193p: Developing Apps for iOS", "Stanford", "https://cs193p.sites.stanford.edu", "kurs"),
  swiftOrg: r("Swift.org — Getting Started", "swift.org", "https://www.swift.org/getting-started/", "dokuman"),

  // PHP
  phpManual: r("PHP Manual", "php.net", "https://www.php.net/manual/en/", "dokuman"),
  phpRightWay: r("PHP: The Right Way", "Josh Lockhart", "https://phptherightway.com", "dokuman"),
  laracastsPhp: r("PHP for Beginners", "Laracasts", "https://laracasts.com/series/php-for-beginners-2023-edition", "video"),
  laravelDocs: r("Laravel dokümantasyonu", "Laravel", "https://laravel.com/docs", "dokuman"),
  composer: r("Composer dokümantasyonu", "Composer", "https://getcomposer.org/doc/", "dokuman"),
  symfony: r("Symfony dokümantasyonu", "Symfony", "https://symfony.com/doc/current/index.html", "dokuman"),

  // Dart
  dartLang: r("Dart dil rehberi", "dart.dev", "https://dart.dev/language", "dokuman"),
  dartPad: r("DartPad", "dart.dev", "https://dartpad.dev", "pratik"),
  effectiveDart: r("Effective Dart", "dart.dev", "https://dart.dev/effective-dart", "dokuman"),
  flutterDocs: r("Flutter dokümantasyonu", "Google", "https://docs.flutter.dev", "dokuman"),
  flutterCodelabs: r("Flutter codelab'leri", "Google", "https://docs.flutter.dev/codelabs", "kurs"),
  pubDev: r("pub.dev paket deposu", "dart.dev", "https://pub.dev", "dokuman"),

  // SQL
  pgTutorial: r("PostgreSQL Tutorial (resmî)", "PostgreSQL", "https://www.postgresql.org/docs/current/tutorial.html", "dokuman"),
  sqlZoo: r("SQLZoo", "SQLZoo", "https://sqlzoo.net", "pratik"),
  pgExercises: r("PostgreSQL Exercises", "pgexercises.com", "https://pgexercises.com", "pratik"),
  selectStar: r("Select Star SQL", "Zi Chong Kao", "https://selectstarsql.com", "kitap"),
  modeSql: r("Mode SQL Tutorial", "Mode", "https://mode.com/sql-tutorial/", "kurs"),
  sqliteDocs: r("SQLite dokümantasyonu", "SQLite", "https://www.sqlite.org/docs.html", "dokuman"),
} satisfies Record<string, Resource>;

export const giris = ["programlamaya-giris"];

export const dilRoadmapsA: Roadmap[] = [
  // ───────────────────────────── Python ─────────────────────────────
  {
    slug: "python",
    title: "Python",
    summary: "İlk dil olarak en rahat seçim: otomasyon, veri, yapay zekâ ve web'in ortak dili.",
    description:
      "Python'u sıfırdan, adım adım öğrenmek için: kurulum ve sanal ortam, dilin temelleri, Python'a özgü yazım (list comprehension, üreteçler, dekoratörler), paketleme ve test, ardından web, veri ya da otomasyon yönünde uzmanlaşma.",
    icon: "Terminal",
    category: "diller",
    level: "Başlangıç",
    duration: "3-4 ay",
    roles: ["Python geliştirici", "Veri analisti", "Otomasyon / betik geliştirici", "Backend geliştirici"],
    related: ["programlamaya-giris", "veri-analisti", "backend", "yapay-zeka-makine-ogrenmesi"],
    tools: ["Python 3", "uv / pip", "venv", "VS Code", "pytest", "Ruff"],
    siteCourses: [{ slug: "programlama-temelleri", title: "Programlama Temelleri" }],
    stages: [
      {
        title: "Kurulum ve ilk program",
        summary: "Python'u kurup etkileşimli kabukta denemeler yapmak.",
        topics: ["Python 3 kurulumu ve PATH", "REPL ve betik çalıştırma", "Sanal ortam (venv / uv)", "VS Code ve Python eklentisi", "print, input ve yorum satırı"],
        resources: [R.pythonDocs],
      },
      {
        title: "Dilin temelleri",
        summary: "Her programda kullanacağınız yapı taşları.",
        topics: ["Sayılar, metinler, bool", "list, tuple, dict, set", "Koşullar ve döngüler", "Fonksiyonlar, varsayılan ve anahtar kelime argümanları", "f-string ve metin işlemleri", "Dosya okuma/yazma", "Hata yakalama (try/except/finally)"],
        project: "Bir klasördeki dosyaları türüne göre alt klasörlere ayıran betik.",
        resources: [R.cs50p, L.automate],
      },
      {
        title: "Python'ca yazmak",
        summary: "Dili diğerlerinden ayıran, kodu kısaltan özellikler.",
        topics: ["List / dict comprehension", "Üreteçler (generator) ve yield", "Dekoratörler", "Bağlam yöneticileri (with)", "Sınıflar, dataclass ve özel metotlar", "Tip ipuçları (type hints)", "Modüller ve paket yapısı"],
        project: "Komut satırından çalışan, JSON dosyasında veri tutan bir yapılacaklar uygulaması.",
        resources: [ex("python", "Python")],
      },
      {
        title: "Araçlar, paketleme ve test",
        summary: "Kodu başkasının da çalıştırabileceği hâle getirmek.",
        topics: ["pyproject.toml ve bağımlılık yönetimi", "pytest ile birim test", "Ruff ile biçimlendirme ve lint", "Hata ayıklayıcı (debugger)", "logging modülü", "Sanal ortamları yeniden üretmek (lock dosyası)"],
        resources: [L.pytest, L.pyPackaging],
      },
      {
        title: "Bir yön seçmek",
        summary: "Python'un güçlü olduğu üç alandan biriyle gerçek iş çıkarmak.",
        topics: ["Web: FastAPI ile REST API", "Veri: NumPy ve pandas", "Otomasyon: requests, web kazıma, zamanlanmış işler", "Veritabanına bağlanmak (SQLite / PostgreSQL)", "Ortam değişkenleri ve yapılandırma"],
        project: "Bir açık veri API'sinden veri çekip özetleyen ve sonucu bir REST uç noktasından sunan küçük servis.",
        resources: [L.fastapi, R.kaggleLearn],
      },
      {
        title: "İleri konular",
        summary: "Dilin iç işleyişi ve performans.",
        topics: ["async / await ve asyncio", "GIL, threading ve multiprocessing", "Profil çıkarma ve darboğaz bulma", "Protokoller ve soyut sınıflar", "Kendi paketinizi PyPI'da yayımlamak"],
        resources: [L.fluentPython, L.realPython],
      },
    ],
    resources: [R.pythonDocs, R.cs50p, L.automate, R.btk, R.patika, ex("python", "Python")],
    certifications: [C.pcep],
    keywords: ["python nasıl öğrenilir", "python yol haritası", "python öğrenme sırası", "sıfırdan python", "python kaynakları"],
  },

  // ─────────────────────────── JavaScript ───────────────────────────
  {
    slug: "javascript",
    title: "JavaScript",
    summary: "Tarayıcının dili: web sayfasını canlandırmaktan sunucuya kadar her yerde.",
    description:
      "JavaScript'i temelden öğrenmek için: dilin çekirdeği, tarayıcıda DOM ve olaylar, asenkron programlama (Promise, async/await), modern araç zinciri ve Node.js. Frontend ve full stack haritalarının ön koşulu.",
    icon: "Braces",
    category: "diller",
    level: "Başlangıç",
    duration: "3-4 ay",
    roles: ["Frontend geliştirici", "Full stack geliştirici", "Node.js geliştirici"],
    related: ["typescript", "frontend", "backend", "full-stack"],
    tools: ["Tarayıcı geliştirici araçları", "Node.js", "npm / pnpm", "VS Code", "ESLint", "Vite"],
    stages: [
      {
        title: "Kurulum ve ilk program",
        summary: "Tarayıcı konsolu ve Node.js ile kod çalıştırmak.",
        topics: ["Tarayıcı konsolu", "Node.js kurulumu", "Bir HTML sayfasına script eklemek", "console.log ve hata mesajlarını okumak"],
        resources: [R.jsInfo],
      },
      {
        title: "Dilin temelleri",
        summary: "Değişkenden nesneye çekirdek sözdizimi.",
        topics: ["let / const ve veri tipleri", "Operatörler, === ve tip dönüşümü", "Koşullar ve döngüler", "Fonksiyonlar ve ok fonksiyonları", "Diziler ve dizi metotları (map, filter, reduce)", "Nesneler, destructuring, spread", "Şablon metinler (template literal)"],
        project: "Konsolda çalışan bir alışveriş sepeti: ürün ekle, çıkar, toplamı hesapla.",
        resources: [L.mdnJs, L.fccJs],
      },
      {
        title: "Dili dil yapan kavramlar",
        summary: "Mülakatlarda da en çok sorulan, JavaScript'e özgü davranışlar.",
        topics: ["Kapsam (scope) ve closure", "this ve bağlama (bind/call/apply)", "Prototip zinciri ve sınıflar", "Olay döngüsü (event loop)", "Promise ve async / await", "Hata yönetimi (try/catch, reddedilen Promise)", "Modüller (import / export)"],
        resources: [L.ydkjs, L.eloquent],
      },
      {
        title: "Tarayıcıda JavaScript",
        summary: "Sayfayı okumak, değiştirmek ve sunucuyla konuşmak.",
        topics: ["DOM seçimi ve güncelleme", "Olaylar ve olay delegasyonu", "fetch ile API çağrısı", "Formlar ve doğrulama", "localStorage", "Tarayıcı hata ayıklayıcısı (breakpoint)"],
        project: "Bir API'den veri çeken, arama ve filtreleme yapan tek sayfalık uygulama (çerçevesiz).",
        resources: [L.js30],
      },
      {
        title: "Araç zinciri ve Node.js",
        summary: "Paketler, derleme ve sunucu tarafı.",
        topics: ["npm ve package.json", "Vite ile proje kurulumu", "ESLint ve Prettier", "Node.js: dosya sistemi ve HTTP", "Birim test (Vitest)", "Ortam değişkenleri"],
        project: "Node.js ile yazılmış, JSON dönen küçük bir REST servisi ve testleri.",
        resources: [L.nodeLearn, ex("javascript", "JavaScript")],
      },
      {
        title: "Sonraki adım",
        summary: "Dil oturduktan sonra açılan yollar.",
        topics: ["TypeScript'e geçiş", "Bir arayüz kütüphanesi (React)", "Performans: gereksiz yeniden çizimden kaçınma", "Bellek sızıntıları ve profil çıkarma", "Web API'leri: Worker, IndexedDB, WebSocket"],
        resources: [R.reactDocs, R.tsHandbook],
      },
    ],
    resources: [R.jsInfo, L.mdnJs, L.eloquent, L.fccJs, R.odin, R.btk, ex("javascript", "JavaScript")],
    certifications: [],
    keywords: ["javascript nasıl öğrenilir", "javascript yol haritası", "sıfırdan javascript", "js öğrenme sırası", "javascript kaynakları"],
  },

  // ─────────────────────────── TypeScript ───────────────────────────
  {
    slug: "typescript",
    title: "TypeScript",
    summary: "JavaScript'e tip güvenliği: hatayı kullanıcı değil, editör yakalasın.",
    description:
      "JavaScript bilen biri için TypeScript: temel tipler, daraltma (narrowing), generic'ler, yardımcı tipler ve gerçek bir projede yapılandırma. Bugün yeni web projelerinin büyük çoğunluğu TypeScript ile başlıyor.",
    icon: "FileType",
    category: "diller",
    level: "Orta",
    duration: "1-2 ay",
    roles: ["Frontend geliştirici", "Full stack geliştirici", "Node.js geliştirici"],
    prerequisites: ["javascript"],
    related: ["frontend", "backend", "full-stack"],
    tools: ["TypeScript derleyicisi (tsc)", "tsconfig.json", "VS Code", "typescript-eslint", "Zod", "Vite"],
    stages: [
      {
        title: "Kurulum ve ilk tipler",
        summary: "Derleyiciyi çalıştırmak ve editörün neyi yakaladığını görmek.",
        topics: ["tsc kurulumu ve tsconfig.json", "strict kipi", "Temel tipler: string, number, boolean, dizi", "Tip çıkarımı (inference)", "any ile unknown farkı"],
        resources: [R.tsHandbook, L.tsPlayground],
      },
      {
        title: "Nesneleri tiplemek",
        summary: "Verinin şeklini tarif etmek.",
        topics: ["type ve interface", "İsteğe bağlı ve salt okunur alanlar", "Birleşim (union) ve kesişim tipleri", "Literal tipler", "Fonksiyon imzaları", "Enum yerine as const"],
        project: "Mevcut küçük bir JavaScript projesini strict kipte TypeScript'e çevirmek.",
        resources: [L.totalTs],
      },
      {
        title: "Daraltma ve güvenli kod",
        summary: "Derleyiciye bir değerin ne olduğunu kanıtlamak.",
        topics: ["typeof / in / instanceof ile daraltma", "Ayrımlı birleşimler (discriminated union)", "Tip koruyucular (type guard)", "never ve eksiksizlik denetimi", "null / undefined ile güvenli çalışma"],
        resources: [L.tsEssentials],
      },
      {
        title: "Generic'ler ve yardımcı tipler",
        summary: "Tekrar kullanılabilir, tipini koruyan kod.",
        topics: ["Generic fonksiyon ve tipler", "Kısıtlar (extends)", "Partial, Pick, Omit, Record", "keyof ve typeof", "Eşlenmiş (mapped) ve koşullu tipler", "Şablon literal tipler"],
        project: "Tipleri uç noktadan otomatik çıkan, generic bir API istemcisi.",
        resources: [L.typeChallenges],
      },
      {
        title: "Gerçek projede TypeScript",
        summary: "Dış dünyadan gelen veriye güvenmemek.",
        topics: ["Çalışma zamanı doğrulaması (Zod)", "Üçüncü parti tip tanımları (@types)", "Modül çözümleme ve yol takma adları", "typescript-eslint kuralları", "React bileşenlerini tiplemek", "Derleme hızını korumak"],
        resources: [L.tsEslint, R.reactDocs],
      },
      {
        title: "İleri tip düzeyi programlama",
        summary: "Kütüphane yazarlarının kullandığı teknikler.",
        topics: ["infer anahtar kelimesi", "Özyinelemeli tipler", "Tip düzeyinde testler", "Bildirim dosyaları (.d.ts) yazmak", "Varyans ve tip uyumluluğu"],
        resources: [L.typeChallenges, L.totalTs],
      },
    ],
    resources: [R.tsHandbook, L.totalTs, L.tsEssentials, L.typeChallenges, L.tsPlayground, ex("typescript", "TypeScript")],
    certifications: [],
    keywords: ["typescript nasıl öğrenilir", "typescript yol haritası", "javascript'ten typescript'e geçiş", "typescript kaynakları"],
  },

  // ─────────────────────────────── Go ───────────────────────────────
  {
    slug: "go",
    title: "Go (Golang)",
    summary: "Sade sözdizimi, güçlü eşzamanlılık: bulut ve sunucu yazılımlarının dili.",
    description:
      "Go'yu adım adım öğrenmek için: kurulum ve modüller, dilin temelleri, arayüzler ve hata yönetimi, goroutine ve kanallarla eşzamanlılık, standart kütüphaneyle HTTP servisleri. Docker, Kubernetes ve Terraform bu dille yazıldı.",
    icon: "Zap",
    category: "diller",
    level: "Orta",
    duration: "2-3 ay",
    roles: ["Backend geliştirici", "Bulut / platform mühendisi", "DevOps mühendisi", "SRE"],
    prerequisites: giris,
    related: ["backend", "devops", "bulut-bilisim", "rust"],
    tools: ["Go araç zinciri (go build/test/vet)", "Go modülleri", "gopls", "golangci-lint", "Delve", "Docker"],
    stages: [
      {
        title: "Kurulum ve ilk program",
        summary: "Araç zincirini kurup etkileşimli turu bitirmek.",
        topics: ["Go kurulumu ve go version", "go mod init ile modül", "go run, go build, go fmt", "Paketler ve main fonksiyonu", "A Tour of Go'yu baştan sona yapmak"],
        resources: [L.goTour, L.goTutorials],
      },
      {
        title: "Dilin temelleri",
        summary: "Küçük ama eksiksiz bir sözdizimi.",
        topics: ["Değişkenler, sabitler ve sıfır değer", "Temel tipler ve tip dönüşümü", "if, for, switch", "Fonksiyonlar ve çoklu dönüş değeri", "Dizi, slice ve map", "struct ve metotlar", "İşaretçiler (pointer)"],
        project: "Bir metin dosyasındaki kelime sıklığını sayan komut satırı aracı.",
        resources: [L.goByExample, ex("go", "Go")],
      },
      {
        title: "Arayüzler ve hata yönetimi",
        summary: "Go'nun tasarım felsefesinin kalbi.",
        topics: ["Arayüzler (interface) ve örtük uygulama", "Gömme (embedding) ile bileşim", "error değeri ve if err != nil", "errors.Is / errors.As ve hata sarma", "defer, panic, recover", "Generic'ler (tip parametreleri)"],
        resources: [L.effectiveGo],
      },
      {
        title: "Eşzamanlılık",
        summary: "Go'yu seçtiren özellik: goroutine ve kanallar.",
        topics: ["Goroutine", "Kanallar (channel) ve yönleri", "select", "sync.WaitGroup ve Mutex", "context ile iptal ve zaman aşımı", "Yarış durumları ve -race bayrağı", "İşçi havuzu (worker pool) deseni"],
        project: "Bir URL listesini eşzamanlı denetleyip yanıt sürelerini raporlayan araç.",
        resources: [L.goByExample, L.go100],
      },
      {
        title: "Test ve araçlar",
        summary: "Standart araç zinciriyle kaliteyi korumak.",
        topics: ["testing paketi ve tablo güdümlü testler", "Benchmark ve fuzzing", "go vet ve golangci-lint", "Delve ile hata ayıklama", "pprof ile profil çıkarma", "Proje dizin yapısı"],
        resources: [L.goWithTests, L.gophercises],
      },
      {
        title: "Servis geliştirme",
        summary: "Standart kütüphaneyle üretime hazır HTTP servisi.",
        topics: ["net/http ile sunucu ve yönlendirme", "JSON kodlama / çözme", "database/sql ve PostgreSQL", "Ara katman (middleware)", "Yapılandırma ve zarif kapanış", "Tek ikili dosya olarak Docker imajı", "gRPC'ye giriş"],
        project: "PostgreSQL kullanan, testleri ve Docker imajı olan bir REST API (ör. URL kısaltıcı).",
        resources: [L.goStd, L.gopl],
      },
    ],
    resources: [L.goTour, L.goByExample, L.effectiveGo, L.goWithTests, L.gophercises, L.goStd, L.go100, L.gopl, R.btk, ex("go", "Go")],
    certifications: [],
    keywords: ["go nasıl öğrenilir", "golang yol haritası", "go dili öğrenme", "golang kaynakları", "go ile backend"],
  },

  // ────────────────────────────── Rust ──────────────────────────────
  {
    slug: "rust",
    title: "Rust",
    summary: "Çöp toplayıcı olmadan bellek güvenliği: C++ hızında, derleyici korumasında.",
    description:
      "Rust'ı adım adım öğrenmek için: Cargo ve dilin temelleri, sahiplik ve ödünç alma (ownership/borrowing), trait'ler ve generic'ler, hata yönetimi, eşzamanlılık ve async. Öğrenme eğrisi diktir; bu harita sırayı bozmadan ilerlemek için.",
    icon: "Cog",
    category: "diller",
    level: "İleri",
    duration: "4-6 ay",
    roles: ["Sistem programcısı", "Backend geliştirici", "Gömülü yazılım geliştirici", "Blockchain geliştirici"],
    prerequisites: giris,
    related: ["go", "c", "cpp", "gomulu-sistemler-iot", "blockchain-web3"],
    tools: ["rustup", "Cargo", "rust-analyzer", "Clippy", "rustfmt", "Tokio"],
    stages: [
      {
        title: "Kurulum ve ilk program",
        summary: "rustup, Cargo ve derleyici hata mesajlarıyla tanışmak.",
        topics: ["rustup ile kurulum", "cargo new, build, run", "rust-analyzer kurulumu", "Derleyici hata mesajlarını okumak", "Rustlings alıştırmalarına başlamak"],
        resources: [L.rustBook, L.rustlings],
      },
      {
        title: "Dilin temelleri",
        summary: "Değişmezlik varsayılan, her şey bir ifade.",
        topics: ["Değişkenler ve mut", "Skaler ve bileşik tipler", "Fonksiyonlar ve ifadeler", "if, loop, while, for", "struct ve enum", "match ve desen eşleme", "Option ve Result"],
        project: "Komut satırında çalışan bir sayı tahmin oyunu ve birim dönüştürücü.",
        resources: [L.rustByExample],
      },
      {
        title: "Sahiplik ve ödünç alma",
        summary: "Rust'ı Rust yapan, en çok zaman ayrılması gereken aşama.",
        topics: ["Sahiplik (ownership) kuralları", "Taşıma (move) ve kopyalama", "Referanslar ve ödünç alma", "Değiştirilebilir ve paylaşılan referans kuralı", "Yaşam süreleri (lifetime)", "String ile &str, Vec ile dilim farkı"],
        resources: [L.rustBook, L.comprehensiveRust],
      },
      {
        title: "Trait'ler, generic'ler ve hata yönetimi",
        summary: "Soyutlama araçları ve Rust tarzı hata işleme.",
        topics: ["Trait tanımlama ve uygulama", "Generic'ler ve trait sınırları", "Yineleyiciler (iterator) ve closure'lar", "? operatörü", "Kendi hata tipiniz (thiserror / anyhow)", "Modüller ve crate yapısı", "Akıllı işaretçiler: Box, Rc, RefCell"],
        project: "Dosyada desen arayan, grep benzeri bir komut satırı aracı.",
        resources: [L.rustCli, ex("rust", "Rust")],
      },
      {
        title: "Test, araçlar ve ekosistem",
        summary: "Cargo etrafındaki araçlarla üretkenlik.",
        topics: ["Birim ve entegrasyon testleri", "Clippy ve rustfmt", "Dokümantasyon testleri", "crates.io ve bağımlılık seçimi", "serde ile serileştirme", "Özellik bayrakları (features)"],
        resources: [L.cargoBook],
      },
      {
        title: "Eşzamanlılık ve async",
        summary: "\"Korkusuz eşzamanlılık\" ve ağ servisleri.",
        topics: ["İş parçacıkları ve kanallar", "Arc ve Mutex", "Send ve Sync", "async / await ve Future", "Tokio çalışma zamanı", "axum ile web servisi", "unsafe: ne zaman, neden"],
        project: "Tokio ve axum ile yazılmış, veritabanına bağlanan bir REST API.",
        resources: [L.tokio, L.zero2prod],
      },
    ],
    resources: [L.rustBook, L.rustlings, L.rustByExample, L.comprehensiveRust, L.cargoBook, L.tokio, L.rustCli, L.zero2prod, ex("rust", "Rust")],
    certifications: [],
    keywords: ["rust nasıl öğrenilir", "rust yol haritası", "rust dili öğrenme", "rust kaynakları", "ownership borrowing"],
  },

  // ────────────────────────────── Java ──────────────────────────────
  {
    slug: "java",
    title: "Java",
    summary: "Kurumsal dünyanın omurgası: bankadan e-ticarete büyük sistemlerin dili.",
    description:
      "Java'yı adım adım öğrenmek için: JDK ve dilin temelleri, nesne yönelimli programlama, koleksiyonlar ve stream'ler, derleme araçları ve test, ardından Spring Boot ile servis geliştirme. Türkiye'de iş ilanlarında en çok aranan dillerden.",
    icon: "Coffee",
    category: "diller",
    level: "Başlangıç",
    duration: "4-5 ay",
    roles: ["Java geliştirici", "Backend geliştirici", "Android geliştirici"],
    related: ["kotlin", "backend", "mobil-gelistirme", "yazilim-mimarisi"],
    tools: ["JDK (LTS sürüm)", "IntelliJ IDEA", "Maven / Gradle", "JUnit", "Spring Boot"],
    stages: [
      {
        title: "Kurulum ve ilk program",
        summary: "JDK, IDE ve derle-çalıştır döngüsü.",
        topics: ["JDK kurulumu (LTS)", "javac ve java komutları", "IntelliJ IDEA kurulumu", "main metodu ve sınıf yapısı", "JVM, JRE, JDK farkı"],
        resources: [L.devJava],
      },
      {
        title: "Dilin temelleri",
        summary: "Tipli, derlenen bir dilde ilk adımlar.",
        topics: ["İlkel tipler ve String", "Operatörler", "Koşullar ve döngüler", "Metotlar ve aşırı yükleme", "Diziler", "Scanner ile girdi", "İstisnalar (try/catch/finally)"],
        project: "Konsolda çalışan bir banka hesabı simülasyonu.",
        resources: [L.moocFi],
      },
      {
        title: "Nesne yönelimli programlama",
        summary: "Java'nın düşünme biçimi.",
        topics: ["Sınıf, nesne, kurucu", "Kapsülleme ve erişim belirleyiciler", "Kalıtım ve çok biçimlilik", "Soyut sınıflar ve arayüzler", "record ve enum", "equals, hashCode, toString", "Paketler"],
        resources: [L.moocFi, ex("java", "Java")],
      },
      {
        title: "Koleksiyonlar ve modern Java",
        summary: "Standart kütüphanenin en çok kullanılan parçaları.",
        topics: ["List, Set, Map ve uygulamaları", "Generic'ler", "Lambda ifadeleri", "Stream API", "Optional", "Tarih-saat API'si (java.time)", "Dosya işlemleri (NIO)"],
        project: "CSV'den okunan veriyi Stream API ile filtreleyip raporlayan uygulama.",
        resources: [L.devJava, L.baeldung],
      },
      {
        title: "Derleme, test ve araçlar",
        summary: "Bir projeyi takımca geliştirilebilir kılmak.",
        topics: ["Maven ya da Gradle", "Bağımlılık yönetimi", "JUnit ile birim test", "Mockito ile sahteleme", "Hata ayıklayıcı", "Loglama (SLF4J)"],
        resources: [L.hyperskill],
      },
      {
        title: "Spring Boot ve ileri konular",
        summary: "Kurumsal servis geliştirme ve JVM'in derinlikleri.",
        topics: ["Spring Boot ile REST API", "Bağımlılık enjeksiyonu", "Spring Data JPA ve veritabanı", "Eşzamanlılık: thread, ExecutorService, sanal thread'ler", "JVM bellek modeli ve çöp toplama", "Spring Security'ye giriş"],
        project: "Spring Boot, PostgreSQL ve JWT kimlik doğrulamalı bir görev yönetimi API'si.",
        resources: [L.springGuides, L.effectiveJava],
      },
    ],
    resources: [L.devJava, L.moocFi, L.springGuides, L.baeldung, L.hyperskill, L.effectiveJava, R.btk, R.patika, ex("java", "Java")],
    certifications: [],
    keywords: ["java nasıl öğrenilir", "java yol haritası", "sıfırdan java", "spring boot öğrenme", "java kaynakları"],
  },

  // ─────────────────────────────── C# ───────────────────────────────
  {
    slug: "csharp",
    title: "C# ve .NET",
    summary: "Microsoft ekosisteminin dili: kurumsal web, masaüstü ve Unity ile oyun.",
    description:
      "C#'ı adım adım öğrenmek için: .NET SDK ve dilin temelleri, nesne yönelimli programlama, LINQ ve async/await, test ve paket yönetimi, ardından ASP.NET Core ile web ya da Unity ile oyun geliştirme.",
    icon: "Hash",
    category: "diller",
    level: "Başlangıç",
    duration: "3-5 ay",
    roles: [".NET geliştirici", "Backend geliştirici", "Unity oyun geliştirici"],
    related: ["java", "backend", "oyun-gelistirme"],
    tools: [".NET SDK", "Visual Studio / Rider / VS Code", "NuGet", "xUnit", "ASP.NET Core", "Entity Framework Core"],
    stages: [
      {
        title: "Kurulum ve ilk program",
        summary: ".NET SDK ve komut satırı araçları.",
        topics: [".NET SDK kurulumu", "dotnet new, run, build", "Editör seçimi (Visual Studio / VS Code)", "Proje dosyası (.csproj)", "Üst düzey ifadeler (top-level statements)"],
        resources: [L.csDocs, L.dotnetLearn],
      },
      {
        title: "Dilin temelleri",
        summary: "Güçlü tipli, modern bir sözdizimi.",
        topics: ["Değer ve referans tipleri", "string ve string interpolation", "Koşullar, döngüler, switch ifadeleri", "Metotlar ve parametreler", "Diziler ve List<T>", "Null güvenliği (nullable reference types)", "İstisna yönetimi"],
        project: "Konsolda çalışan bir öğrenci not takip uygulaması.",
        resources: [L.fccCsharp],
      },
      {
        title: "Nesne yönelimli programlama",
        summary: "Sınıflardan arayüzlere.",
        topics: ["Sınıflar, özellikler (property), kurucular", "Kalıtım ve çok biçimlilik", "Arayüzler ve soyut sınıflar", "record ve struct", "Generic'ler", "Ad alanları (namespace)"],
        resources: [L.csDocs, ex("csharp", "C#")],
      },
      {
        title: "LINQ, async ve modern C#",
        summary: "Dili üretken kılan özellikler.",
        topics: ["LINQ sorguları", "Lambda ve delegate", "async / await ve Task", "Desen eşleme (pattern matching)", "Dosya ve JSON işlemleri", "Koleksiyonlar: Dictionary, HashSet"],
        project: "Bir JSON API'sinden veri çekip LINQ ile özetleyen komut satırı aracı.",
        resources: [L.csInDepth],
      },
      {
        title: "Test ve araçlar",
        summary: "Paket yönetimi ve kalite.",
        topics: ["NuGet paketleri", "xUnit ile birim test", "Hata ayıklayıcı", "Bağımlılık enjeksiyonu", "Yapılandırma ve loglama", "Çözüm (solution) yapısı"],
        resources: [L.csDocs, L.dotnetLearn],
      },
      {
        title: "Web ya da oyun",
        summary: "C#'ın en güçlü iki kullanım alanı.",
        topics: ["ASP.NET Core ile Minimal API / MVC", "Entity Framework Core ve göçler (migration)", "Kimlik doğrulama ve yetkilendirme", "Unity'de C# betikleri (MonoBehaviour)", "Blazor'a giriş", "Docker ile yayımlama"],
        project: "ASP.NET Core ve EF Core ile bir envanter API'si ya da Unity ile küçük bir 2D oyun.",
        resources: [L.aspnet, L.unityLearn],
      },
    ],
    resources: [L.csDocs, L.fccCsharp, L.dotnetLearn, L.aspnet, L.unityLearn, L.csInDepth, R.btk, ex("csharp", "C#")],
    certifications: [],
    keywords: ["c# nasıl öğrenilir", "c sharp yol haritası", ".net öğrenme", "asp.net core", "c# kaynakları"],
  },
];
