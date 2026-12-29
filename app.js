/* ==========================================================================
   Alperen Yeşil — Portfolio Interactivity & Bilingual Content (TR / EN)
   ========================================================================== */

(() => {
  "use strict";

  let currentLang = "tr";

  const I18N = {
    tr: {
      pageTitle: "Alperen Yeşil — Yazılım & Oyun Geliştirici",
      skipLink: "İçeriğe geç",
      navPortfolio: "Portfolyo",
      navSummary: "Özet",
      navProjects: "Projeler",
      navStack: "Teknik Yığın",
      navEducation: "Eğitim",
      navContact: "İletişim",
      downloadCvShort: "CV PDF",
      availability: "Staj & Junior rollere açık",
      role: "Yazılım & Oyun Geliştirici",
      copyBtn: "Kopyala",
      copiedToast: "Panoya kopyalandı:",
      copyEmailAria: "E-posta adresini kopyala",

      bandSummary: "Özet",
      summaryHtml:
        "ÇOMÜ Oyun Geliştirme ve Programlama 1. sınıf öğrencisi. Ekiple birlikte <strong>examo.com.tr</strong> çevrimiçi sınav hazırlık platformunu kurup yayına aldı; paralelinde <strong>Unity ve C#</strong> ile çok oyunculu parti oyunu geliştiriyor. Web geliştirme, yapay zekâ araçları ve oyun programlama kesişiminde çalışan, staj ve junior rollere açık geliştirici.",
      focusWebTitle: "Web & Bulut",
      focusWebDesc:
        "Kurulum gerektirmeyen tarayıcı uygulamaları, duyarlı arayüzler ve Cloudflare üzerinde hızlı yayın akışları.",
      focusGameTitle: "Oyun Programlama",
      focusGameDesc:
        "Unity ve C# ile modüler oyun döngüsü, karakter kontrolü, tur/skor sistemleri ve Blender 3D varlık entegrasyonu.",
      focusAiTitle: "Yapay Zekâ Akışları",
      focusAiDesc:
        "Gemini AI ve Codex araçlarıyla çalışma koçu özellikleri ve hızlı ürün iterasyon döngüleri.",

      bandProjects: "Projeler",
      examoRole: "Kurucu Ortak & Geliştirici",
      statusLive: "Yayında",
      examoLead:
        "KPSS, YKS, LGS, DGS ve YDS adayları için geliştirilen tarayıcı tabanlı sınav hazırlık platformu (ekip girişimi).",
      examoBullets: [
        "Gerçek sınav süresine göre çalışan deneme simülatörü, optik karne değerlendirme ve konu bazlı analiz arayüzlerinin geliştirilmesinde görev aldı.",
        "Otomatik hata defteri, aralıklı tekrarlı hafıza kartları, Pomodoro odaklanma aracı ve yazdırılabilir PDF kitapçık üretimi modüllerinin yapımına katkı sağladı.",
        "Yapay zekâ destekli çalışma koçu özellikleri ve hızlı geliştirme döngülerinde <strong>Gemini</strong> ve <strong>Codex</strong> iş akışlarını kullandı.",
        "Kurulum gerektirmeden masaüstü, tablet ve mobilde çalışan web yapısının <strong>Cloudflare</strong> üzerinde yayına alınmasını destekledi."
      ],

      tabOptic: "Optik Simülatör",
      tabFlash: "Hata Defteri & Kartlar",
      tabCoach: "AI Koç & PDF",
      interactiveDemo: "Etkileşimli Önizleme",
      opticTitle: "MİNİ OPTİK FORM (5 SORU)",
      timerStart: "Başlat",
      timerPause: "Duraklat",
      opticGrade: "Karneyi Değerlendir",
      opticReset: "Temizle",
      opticReportTitle: "OPTİK KARNE ANALİZİ",
      metricCorrect: "Doğru",
      metricWrong: "Yanlış",
      metricNet: "Net",
      opticHint:
        "Şıkları işaretleyip “Karneyi Değerlendir”e basarak konu bazlı net hesabını test edin.",
      opticGradedHint:
        "4 yanlış 1 doğruyu götürür kuralıyla hesaplandı. Yanlış sorular otomatik hata defterine yönlendirilir.",

      flashLabel: "ARALIKLI TEKRAR KARTI",
      flashSideQ: "SORU",
      flashSideA: "CEVAP",
      flashFlipHint: "Cevabı görmek için tıklayın",
      flashFlipBack: "Soruya dönmek için tıklayın",
      prevBtn: "Önceki",
      nextBtn: "Sonraki Kart",
      mistakeLogTitle: "OTOMATİK HATA DEFTERİ",
      mistakeHint: "Durum değiştirmek için kayıtların üzerine tıklayın.",
      mistakePending: "Tekrar Bekliyor",
      mistakeResolved: "Çözüldü",

      coachFlowLabel: "GEMINI & CODEX İŞ AKIŞI",
      coachDesc:
        "Optik karne ve hata defterindeki yanlış konulara göre çalışma önceliği çıkaran yapay zekâ destekli koç ve hızlı geliştirme döngüsü.",
      coachStep1: "Süre takipli deneme & optik değerlendirme",
      coachStep2: "Zayıf konuların otomatik hata defterine aktarımı",
      coachStep3: "Yazdırılabilir PDF tekrar kitapçığı üretimi",
      deployLabel: "BULUT & ERİŞİM MİMARİSİ",
      specExamsKey: "Sınav Kapsamı",
      specPlatformKey: "Çalışma Ortamı",
      specPlatformVal: "Masaüstü, Tablet, Mobil (Tarayıcı)",
      specHostKey: "Yayın Altyapısı",
      specInstallKey: "Kurulum",
      specInstallVal: "Gerektirmez",
      examoDemoNote:
        "Examo modül mimarisini gösteren hafif etkileşimli tarayıcı önizlemesi.",
      visitExamo: "examo.com.tr adresini aç",

      weirdoseRole: "Oyun Geliştirici",
      statusDev: "Geliştirme",
      weirdoseLeadHtml:
        "<em>Party Panic</em> tarzında, hızlı tempolu ve rekabetçi mini oyunlardan oluşan parti oyunu (yayın öncesi).",
      weirdoseBullets: [
        "<strong>Unity ve C#</strong> ile modüler oyun döngüsü, karakter kontrolleri, mini oyun kuralları, tur/skor yönetimi ve UI sistemlerini kodluyor.",
        "Oyun içi 3D prototip ve sahne varlıklarını <strong>Blender</strong> ile modelleyip Unity içine entegre ediyor.",
        "Oynanış hissi, tekrar oynanabilirlik ve sahne performansı üzerine odaklanarak ilk oynanabilir sürüme hazırlıyor."
      ],
      gameStart: "Turu Başlat",
      gameRestart: "Tekrar Oyna",
      gameReadyTitle: "Mini Oyun Döngüsü Prototipi",
      gameReadySub:
        "WASD / Ok tuşları veya fare/dokunma ile hareket edin. Yeşil puanları toplayın, hareketli engellerden kaçının.",
      gameEndHitTitle: "Tur Bitti · Engele Çarptınız",
      gameEndTimeTitle: "Süre Doldu · Tur Tamamlandı",
      gameEndSub: (score, best) => `Tur skoru: ${score} puan · En yüksek skor: ${best} puan`,
      archLoop: "Modüler tur akışı (Lobby → Countdown → Active → Scoreboard)",
      archCtrl: "Tepkisel hareket, çarpışma algılama ve oynanış hissi",
      archArt: "Düşük poligonlu 3D prototip ve sahne varlık entegrasyonu",

      bandStack: "Teknik Yığın",
      stackCatLang: "Programlama Dilleri",
      stackCatEngines: "Oyun Motorları & 3D",
      stackCatWeb: "Web, Bulut & Yapay Zekâ",
      stackCatVcs: "Versiyon Kontrol & Araçlar",

      bandEducation: "Eğitim",
      eduSchool: "Çanakkale Onsekiz Mart Üniversitesi",
      eduDate: "2026 – 2028 (Beklenen)",
      eduProgram: "Oyun Geliştirme ve Programlama — Önlisans (1. Sınıf)",
      eduNote:
        "Oyun programlama, nesne yönelimli programlama (C#), algoritma temelleri ve 3D modelleme.",

      bandLanguages: "Diller",
      langTr: "Türkçe",
      levelNative: "Anadil",
      langEn: "İngilizce",
      langDe: "Almanca",

      bandContact: "İletişim",
      contactIntro:
        "Staj, junior geliştirici rolleri, oyun projeleri veya teknik iş birlikleri için doğrudan ulaşabilirsiniz.",
      labelEmail: "E-POSTA",
      labelPhone: "TELEFON",
      cvBoxLabel: "ÖZGEÇMİŞ DOSYALARI",
      cvBoxDesc:
        "Bu portfolyo ile aynı tasarım dilinde hazırlanmış güncel PDF özgeçmişler.",
      cvTrSub: "Türkçe · A4 Tek Sayfa",
      cvEnSub: "English · A4 Single Page"
    },

    en: {
      pageTitle: "Alperen Yeşil — Software & Game Developer",
      skipLink: "Skip to content",
      navPortfolio: "Portfolio",
      navSummary: "Profile",
      navProjects: "Projects",
      navStack: "Stack",
      navEducation: "Education",
      navContact: "Contact",
      downloadCvShort: "Resume PDF",
      availability: "Open to internship & junior roles",
      role: "Software & Game Developer",
      copyBtn: "Copy",
      copiedToast: "Copied to clipboard:",
      copyEmailAria: "Copy email address",

      bandSummary: "Profile",
      summaryHtml:
        "First-year Game Development &amp; Programming student at Çanakkale Onsekiz Mart University. Co-founded and shipped <strong>examo.com.tr</strong> with a team while building a multiplayer party game in <strong>Unity and C#</strong>. Working at the intersection of web development, AI-assisted workflows, and gameplay programming; open to internship and junior roles.",
      focusWebTitle: "Web & Cloud",
      focusWebDesc:
        "Zero-install browser applications, responsive interfaces, and fast web delivery on Cloudflare.",
      focusGameTitle: "Game Programming",
      focusGameDesc:
        "Modular game loops, character controllers, round/scoring systems in Unity & C#, plus Blender 3D asset integration.",
      focusAiTitle: "AI Workflows",
      focusAiDesc:
        "AI study coaching features and rapid product iteration cycles powered by Gemini AI and Codex.",

      bandProjects: "Projects",
      examoRole: "Co-Founder & Developer",
      statusLive: "Live",
      examoLead:
        "Browser-based exam preparation platform for Turkish national exams (KPSS, YKS, LGS, DGS, YDS) built with a team.",
      examoBullets: [
        "Built frontend interfaces for a timed mock exam simulator, optical scorecard grading, and topic-level performance analysis.",
        "Contributed to student tools including an automated mistake log, spaced repetition flashcards, Pomodoro focus timer, and printable PDF booklet generator.",
        "Used <strong>Gemini</strong> and <strong>Codex</strong> workflows across AI study coaching features and rapid iteration cycles.",
        "Supported deployment and responsive delivery across desktop, tablet, and mobile on <strong>Cloudflare</strong> with zero installation required."
      ],

      tabOptic: "Optical Simulator",
      tabFlash: "Mistake Log & Cards",
      tabCoach: "AI Coach & PDF",
      interactiveDemo: "Interactive Preview",
      opticTitle: "MINI OPTICAL SHEET (5 Q)",
      timerStart: "Start",
      timerPause: "Pause",
      opticGrade: "Grade Scorecard",
      opticReset: "Clear",
      opticReportTitle: "OPTICAL SCORECARD ANALYSIS",
      metricCorrect: "Correct",
      metricWrong: "Wrong",
      metricNet: "Net",
      opticHint:
        "Pick bubbles and click “Grade Scorecard” to test live net scoring and topic breakdown.",
      opticGradedHint:
        "Calculated with 4-wrong-cancels-1-correct scoring. Missed items automatically route into the mistake log.",

      flashLabel: "SPACED REPETITION CARD",
      flashSideQ: "PROMPT",
      flashSideA: "ANSWER",
      flashFlipHint: "Click card to reveal answer",
      flashFlipBack: "Click card to return to prompt",
      prevBtn: "Previous",
      nextBtn: "Next Card",
      mistakeLogTitle: "AUTOMATED MISTAKE LOG",
      mistakeHint: "Click any entry to toggle review state.",
      mistakePending: "Needs Review",
      mistakeResolved: "Resolved",

      coachFlowLabel: "GEMINI & CODEX WORKFLOW",
      coachDesc:
        "AI-assisted study coach prioritizing weak topics from optical scorecards and mistake logs, paired with rapid iteration cycles.",
      coachStep1: "Timed mock exam & optical scorecard grading",
      coachStep2: "Weak topics routed automatically into mistake log",
      coachStep3: "Printable PDF review booklet generation",
      deployLabel: "CLOUD & DELIVERY SPEC",
      specExamsKey: "Exam Coverage",
      specPlatformKey: "Supported Devices",
      specPlatformVal: "Desktop, Tablet, Mobile (Browser)",
      specHostKey: "Edge Hosting",
      specInstallKey: "Installation",
      specInstallVal: "Zero-install web app",
      examoDemoNote:
        "Lightweight interactive browser preview illustrating Examo’s core module architecture.",
      visitExamo: "Open examo.com.tr",

      weirdoseRole: "Game Developer",
      statusDev: "In Dev",
      weirdoseLeadHtml:
        "<em>Party Panic</em>-inspired competitive party game built around fast-paced mini-game rounds (unreleased).",
      weirdoseBullets: [
        "Programming modular game loops, character controllers, mini-game rules, round/scoring systems, and UI flows in <strong>Unity and C#</strong>.",
        "Modeling 3D prototype and environment assets in <strong>Blender</strong> and integrating them cleanly into Unity scenes.",
        "Iterating on game feel, replayability, and performance toward an initial playable build."
      ],
      gameStart: "Start Round",
      gameRestart: "Play Again",
      gameReadyTitle: "Mini-Game Loop Prototype",
      gameReadySub:
        "Move with WASD / Arrow keys or pointer/touch. Collect green targets and dodge moving arena hazards.",
      gameEndHitTitle: "Round Over · Hazard Collision",
      gameEndTimeTitle: "Time Up · Round Complete",
      gameEndSub: (score, best) => `Round score: ${score} pts · Best score: ${best} pts`,
      archLoop: "Modular round flow (Lobby → Countdown → Active → Scoreboard)",
      archCtrl: "Responsive movement, collision checks, and tactile game feel",
      archArt: "Low-poly 3D prototype and environment asset pipeline",

      bandStack: "Stack",
      stackCatLang: "Languages",
      stackCatEngines: "Engines & 3D",
      stackCatWeb: "Web, Cloud & AI",
      stackCatVcs: "Version Control",

      bandEducation: "Education",
      eduSchool: "Çanakkale Onsekiz Mart University",
      eduDate: "2026 – 2028 (Expected)",
      eduProgram: "Associate Degree in Game Development & Programming (1st Year)",
      eduNote:
        "Game programming, object-oriented programming (C#), algorithms, and 3D modeling.",

      bandLanguages: "Languages",
      langTr: "Turkish",
      levelNative: "Native",
      langEn: "English",
      langDe: "German",

      bandContact: "Contact",
      contactIntro:
        "Reach out directly for internship opportunities, junior developer roles, game projects, or collaborations.",
      labelEmail: "EMAIL",
      labelPhone: "PHONE",
      cvBoxLabel: "RESUME FILES",
      cvBoxDesc:
        "Up-to-date PDF resumes designed with the exact same visual system as this portfolio.",
      cvTrSub: "Turkish · A4 Single Page",
      cvEnSub: "English · A4 Single Page"
    }
  };

  /* ------------------------------------------------------------------------
     STACK METADATA (Strictly grounded in Alperen's CV)
     ------------------------------------------------------------------------ */
  const STACK_INFO = {
    "C#": {
      projects: [{ id: "project-weirdose", label: "Bunch Of Weirdose" }],
      tr: "Unity içinde modüler oyun döngüsü, karakter kontrolü, mini oyun kuralları, tur/skor yönetimi ve nesne yönelimli programlama (ÇOMÜ müfredatı + aktif oyun geliştirme).",
      en: "Modular game loops, character controllers, mini-game rules, round/scoring systems in Unity, and object-oriented programming fundamentals."
    },
    JavaScript: {
      projects: [{ id: "project-examo", label: "Examo" }],
      tr: "Examo’da gerçek sınav süreli deneme simülatörü, optik karne hesaplama, hata defteri, hafıza kartları ve Pomodoro modüllerinin tarayıcı tarafı mantığı.",
      en: "Client-side logic for Examo’s timed mock exam simulator, optical scorecard grading, mistake log, spaced repetition flashcards, and Pomodoro timer."
    },
    Python: {
      projects: [],
      tr: "Algoritma pratikleri, veri işleme ve hızlı betik geliştirme süreçlerinde kullanılan programlama dili.",
      en: "Used for algorithmic problem solving, scripting, and rapid prototyping tasks."
    },
    HTML5: {
      projects: [{ id: "project-examo", label: "Examo" }],
      tr: "Masaüstü, tablet ve mobil uyumlu semantik web arayüzleri ve yazdırılabilir PDF kitapçık şablon yapısı.",
      en: "Semantic browser interfaces across desktop, tablet, and mobile along with printable PDF booklet layouts."
    },
    CSS3: {
      projects: [{ id: "project-examo", label: "Examo" }],
      tr: "Kurulum gerektirmeyen, duyarlı ve okunaklı sınav hazırlık arayüzleri ile konu analiz ekranlarının tasarım sistemi.",
      en: "Responsive layout architecture and clean UI styling for Examo’s exam simulator and analytics views."
    },
    Unity: {
      projects: [{ id: "project-weirdose", label: "Bunch Of Weirdose" }],
      tr: "Bunch Of Weirdose parti oyununda sahne yönetimi, mini oyun döngüleri, UI akışları, fizik ve sahne performansı optimizasyonu.",
      en: "Scene architecture, mini-game loops, UI flows, physics, and frame-rate optimization for Bunch Of Weirdose."
    },
    Godot: {
      projects: [],
      tr: "Oyun motoru mimarisi, 2D/3D sahne düğüm yapısı ve oyun prototipleme çalışmalarında deneyim.",
      en: "Experience with scene-node architecture and rapid 2D/3D game prototyping."
    },
    Blender: {
      projects: [{ id: "project-weirdose", label: "Bunch Of Weirdose" }],
      tr: "Bunch Of Weirdose için oyun içi 3D prototip ve sahne varlıklarının modellenip Unity sahnelerine entegre edilmesi.",
      en: "Modeling 3D prototype and environment assets for Bunch Of Weirdose and integrating them cleanly into Unity."
    },
    Cloudflare: {
      projects: [{ id: "project-examo", label: "Examo" }],
      tr: "examo.com.tr web platformunun kurulum gerektirmeden tüm cihazlarda hızlı erişimle yayına alınması ve barındırılması.",
      en: "Production deployment and fast global delivery for examo.com.tr across desktop, tablet, and mobile."
    },
    "Gemini AI": {
      projects: [{ id: "project-examo", label: "Examo" }],
      tr: "Examo’da yapay zekâ destekli çalışma koçu özellikleri ve hızlı ürün geliştirme döngülerinde aktif kullanım.",
      en: "Powers AI study coaching workflows and rapid feature iteration cycles in Examo."
    },
    Codex: {
      projects: [{ id: "project-examo", label: "Examo" }],
      tr: "Hızlı kod iterasyonu, modül prototipleme ve hata ayıklama iş akışlarında üretkenlik aracı olarak kullanım.",
      en: "Used in rapid coding iteration, module prototyping, and debugging workflows."
    },
    Git: {
      projects: [
        { id: "project-examo", label: "Examo" },
        { id: "project-weirdose", label: "Bunch Of Weirdose" }
      ],
      tr: "Web ve oyun geliştirme süreçlerinde sürüm kontrolü, dal (branch) yönetimi ve düzenli değişiklik takibi.",
      en: "Version control, branching discipline, and structured change tracking across web and game repositories."
    },
    GitHub: {
      projects: [
        { id: "project-examo", label: "Examo" },
        { id: "project-weirdose", label: "Bunch Of Weirdose" }
      ],
      tr: "Examo ekip girişimi ve Bunch Of Weirdose oyun projelerinde kod barındırma ve iş birliği (github.com/swaggeriswell).",
      en: "Repository hosting and team collaboration across Examo and Bunch Of Weirdose (github.com/swaggeriswell)."
    }
  };

  /* ------------------------------------------------------------------------
     EXAMO INTERACTIVE DATA
     ------------------------------------------------------------------------ */
  const OPTIC_QUESTIONS = [
    { id: 1, key: "B", topicTr: "Matematik · Problem", topicEn: "Math · Word Problem" },
    { id: 2, key: "D", topicTr: "Türkçe · Paragraf", topicEn: "Verbal · Reading" },
    { id: 3, key: "A", topicTr: "Matematik · Geometri", topicEn: "Math · Geometry" },
    { id: 4, key: "C", topicTr: "Genel Kültür · Tarih", topicEn: "General · History" },
    { id: 5, key: "E", topicTr: "Türkçe · Dil Bilgisi", topicEn: "Verbal · Grammar" }
  ];
  const OPTIONS = ["A", "B", "C", "D", "E"];
  const opticAnswers = { 1: "B", 2: "D", 3: "C" };
  let opticGraded = false;

  const FLASHCARDS = [
    {
      qTr: "Aralıklı tekrar (Spaced Repetition) hata defteri ile nasıl birlikte çalışır?",
      aTr: "Optik karnede yanlış yapılan sorular otomatik olarak tekrar kuyruğuna alınır ve unutma eğrisine göre yeniden gösterilir.",
      qEn: "How does spaced repetition pair with Examo’s mistake log?",
      aEn: "Missed questions from optical scorecards enter a review queue and resurface along the forgetting curve."
    },
    {
      qTr: "Examo’da net hesaplaması nasıl yapılır?",
      aTr: "ÖSYM sınav formatına uygun olarak her 4 yanlış cevap 1 doğru cevabı götürür; sonuçlar konu bazlı doğruluk oranlarına ayrılır.",
      qEn: "How is net scoring computed in Examo?",
      aEn: "Following Turkish national exam rules, 4 wrong answers deduct 1 correct answer, broken down by topic accuracy."
    },
    {
      qTr: "Yazdırılabilir PDF kitapçık modülü ne işe yarar?",
      aTr: "Öğrencinin seçtiği veya hata defterinde biriken soruları kâğıt üzerinde çözmek üzere düzenli bir sınav kitapçığına dönüştürür.",
      qEn: "What does the printable PDF booklet module generate?",
      aEn: "It compiles targeted sets or mistake-log questions into a clean, print-ready exam booklet for offline practice."
    }
  ];
  let flashIndex = 0;
  let flashFlipped = false;

  const MISTAKES = [
    { id: "m1", tr: "Geometri · Benzerlik Oranı (Soru #3)", en: "Geometry · Triangle Similarity (Q #3)", resolved: false },
    { id: "m2", tr: "Paragraf · Yardımcı Düşünce", en: "Reading · Supporting Idea Inference", resolved: false },
    { id: "m3", tr: "Problemler · Hareket & Hız", en: "Word Problems · Rate & Distance", resolved: true }
  ];

  /* ------------------------------------------------------------------------
     TOAST & CLIPBOARD COPY
     ------------------------------------------------------------------------ */
  let toastTimeout = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.hidden = true;
    }, 2200);
  }

  function setupCopyButtons() {
    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const value = btn.getAttribute("data-copy");
        if (!value) return;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(value);
          } else {
            const tmp = document.createElement("textarea");
            tmp.value = value;
            tmp.style.position = "fixed";
            tmp.style.opacity = "0";
            document.body.appendChild(tmp);
            tmp.select();
            document.execCommand("copy");
            tmp.remove();
          }
          showToast(`${I18N[currentLang].copiedToast} ${value}`);
        } catch {
          showToast(value);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     BILINGUAL ENGINE (TR / EN)
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "tr";
    const dict = I18N[currentLang];

    document.documentElement.lang = currentLang;
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] && typeof dict[key] === "string") {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key] && typeof dict[key] === "string") {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-list]").forEach((el) => {
      const key = el.getAttribute("data-i18n-list");
      const items = dict[key];
      if (Array.isArray(items)) {
        el.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (dict[key]) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const topbarCv = document.getElementById("topbar-cv-link");
    if (topbarCv) {
      topbarCv.href =
        currentLang === "en"
          ? "assets/Alperen_Yesil_CV_EN.pdf"
          : "assets/Alperen_Yesil_CV_TR.pdf";
    }

    renderOpticSheet();
    renderOpticReport();
    renderFlashcard();
    renderMistakeList();
    selectStackTech(activeTech, false);
    refreshGameOverlayCopy();
    updateTimerButtonLabel();
  }

  /* ------------------------------------------------------------------------
     EXAMO WORKBENCH: TABS, OPTIC SIMULATOR, TIMER, FLASHCARDS, MISTAKE LOG
     ------------------------------------------------------------------------ */
  function setupExamoTabs() {
    const tabs = document.querySelectorAll("[data-examo-tab]");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-examo-tab");
        tabs.forEach((t) => {
          const isTarget = t === tab;
          t.classList.toggle("is-active", isTarget);
          t.setAttribute("aria-selected", String(isTarget));
        });
        document.querySelectorAll(".showcase-panel").forEach((panel) => {
          const isMatch = panel.id === `examo-panel-${target}`;
          panel.hidden = !isMatch;
          panel.classList.toggle("is-active", isMatch);
        });
      });
    });
  }

  let timerSeconds = 25 * 60;
  let timerInterval = null;

  function formatClock(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function updateTimerButtonLabel() {
    const btn = document.getElementById("examo-timer-toggle");
    if (!btn) return;
    btn.textContent = timerInterval
      ? I18N[currentLang].timerPause
      : I18N[currentLang].timerStart;
  }

  function setupExamoTimer() {
    const display = document.getElementById("examo-timer");
    const toggle = document.getElementById("examo-timer-toggle");
    if (!display || !toggle) return;

    display.textContent = formatClock(timerSeconds);
    toggle.addEventListener("click", () => {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
      } else {
        timerInterval = setInterval(() => {
          timerSeconds = timerSeconds > 0 ? timerSeconds - 1 : 25 * 60;
          display.textContent = formatClock(timerSeconds);
        }, 1000);
      }
      updateTimerButtonLabel();
    });
  }

  function renderOpticSheet() {
    const container = document.getElementById("optic-rows");
    if (!container) return;

    container.innerHTML = "";
    OPTIC_QUESTIONS.forEach((q) => {
      const row = document.createElement("div");
      row.className = "optic-row";

      const num = document.createElement("span");
      num.className = "optic-qnum";
      num.textContent = `0${q.id}`;

      const topic = document.createElement("span");
      topic.className = "optic-topic";
      topic.textContent = currentLang === "en" ? q.topicEn : q.topicTr;

      const bubbles = document.createElement("div");
      bubbles.className = "optic-bubbles";

      OPTIONS.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "bubble-btn";
        btn.textContent = opt;
        btn.setAttribute("aria-label", `Q${q.id} ${opt}`);

        const picked = opticAnswers[q.id];
        if (!opticGraded) {
          if (picked === opt) btn.classList.add("is-picked");
        } else {
          if (opt === q.key) {
            btn.classList.add("is-correct");
          } else if (picked === opt && picked !== q.key) {
            btn.classList.add("is-wrong");
          }
        }

        btn.addEventListener("click", () => {
          opticGraded = false;
          if (opticAnswers[q.id] === opt) {
            delete opticAnswers[q.id];
          } else {
            opticAnswers[q.id] = opt;
          }
          renderOpticSheet();
          renderOpticReport();
        });

        bubbles.appendChild(btn);
      });

      row.append(num, topic, bubbles);
      container.appendChild(row);
    });
  }

  function renderOpticReport() {
    const elCorrect = document.getElementById("metric-correct");
    const elWrong = document.getElementById("metric-wrong");
    const elNet = document.getElementById("metric-net");
    const bars = document.getElementById("topic-bars");
    const hint = document.getElementById("optic-hint");
    if (!elCorrect || !elWrong || !elNet || !bars || !hint) return;

    if (!opticGraded) {
      elCorrect.textContent = "—";
      elWrong.textContent = "—";
      elNet.textContent = "—";
      hint.textContent = I18N[currentLang].opticHint;
      bars.innerHTML = "";
      return;
    }

    let correct = 0;
    let wrong = 0;
    const topicStats = {};

    OPTIC_QUESTIONS.forEach((q) => {
      const label = (currentLang === "en" ? q.topicEn : q.topicTr).split(" · ")[0];
      if (!topicStats[label]) topicStats[label] = { ok: 0, total: 0 };
      topicStats[label].total += 1;

      const picked = opticAnswers[q.id];
      if (picked === q.key) {
        correct += 1;
        topicStats[label].ok += 1;
      } else if (picked) {
        wrong += 1;
      }
    });

    const net = Math.max(0, correct - wrong * 0.25);
    elCorrect.textContent = String(correct);
    elWrong.textContent = String(wrong);
    elNet.textContent = net.toFixed(2);
    hint.textContent = I18N[currentLang].opticGradedHint;

    bars.innerHTML = Object.entries(topicStats)
      .map(([name, st]) => {
        const pct = Math.round((st.ok / st.total) * 100);
        const perfectClass = pct === 100 ? " is-perfect" : "";
        return `
          <div class="topic-bar-item">
            <div class="topic-bar-meta">
              <span>${name}</span>
              <span class="mono-muted">${st.ok}/${st.total} (${pct}%)</span>
            </div>
            <div class="topic-bar-track">
              <div class="topic-bar-fill${perfectClass}" style="width:${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function setupOpticActions() {
    const gradeBtn = document.getElementById("optic-grade-btn");
    const resetBtn = document.getElementById("optic-reset-btn");
    if (gradeBtn) {
      gradeBtn.addEventListener("click", () => {
        opticGraded = true;
        renderOpticSheet();
        renderOpticReport();
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        Object.keys(opticAnswers).forEach((k) => delete opticAnswers[k]);
        opticGraded = false;
        renderOpticSheet();
        renderOpticReport();
      });
    }
  }

  function renderFlashcard() {
    const card = FLASHCARDS[flashIndex];
    const btn = document.getElementById("flashcard-btn");
    const sideTag = document.getElementById("flash-side-tag");
    const text = document.getElementById("flash-text");
    const counter = document.getElementById("flash-counter");
    if (!btn || !sideTag || !text || !counter) return;

    const hint = btn.querySelector(".flash-hint");
    btn.classList.toggle("is-flipped", flashFlipped);
    btn.setAttribute("aria-pressed", String(flashFlipped));
    counter.textContent = `${flashIndex + 1} / ${FLASHCARDS.length}`;

    if (flashFlipped) {
      sideTag.textContent = I18N[currentLang].flashSideA;
      text.textContent = currentLang === "en" ? card.aEn : card.aTr;
      if (hint) hint.textContent = I18N[currentLang].flashFlipBack;
    } else {
      sideTag.textContent = I18N[currentLang].flashSideQ;
      text.textContent = currentLang === "en" ? card.qEn : card.qTr;
      if (hint) hint.textContent = I18N[currentLang].flashFlipHint;
    }
  }

  function renderMistakeList() {
    const ul = document.getElementById("mistake-list");
    if (!ul) return;
    ul.innerHTML = "";

    MISTAKES.forEach((m) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `mistake-item${m.resolved ? " is-resolved" : ""}`;
      btn.innerHTML = `
        <span class="mistake-title">${currentLang === "en" ? m.en : m.tr}</span>
        <span class="mistake-status">${
          m.resolved ? I18N[currentLang].mistakeResolved : I18N[currentLang].mistakePending
        }</span>
      `;
      btn.addEventListener("click", () => {
        m.resolved = !m.resolved;
        renderMistakeList();
      });
      li.appendChild(btn);
      ul.appendChild(li);
    });
  }

  function setupFlashcards() {
    const btn = document.getElementById("flashcard-btn");
    const prev = document.getElementById("flash-prev");
    const next = document.getElementById("flash-next");
    if (btn) {
      btn.addEventListener("click", () => {
        flashFlipped = !flashFlipped;
        renderFlashcard();
      });
    }
    if (prev) {
      prev.addEventListener("click", () => {
        flashIndex = (flashIndex - 1 + FLASHCARDS.length) % FLASHCARDS.length;
        flashFlipped = false;
        renderFlashcard();
      });
    }
    if (next) {
      next.addEventListener("click", () => {
        flashIndex = (flashIndex + 1) % FLASHCARDS.length;
        flashFlipped = false;
        renderFlashcard();
      });
    }
  }

  /* ------------------------------------------------------------------------
     BUNCH OF WEIRDOSE: PLAYABLE MINI-GAME LOOP SANDBOX
     ------------------------------------------------------------------------ */
  const game = {
    canvas: null,
    ctx: null,
    width: 760,
    height: 250,
    state: "LOBBY", // LOBBY | COUNTDOWN | ACTIVE | ROUND_END
    endReason: null, // "hit" | "time"
    countdown: 0,
    timeLeft: 20,
    score: 0,
    best: 0,
    lastTs: 0,
    player: { x: 140, y: 125, r: 10, speed: 245 },
    target: { x: 520, y: 125, r: 8, pulse: 0 },
    hazards: [],
    keys: new Set(),
    pointer: { active: false, x: 140, y: 125 }
  };

  function spawnTarget() {
    const pad = 34;
    for (let i = 0; i < 12; i += 1) {
      const x = pad + Math.random() * (game.width - pad * 2);
      const y = pad + Math.random() * (game.height - pad * 2);
      const dx = x - game.player.x;
      const dy = y - game.player.y;
      if (Math.hypot(dx, dy) > 90) {
        game.target.x = x;
        game.target.y = y;
        return;
      }
    }
    game.target.x = game.width * 0.72;
    game.target.y = game.height * 0.5;
  }

  function createHazards() {
    return [
      { x: game.width * 0.45, y: 60, vx: 130, vy: 95, r: 9 },
      { x: game.width * 0.75, y: 185, vx: -155, vy: -85, r: 9 },
      { x: game.width * 0.62, y: 120, vx: 105, vy: -140, r: 8 }
    ];
  }

  function updateGameHud() {
    const st = document.getElementById("game-state");
    const sc = document.getElementById("game-score");
    const bs = document.getElementById("game-best");
    const tm = document.getElementById("game-time");
    if (st) st.textContent = game.state;
    if (sc) sc.textContent = String(game.score).padStart(2, "0");
    if (bs) bs.textContent = String(game.best).padStart(2, "0");
    if (tm) tm.textContent = `${Math.max(0, game.timeLeft).toFixed(1)}s`;
  }

  function refreshGameOverlayCopy() {
    const overlay = document.getElementById("game-overlay");
    const title = document.getElementById("game-overlay-title");
    const sub = document.getElementById("game-overlay-sub");
    const btn = document.getElementById("game-overlay-btn");
    const headBtn = document.getElementById("game-start-btn");
    if (!overlay || !title || !sub || !btn || !headBtn) return;

    const d = I18N[currentLang];
    if (game.state === "LOBBY") {
      overlay.hidden = false;
      title.textContent = d.gameReadyTitle;
      sub.textContent = d.gameReadySub;
      btn.textContent = d.gameStart;
      headBtn.textContent = d.gameStart;
    } else if (game.state === "ROUND_END") {
      overlay.hidden = false;
      title.textContent =
        game.endReason === "hit" ? d.gameEndHitTitle : d.gameEndTimeTitle;
      sub.textContent = d.gameEndSub(game.score, game.best);
      btn.textContent = d.gameRestart;
      headBtn.textContent = d.gameRestart;
    } else {
      overlay.hidden = true;
      headBtn.textContent = d.gameRestart;
    }
  }

  function startGameRound() {
    game.player.x = game.width * 0.2;
    game.player.y = game.height * 0.5;
    game.pointer.active = false;
    game.score = 0;
    game.timeLeft = 20.0;
    game.countdown = 1.6;
    game.endReason = null;
    game.hazards = createHazards();
    spawnTarget();
    game.state = "COUNTDOWN";
    updateGameHud();
    refreshGameOverlayCopy();
  }

  function endGameRound(reason) {
    game.state = "ROUND_END";
    game.endReason = reason;
    if (game.score > game.best) game.best = game.score;
    updateGameHud();
    refreshGameOverlayCopy();
  }

  function resizeGameCanvas() {
    if (!game.canvas) return;
    const rect = game.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(300, Math.round(rect.width));
    const h = 250;
    game.width = w;
    game.height = h;
    game.canvas.width = Math.round(w * dpr);
    game.canvas.height = Math.round(h * dpr);
    game.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawArena() {
    const ctx = game.ctx;
    if (!ctx) return;
    const w = game.width;
    const h = game.height;

    ctx.clearRect(0, 0, w, h);

    // Subtle Swiss architectural grid
    ctx.strokeStyle = "#f4f4f5";
    ctx.lineWidth = 1;
    const step = 28;
    ctx.beginPath();
    for (let x = step; x < w; x += step) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
    }
    for (let y = step; y < h; y += step) {
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
    }
    ctx.stroke();

    // Arena boundary inner frame
    ctx.strokeStyle = "#e4e4e7";
    ctx.strokeRect(10.5, 10.5, w - 21, h - 21);

    // Target token (Emerald)
    const pulseR = game.target.r + Math.sin(game.target.pulse * 5) * 2;
    ctx.fillStyle = "rgba(16, 185, 129, 0.16)";
    ctx.beginPath();
    ctx.arc(game.target.x, game.target.y, pulseR + 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#10b981";
    ctx.beginPath();
    ctx.arc(game.target.x, game.target.y, game.target.r, 0, Math.PI * 2);
    ctx.fill();

    // Hazards (monochrome rotated diamonds with crisp danger stroke)
    game.hazards.forEach((hz) => {
      ctx.save();
      ctx.translate(hz.x, hz.y);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#ef4444";
      ctx.lineWidth = 2;
      const s = hz.r * 1.35;
      ctx.fillRect(-s / 2, -s / 2, s, s);
      ctx.strokeRect(-s / 2, -s / 2, s, s);
      ctx.restore();
    });

    // Player block (#09090b)
    ctx.fillStyle = "#09090b";
    ctx.beginPath();
    ctx.arc(game.player.x, game.player.y, game.player.r, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(game.player.x, game.player.y, 3.2, 0, Math.PI * 2);
    ctx.stroke();

    // Countdown banner
    if (game.state === "COUNTDOWN") {
      ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#09090b";
      ctx.font = '700 32px "JetBrains Mono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const label = game.countdown > 0.45 ? String(Math.ceil(game.countdown)) : "GO";
      ctx.fillText(label, w / 2, h / 2);
    }
  }

  function stepGame(ts) {
    if (!game.lastTs) game.lastTs = ts;
    const dt = Math.min((ts - game.lastTs) / 1000, 0.05);
    game.lastTs = ts;

    game.target.pulse += dt;

    if (game.state === "COUNTDOWN") {
      game.countdown -= dt;
      if (game.countdown <= 0) {
        game.state = "ACTIVE";
        updateGameHud();
      }
    } else if (game.state === "ACTIVE") {
      game.timeLeft -= dt;
      if (game.timeLeft <= 0) {
        game.timeLeft = 0;
        endGameRound("time");
      } else {
        // Player movement (Keyboard OR Pointer follow)
        let vx = 0;
        let vy = 0;
        if (game.keys.has("ArrowUp") || game.keys.has("w")) vy -= 1;
        if (game.keys.has("ArrowDown") || game.keys.has("s")) vy += 1;
        if (game.keys.has("ArrowLeft") || game.keys.has("a")) vx -= 1;
        if (game.keys.has("ArrowRight") || game.keys.has("d")) vx += 1;

        if (vx !== 0 || vy !== 0) {
          game.pointer.active = false;
          const mag = Math.hypot(vx, vy);
          game.player.x += (vx / mag) * game.player.speed * dt;
          game.player.y += (vy / mag) * game.player.speed * dt;
        } else if (game.pointer.active) {
          const dx = game.pointer.x - game.player.x;
          const dy = game.pointer.y - game.player.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 3) {
            const stepDist = Math.min(dist, game.player.speed * 1.15 * dt);
            game.player.x += (dx / dist) * stepDist;
            game.player.y += (dy / dist) * stepDist;
          }
        }

        const margin = 22;
        game.player.x = Math.max(margin, Math.min(game.width - margin, game.player.x));
        game.player.y = Math.max(margin, Math.min(game.height - margin, game.player.y));

        // Update hazards (speed scales gently with score)
        const speedBoost = 1 + Math.min(game.score * 0.04, 0.45);
        for (const hz of game.hazards) {
          hz.x += hz.vx * speedBoost * dt;
          hz.y += hz.vy * speedBoost * dt;
          if (hz.x < margin || hz.x > game.width - margin) {
            hz.vx *= -1;
            hz.x = Math.max(margin, Math.min(game.width - margin, hz.x));
          }
          if (hz.y < margin || hz.y > game.height - margin) {
            hz.vy *= -1;
            hz.y = Math.max(margin, Math.min(game.height - margin, hz.y));
          }
          const hitDist = Math.hypot(hz.x - game.player.x, hz.y - game.player.y);
          if (hitDist < hz.r + game.player.r - 2) {
            endGameRound("hit");
            break;
          }
        }

        // Collect target
        if (game.state === "ACTIVE") {
          const tDist = Math.hypot(
            game.target.x - game.player.x,
            game.target.y - game.player.y
          );
          if (tDist < game.target.r + game.player.r + 3) {
            game.score += 1;
            if (game.score > game.best) game.best = game.score;
            spawnTarget();
          }
          updateGameHud();
        }
      }
    }

    drawArena();
    requestAnimationFrame(stepGame);
  }

  function setupGameSandbox() {
    game.canvas = document.getElementById("game-canvas");
    if (!game.canvas) return;
    game.ctx = game.canvas.getContext("2d");
    resizeGameCanvas();
    game.hazards = createHazards();
    spawnTarget();

    window.addEventListener("resize", resizeGameCanvas);

    const startBtn = document.getElementById("game-start-btn");
    const overlayBtn = document.getElementById("game-overlay-btn");
    if (startBtn) startBtn.addEventListener("click", startGameRound);
    if (overlayBtn) overlayBtn.addEventListener("click", startGameRound);

    window.addEventListener("keydown", (e) => {
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (
        game.state === "ACTIVE" &&
        ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "w", "a", "s", "d"].includes(k)
      ) {
        if (e.key.startsWith("Arrow")) e.preventDefault();
        game.keys.add(k);
      }
    });

    window.addEventListener("keyup", (e) => {
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      game.keys.delete(k);
    });

    const updatePointer = (e) => {
      if (game.state !== "ACTIVE") return;
      const rect = game.canvas.getBoundingClientRect();
      game.pointer.x = e.clientX - rect.left;
      game.pointer.y = e.clientY - rect.top;
      game.pointer.active = true;
    };

    game.canvas.addEventListener("pointerdown", updatePointer);
    game.canvas.addEventListener("pointermove", (e) => {
      if (e.buttons > 0 || e.pointerType === "mouse") {
        updatePointer(e);
      }
    });

    updateGameHud();
    refreshGameOverlayCopy();
    requestAnimationFrame(stepGame);
  }

  /* ------------------------------------------------------------------------
     INTERACTIVE STACK MATRIX & CROSS-TAG SYNC
     ------------------------------------------------------------------------ */
  let activeTech = "C#";

  function selectStackTech(tech, scrollToInspector = false) {
    if (!STACK_INFO[tech]) return;
    activeTech = tech;

    document.querySelectorAll(".tag-btn[data-tech]").forEach((btn) => {
      btn.classList.toggle("is-selected", btn.getAttribute("data-tech") === tech);
    });

    const info = STACK_INFO[tech];
    const techEl = document.getElementById("inspector-tech");
    const descEl = document.getElementById("inspector-desc");
    const projEl = document.getElementById("inspector-projects");
    if (!techEl || !descEl || !projEl) return;

    techEl.textContent = tech;
    descEl.textContent = currentLang === "en" ? info.en : info.tr;

    if (info.projects.length > 0) {
      projEl.innerHTML = info.projects
        .map((p) => `<a class="inspector-jump" href="#${p.id}">${p.label} ↑</a>`)
        .join("");
    } else {
      projEl.innerHTML = `<span class="mono-muted">${
        currentLang === "en" ? "Core Skill" : "Temel Yetkinlik"
      }</span>`;
    }

    if (scrollToInspector) {
      const inspector = document.getElementById("stack-inspector");
      if (inspector) {
        inspector.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  }

  function setupStackButtons() {
    document.querySelectorAll(".tag-btn[data-tech]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tech = btn.getAttribute("data-tech");
        const isInProject = Boolean(btn.closest(".project"));
        selectStackTech(tech, isInProject);
      });
    });
  }

  /* ------------------------------------------------------------------------
     SCROLL SPY FOR TOPBAR NAV
     ------------------------------------------------------------------------ */
  function setupScrollSpy() {
    const links = Array.from(document.querySelectorAll(".nav-links a"));
    const sections = links
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    if (!("IntersectionObserver" in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            links.forEach((a) => {
              a.classList.toggle("is-current", a.getAttribute("href") === id);
            });
          }
        });
      },
      { rootMargin: "-25% 0px -65% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  /* ------------------------------------------------------------------------
     BOOTSTRAP
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    setupCopyButtons();
    setupExamoTabs();
    setupExamoTimer();
    setupOpticActions();
    setupFlashcards();
    setupStackButtons();
    setupGameSandbox();
    setupScrollSpy();

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.getAttribute("data-lang"));
      });
    });

    applyLanguage("tr");
  });
})();
