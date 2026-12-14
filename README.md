# Zaid — Personal Portfolio

موقع شخصي (بورتفوليو) ثنائي اللغة — عربي/إنجليزي — مبني بـ HTML وCSS وJavaScript فقط، بدون أي أدوات بناء. جاهز للنشر على GitHub Pages.

A bilingual (Arabic/English) personal portfolio built with plain HTML, CSS and JavaScript — no build step. Ready to deploy on GitHub Pages.

---

## ✨ المزايا / Features

- 🌍 تبديل فوري بين العربية (RTL) والإنجليزية (LTR) مع حفظ الاختيار.
- 🌙/☀️ وضع ليلي/نهاري يتبع إعدادات النظام ويمكن تبديله يدوياً.
- 📱 تصميم متجاوب بالكامل (جوال، تابلت، سطح مكتب).
- ✨ حركات ظهور عند التمرير، شريط تقدّم للقراءة، وتحديد تلقائي للقسم النشط.
- ✉️ نموذج تواصل يفتح تطبيق البريد لديك (لا يحتاج خادم).
- ⚡ بدون مكتبات خارجية — تحميل سريع جداً.

## 📁 البنية / Structure

```
portfolio/
├── index.html
├── assets/
│   ├── css/styles.css
│   ├── js/i18n.js        # النصوص والترجمات / translations
│   ├── js/main.js        # التفاعلات / interactions
│   └── favicon.svg
├── .nojekyll
└── README.md
```

## 🚀 التشغيل محلياً / Run locally

ببساطة افتح `index.html` في المتصفح، أو شغّل خادم محلي:

```bash
# Python
python -m http.server 8080

# أو Node.js
npx serve .
```

ثم افتح: `http://localhost:8080`

## ✏️ التخصيص / Customize

| ما تريد تغييره | المكان |
| --- | --- |
| الاسم، النبذة، المهارات، المشاريع | `index.html` + `assets/js/i18n.js` |
| البريد الإلكتروني | ابحث عن `abumonefa@gmail.com` في `index.html` و `assets/js/main.js` |
| رابط GitHub | ابحث عن `github.com/zaidabumonefa-ui` |
| الألوان والخطوط | متغيّرات `:root` في `assets/css/styles.css` |
| الصورة الشخصية | استبدل `.avatar-initials` بصورة `<img>` داخل `index.html` |

> ملاحظة: النصوص موجودة في `i18n.js` لكل لغة، لذا عدّل النص العربي والإنجليزي معاً.

## 🌐 النشر على GitHub Pages

1. ارفع المشروع إلى مستودع على GitHub.
2. من المستودع: **Settings → Pages**.
3. اختر **Source: Deploy from a branch** ثم **Branch: main** والمجلد **/ (root)**.
4. احفظ، وسيظهر الموقع على:

```
https://<username>.github.io/<repo-name>/
```

## 📄 الترخيص

MIT — استخدمه وعدّله كما تشاء.
