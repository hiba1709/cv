"use strict";

/* =========================================================
   1. PHOTO : affiche les initiales si l'image est introuvable
   ========================================================= */
function initPhotoFallback() {
  const photo = document.getElementById("profile-photo");
  const fallback = document.getElementById("photo-fallback");

  photo.addEventListener("error", () => {
    photo.hidden = true;
    fallback.hidden = false;
  });
}

/* =========================================================
   2. BARRES DE COMPÉTENCES : animation à l'apparition
   ========================================================= */
function initSkillBars() {
  const bars = document.querySelectorAll(".bar-fill");

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          bar.style.width = bar.dataset.level + "%";
          obs.unobserve(bar);
        }
      });
    },
    { threshold: 0.4 }
  );

  bars.forEach((bar) => observer.observe(bar));
}

/* =========================================================
   3. THÈME CLAIR / SOMBRE (mémorisé dans le navigateur)
   ========================================================= */
function initThemeToggle() {
  const button = document.getElementById("theme-toggle");

  const applyTheme = (isDark) => {
    document.body.classList.toggle("dark", isDark);
    button.textContent = isDark ? "☀️ Mode clair" : "🌙 Mode sombre";
  };

  let saved = null;
  try {
    saved = localStorage.getItem("cv-theme");
  } catch (e) {
    /* stockage indisponible : on ignore */
  }
  applyTheme(saved === "dark");

  button.addEventListener("click", () => {
    const isDark = !document.body.classList.contains("dark");
    applyTheme(isDark);
    try {
      localStorage.setItem("cv-theme", isDark ? "dark" : "light");
    } catch (e) {
      /* ignore */
    }
  });
}

/* =========================================================
   4. IMPRESSION / EXPORT PDF
   ========================================================= */
function initPrintButton() {
  document.getElementById("print-btn").addEventListener("click", () => {
    // Remplit les barres avant l'impression
    document.querySelectorAll(".bar-fill").forEach((bar) => {
      bar.style.width = bar.dataset.level + "%";
    });
    window.print();
  });
}

/* =========================================================
   5. ANNÉE DANS LE PIED DE PAGE
   ========================================================= */
function initYear() {
  document.getElementById("year").textContent = new Date().getFullYear();
}

/* =========================================================
   INITIALISATION
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  initPhotoFallback();
  initSkillBars();
  initThemeToggle();
  initPrintButton();
  initYear();
});
