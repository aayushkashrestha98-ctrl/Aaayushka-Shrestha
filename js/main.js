/* ==========================================================================
   Shared Portfolio Enhancements — M Aayuska Shrestha
   Zero-dependency Vanilla JS for navigation, scrollspy, reveals & copy UX
   ========================================================================== */

(function () {
  "use strict";

  // Enable progressive reveal styles only when JS runs
  document.documentElement.classList.add("js-ready");

  // 1. Sticky Header Scroll State & Reading Progress Bar
  const header = document.querySelector(".site-header");
  const syncScrollUI = () => {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    }
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)) : 0;
    document.documentElement.style.setProperty("--scroll-progress", pct.toFixed(1) + "%");
  };
  syncScrollUI();
  window.addEventListener("scroll", syncScrollUI, { passive: true });
  window.addEventListener("resize", syncScrollUI, { passive: true });

  // 2. Accessible Mobile Hamburger Navigation
  const navToggle = document.getElementById("nav-toggle");
  const mobileDrawer = document.getElementById("mobile-nav");
  if (navToggle && mobileDrawer) {
    const setMenuOpen = (open) => {
      navToggle.setAttribute("aria-expanded", String(open));
      mobileDrawer.classList.toggle("is-open", open);
      mobileDrawer.setAttribute("aria-hidden", String(!open));
    };

    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        navToggle.focus();
      }
    });
  }

  // 3. Scroll-Triggered Reveal Animations & Skill Bars
  const revealTargets = Array.from(document.querySelectorAll("[data-reveal], .skill-fill"));
  if (revealTargets.length > 0) {
    const revealVisible = () => {
      revealTargets.forEach((el) => {
        if (el.classList.contains("is-visible")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 60) {
          el.classList.add("is-visible");
        }
      });
    };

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
        { threshold: 0.01, rootMargin: "0px 0px 80px 0px" }
      );

      revealTargets.forEach((el) => observer.observe(el));
      window.addEventListener("scroll", revealVisible, { passive: true });
      revealVisible();
      window.setTimeout(revealVisible, 300);
    } else {
      revealTargets.forEach((el) => el.classList.add("is-visible"));
    }
  }

  // 4. Home Page Active Section Scrollspy
  const subnavLinks = Array.from(document.querySelectorAll(".section-subnav a[href^='#']"));
  if (subnavLinks.length > 0) {
    const sections = subnavLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    const updateActiveSection = () => {
      const atBottom = window.innerHeight + Math.ceil(window.scrollY) >= document.documentElement.scrollHeight - 40;
      const scrollMarker = window.scrollY + 190;
      let currentId = sections[0] ? sections[0].id : "";
      if (atBottom && sections.length > 0) {
        currentId = sections[sections.length - 1].id;
      } else {
        for (const section of sections) {
          if (section.offsetTop <= scrollMarker) {
            currentId = section.id;
          }
        }
      }
      subnavLinks.forEach((link) => {
        const matches = link.getAttribute("href") === "#" + currentId;
        link.classList.toggle("is-active", matches);
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
  }

  // 5. Subtle Pointer Spotlight Glow on Glass Cards
  document.querySelectorAll(".glass-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });

  // 6. Copy-to-Clipboard Buttons for Code Windows
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const codeWindow = btn.closest(".code-window");
      const codeEl = codeWindow ? codeWindow.querySelector("pre code") : null;
      if (!codeEl) return;
      const text = codeEl.textContent;
      try {
        await navigator.clipboard.writeText(text);
        const prev = btn.textContent;
        btn.textContent = "Copied!";
        window.setTimeout(() => {
          btn.textContent = prev;
        }, 1600);
      } catch {
        btn.textContent = "Copy failed";
      }
    });
  });

  // 7. Live HTML5 Constraint Validation Inspector (html.html)
  const valName = document.getElementById("val-name");
  const valEmail = document.getElementById("val-email");
  const valMsg = document.getElementById("val-msg");
  const inputName = document.getElementById("n");
  const inputEmail = document.getElementById("e");
  const inputMsg = document.getElementById("m");

  if (valName && valEmail && valMsg && inputName && inputEmail && inputMsg) {
    const syncInspector = () => {
      const nameOk = inputName.checkValidity();
      valName.textContent = inputName.value.length === 0 ? "Pending" : nameOk ? "Valid" : "Too short";
      valName.classList.toggle("is-valid", nameOk);

      const emailOk = inputEmail.checkValidity();
      valEmail.textContent = inputEmail.value.length === 0 ? "Pending" : emailOk ? "Valid" : "Invalid email";
      valEmail.classList.toggle("is-valid", emailOk);

      valMsg.textContent = inputMsg.value.length + " / 200";
      valMsg.classList.toggle("is-valid", inputMsg.checkValidity());
    };

    [inputName, inputEmail, inputMsg].forEach((el) => {
      el.addEventListener("input", syncInspector);
    });
    syncInspector();
  }
})();
