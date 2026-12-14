/* ==========================================================================
   main.js — theme, language, navigation, animations, form
   ========================================================================== */
(function () {
  "use strict";

  const html = document.documentElement;
  const header = document.getElementById("siteHeader");
  const nav = document.getElementById("nav");
  const menuBtn = document.getElementById("menuBtn");
  const themeToggle = document.getElementById("themeToggle");
  const langToggle = document.getElementById("langToggle");
  const progressBar = document.getElementById("progressBar");
  const toTop = document.getElementById("toTop");
  const form = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");

  /* ---------- Theme ---------- */
  function getPreferredTheme() {
    const saved = localStorage.getItem("portfolio-theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function setTheme(theme) {
    html.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#080b16" : "#f6f7fb");
  }

  setTheme(getPreferredTheme());

  themeToggle.addEventListener("click", () => {
    setTheme(html.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  /* ---------- Language ---------- */
  window.i18n.applyLanguage(window.i18n.getInitialLang());

  langToggle.addEventListener("click", () => {
    window.i18n.applyLanguage(html.lang === "ar" ? "en" : "ar");
  });

  /* ---------- Mobile menu ---------- */
  function closeMenu() {
    nav.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
  }

  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });

  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) closeMenu();
  });

  document.addEventListener("click", (e) => {
    if (!nav.contains(e.target) && !menuBtn.contains(e.target)) closeMenu();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  /* ---------- Scroll: header, progress, back-to-top ---------- */
  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 12);

    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";

    toTop.classList.toggle("is-visible", y > 600);
    updateActiveNav();
  }

  window.addEventListener("scroll", onScroll, { passive: true });

  toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- Active nav link ---------- */
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  function updateActiveNav() {
    const offset = window.scrollY + 140;
    let current = sections[0] ? sections[0].id : "";
    sections.forEach((sec) => {
      if (sec.offsetTop <= offset) current = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === "#" + current);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el, i) => {
      el.style.transitionDelay = (i % 4) * 70 + "ms";
      observer.observe(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Contact form (mailto) ---------- */
  const EMAIL = "abumonefa@gmail.com";

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.elements.namedItem("name").value.trim();
    const email = form.elements.namedItem("email").value.trim();
    const message = form.elements.namedItem("message").value.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    formNote.classList.remove("is-error");

    if (!name || !email || !message) {
      formNote.textContent = window.i18n.t("form.required");
      formNote.classList.add("is-error");
      return;
    }

    if (!emailOk) {
      formNote.textContent = window.i18n.t("form.invalidEmail");
      formNote.classList.add("is-error");
      return;
    }

    const subject = encodeURIComponent("Portfolio contact from " + name);
    const body = encodeURIComponent(message + "\n\n— " + name + " (" + email + ")");
    window.location.href = "mailto:" + EMAIL + "?subject=" + subject + "&body=" + body;

    formNote.textContent = window.i18n.t("form.success");
    form.reset();
  });

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Init ---------- */
  onScroll();
  window.addEventListener("resize", onScroll, { passive: true });
})();
