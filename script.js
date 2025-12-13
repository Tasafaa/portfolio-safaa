// Nettoie l'URL (enlève utm_*, etc.) sans recharger la page
(() => {
  const url = new URL(window.location.href);
  let changed = false;

  // Supprime tous les paramètres qui commencent par "utm_"
  [...url.searchParams.keys()].forEach((k) => {
    if (k.toLowerCase().startsWith("utm_")) {
      url.searchParams.delete(k);
      changed = true;
    }
  });

  if (changed) {
    const clean = url.pathname + (url.search ? `?${url.searchParams.toString()}` : "") + url.hash;
    window.history.replaceState({}, document.title, clean);
  }
})();

// Mise à jour automatique de l'année dans le footer
document.addEventListener("DOMContentLoaded", () => {
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Menu mobile
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navToggle.classList.toggle("open");
      navLinks.classList.toggle("open");
    });

    // Fermer le menu quand on clique sur un lien
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.classList.remove("open");
        navLinks.classList.remove("open");
      });
    });
  }

  // Scroll smooth + nav active
  const links = document.querySelectorAll('.nav-link[href^="#"]');
  const sections = [];

  links.forEach((link) => {
    const id = link.getAttribute("href").slice(1);
    const section = document.getElementById(id);
    if (section) sections.push({ link, section });

    link.addEventListener("click", (e) => {
      e.preventDefault();
      section?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY + 120; // petit offset

    sections.forEach(({ link, section }) => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      if (scrollPos >= top && scrollPos < bottom) {
        links.forEach((l) => l.classList.remove("active"));
        link.classList.add("active");
      }
    });
  });

  // Reveal on scroll avec IntersectionObserver
  const revealElements = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((el) => observer.observe(el));

  // Effet machine à écrire (typewriter) sur le titre
  const typewriter = document.getElementById("typewriter");
  if (typewriter) {
    const texts = [
      "Data Analyst & Data Engineer",
      "Passionnée par la Business Intelligence",
      "Spécialisée en Python, SQL et Power BI"
    ];
    let currentTextIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const type = () => {
      const currentText = texts[currentTextIndex];

      if (!deleting) {
        charIndex++;
        if (charIndex === currentText.length + 1) {
          deleting = true;
          setTimeout(type, 1300); // pause à la fin du mot
          typewriter.textContent = currentText;
          return;
        }
      } else {
        charIndex--;
        if (charIndex === 0) {
          deleting = false;
          currentTextIndex = (currentTextIndex + 1) % texts.length;
        }
      }

      typewriter.textContent = currentText.slice(0, charIndex);
      const speed = deleting ? 45 : 70;
      setTimeout(type, speed);
    };

    // Démarre après une petite pause
    setTimeout(type, 800);
  }
});
