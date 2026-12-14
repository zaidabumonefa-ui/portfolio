/* ==========================================================================
   i18n — Arabic / English translations
   ========================================================================== */
(function () {
  "use strict";

  const translations = {
    ar: {
      "meta.title": "زيد أبو منيفة — مطوّر ويب",
      "meta.desc": "موقع شخصي ثنائي اللغة للمطوّر زيد أبو منيفة: نبذة، مهارات، مشاريع، ووسائل تواصل.",

      "nav.about": "نبذة",
      "nav.skills": "المهارات",
      "nav.projects": "المشاريع",
      "nav.contact": "تواصل",

      "hero.badge": "متاح للعمل الحر والمشاريع الجديدة",
      "hero.hi": "مرحباً، أنا",
      "hero.name": "زيد أبو منيفة",
      "hero.role": "مطوّر واجهات أمامية أبني تجارب ويب سريعة، أنيقة، وسهلة الاستخدام.",
      "hero.desc": "أحوّل الأفكار إلى مواقع وتطبيقات ويب متكاملة باستخدام HTML وCSS وJavaScript وأدوات حديثة، مع اهتمام خاص بالتفاصيل، الأداء، وتجربة المستخدم.",
      "hero.cta1": "شاهد أعمالي",
      "hero.cta2": "تواصل معي",
      "hero.cardFoot": "جاهز للبناء والتجربة",
      "hero.chip1": "أداء عالٍ",
      "hero.chip2": "تصميم متجاوب",

      "about.tag": "نبذة عني",
      "about.title": "من أنا؟",
      "about.p1": "أنا مطوّر ويب شغوف ببناء واجهات نظيفة وسريعة. بدأت رحلتي في البرمجة بدافع الفضول لمعرفة كيف تعمل المواقع، ثم تحوّل هذا الفضول إلى شغف يومي بكتابة الكود وتحسين تجربة المستخدم.",
      "about.p2": "أعمل على تحويل التصاميم إلى صفحات حيّة متجاوبة مع جميع الشاشات، مع التركيز على الوصولية، سهولة الصيانة، والأداء. أتعلّم باستمرار وأستمتع بحل المشكلات وتحويل الأفكار المعقّدة إلى واجهات بسيطة.",
      "about.fact1.k": "التخصص",
      "about.fact1.v": "تطوير الواجهات الأمامية",
      "about.fact2.k": "الخبرة",
      "about.fact2.v": "مشاريع ويب متكاملة",
      "about.fact3.k": "الاهتمام",
      "about.fact3.v": "تجربة المستخدم والأداء",
      "about.fact4.k": "اللغة",
      "about.fact4.v": "العربية والإنجليزية",
      "about.name": "زيد أبو منيفة",
      "about.role": "مطوّر واجهات أمامية",

      "skills.tag": "ما أتقنه",
      "skills.title": "المهارات والأدوات",
      "skills.sub": "مجموعة التقنيات التي أستخدمها لبناء مشاريع الويب.",
      "skills.s1.title": "تطوير الواجهات",
      "skills.s1.desc": "بناء صفحات سريعة ومتجاوبة باستخدام أحدث معايير الويب.",
      "skills.s2.title": "أدوات التطوير",
      "skills.s2.desc": "إدارة الكود والتعاون والنشر بأدوات احترافية.",
      "skills.s3.title": "التصميم والتجربة",
      "skills.s3.desc": "تحويل الأفكار إلى واجهات واضحة وجميلة وسهلة الاستخدام.",

      "projects.tag": "أعمالي",
      "projects.title": "مشاريع مختارة",
      "projects.sub": "نماذج من المشاريع التي عملت عليها — يمكنك استبدالها بمشاريعك الخاصة.",
      "projects.p1.title": "متجر إلكتروني",
      "projects.p1.desc": "واجهة متجر حديثة مع سلة تسوق، تصفية منتجات، وتصميم متجاوب بالكامل.",
      "projects.p2.title": "لوحة تحكم",
      "projects.p2.desc": "لوحة إحصاءات تفاعلية تعرض البيانات في رسوم بيانية وبطاقات واضحة.",
      "projects.p3.title": "موقع شخصي",
      "projects.p3.desc": "موقع بورتفوليو ثنائي اللغة مع وضع ليلي وتصميم عصري خفيف وسريع.",
      "projects.code": "الكود",
      "projects.demo": "معاينة",

      "contact.tag": "لنعمل معاً",
      "contact.title": "هل لديك فكرة أو مشروع؟",
      "contact.desc": "أنا منفتح على الفرص الجديدة والتعاون في المشاريع. راسلني وسأرد عليك في أقرب وقت.",

      "form.name": "الاسم",
      "form.namePh": "اسمك الكريم",
      "form.email": "البريد الإلكتروني",
      "form.emailPh": "you@example.com",
      "form.message": "رسالتك",
      "form.messagePh": "اكتب رسالتك هنا...",
      "form.send": "إرسال الرسالة",
      "form.required": "يرجى تعبئة جميع الحقول المطلوبة.",
      "form.invalidEmail": "يرجى إدخال بريد إلكتروني صحيح.",
      "form.success": "تم تجهيز رسالتك في تطبيق البريد. شكراً لتواصلك!",

      "footer.made": "صُمّم وبُرمج بـ",
      "footer.by": "بواسطة زيد أبو منيفة"
    },

    en: {
      "meta.title": "Zaid Abu Monefa — Frontend Developer",
      "meta.desc": "Bilingual personal portfolio of Zaid Abu Monefa: about, skills, projects and contact.",

      "nav.about": "About",
      "nav.skills": "Skills",
      "nav.projects": "Projects",
      "nav.contact": "Contact",

      "hero.badge": "Available for freelance & new projects",
      "hero.hi": "Hi, I'm",
      "hero.name": "Zaid Abu Monefa",
      "hero.role": "A frontend developer building fast, elegant and easy-to-use web experiences.",
      "hero.desc": "I turn ideas into complete websites and web apps using HTML, CSS, JavaScript and modern tools — with a strong focus on detail, performance and user experience.",
      "hero.cta1": "View my work",
      "hero.cta2": "Get in touch",
      "hero.cardFoot": "Ready to build & ship",
      "hero.chip1": "High performance",
      "hero.chip2": "Responsive design",

      "about.tag": "About me",
      "about.title": "Who am I?",
      "about.p1": "I'm a web developer passionate about building clean and fast interfaces. My journey started out of curiosity about how websites work, and that curiosity grew into a daily passion for writing code and improving user experience.",
      "about.p2": "I turn designs into living, responsive pages that work on every screen, focusing on accessibility, maintainability and performance. I keep learning and enjoy solving problems and turning complex ideas into simple interfaces.",
      "about.fact1.k": "Focus",
      "about.fact1.v": "Frontend development",
      "about.fact2.k": "Experience",
      "about.fact2.v": "End-to-end web projects",
      "about.fact3.k": "Interests",
      "about.fact3.v": "UX & performance",
      "about.fact4.k": "Languages",
      "about.fact4.v": "Arabic & English",
      "about.name": "Zaid Abu Monefa",
      "about.role": "Frontend Developer",

      "skills.tag": "What I do",
      "skills.title": "Skills & Tools",
      "skills.sub": "The technologies I use to build web projects.",
      "skills.s1.title": "Frontend Development",
      "skills.s1.desc": "Building fast, responsive pages with modern web standards.",
      "skills.s2.title": "Developer Tools",
      "skills.s2.desc": "Managing code, collaboration and deployment with pro tools.",
      "skills.s3.title": "Design & UX",
      "skills.s3.desc": "Turning ideas into clear, beautiful and usable interfaces.",

      "projects.tag": "My work",
      "projects.title": "Selected Projects",
      "projects.sub": "Samples of projects I've worked on — swap them for your own.",
      "projects.p1.title": "E-commerce Store",
      "projects.p1.desc": "A modern storefront with a shopping cart, product filtering and a fully responsive layout.",
      "projects.p2.title": "Analytics Dashboard",
      "projects.p2.desc": "An interactive dashboard presenting data through charts and clear stat cards.",
      "projects.p3.title": "Personal Portfolio",
      "projects.p3.desc": "A bilingual portfolio with dark mode and a light, modern, fast design.",
      "projects.code": "Code",
      "projects.demo": "Live demo",

      "contact.tag": "Let's work together",
      "contact.title": "Have an idea or a project?",
      "contact.desc": "I'm open to new opportunities and collaborations. Send me a message and I'll get back to you soon.",

      "form.name": "Name",
      "form.namePh": "Your name",
      "form.email": "Email",
      "form.emailPh": "you@example.com",
      "form.message": "Message",
      "form.messagePh": "Write your message here...",
      "form.send": "Send message",
      "form.required": "Please fill in all required fields.",
      "form.invalidEmail": "Please enter a valid email address.",
      "form.success": "Your message is ready in your email app. Thanks for reaching out!",

      "footer.made": "Designed & built with",
      "footer.by": "by Zaid Abu Monefa"
    }
  };

  const STORAGE_KEY = "portfolio-lang";

  function getInitialLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "ar" || saved === "en") return saved;
    return "ar";
  }

  function applyLanguage(lang) {
    const dict = translations[lang] || translations.ar;
    const html = document.documentElement;

    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    localStorage.setItem(STORAGE_KEY, lang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });

    const titleEl = document.querySelector("title");
    if (titleEl) titleEl.textContent = dict["meta.title"];

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute("content", dict["meta.desc"]);

    const langLabel = document.getElementById("langLabel");
    if (langLabel) langLabel.textContent = lang === "ar" ? "EN" : "ع";

    document.dispatchEvent(new CustomEvent("languagechange", { detail: { lang } }));
  }

  window.i18n = {
    applyLanguage,
    getInitialLang,
    t(key) {
      const lang = document.documentElement.lang || "ar";
      return (translations[lang] || translations.ar)[key] || key;
    }
  };
})();
