(() => {
  const titles = ["Singer", "Actress", "Journalist", "Dancer"];

  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const el = document.getElementById("typewriterText");
  const cursor = document.querySelector(".cursor");

  if (!el) return;

  // If reduced motion: show first title and keep cursor static/visible.
  if (prefersReduced) {
    el.textContent = titles[0];
    if (cursor) cursor.style.animation = "none";
    return;
  }

  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  // Tuned for an elegant, not-too-jumpy feel.
  const typeSpeed = 85; // ms per char
  const deleteSpeed = 45;
  const pauseAfterTyped = 1100;
  const pauseAfterDeleted = 360;

  const setText = (s) => {
    // Keep it safe: no innerHTML.
    el.textContent = s;
  };

  const tick = () => {
    const current = titles[titleIndex];

    if (!isDeleting) {
      charIndex++;
      setText(current.slice(0, charIndex));

      if (charIndex >= current.length) {
        // Finished typing.
        setTimeout(() => {
          isDeleting = true;
          tick();
        }, pauseAfterTyped);
        return;
      }

      setTimeout(tick, typeSpeed);
      return;
    }

    // Deleting
    charIndex--;
    setText(current.slice(0, charIndex));

    if (charIndex <= 0) {
      // Move to next title.
      isDeleting = false;
      titleIndex = (titleIndex + 1) % titles.length;

      setTimeout(() => {
        tick();
      }, pauseAfterDeleted);
      return;
    }

    setTimeout(tick, deleteSpeed);
  };

  // Start with a short delay so the page feels polished.
  setTimeout(() => tick(), 350);
})();

// Theme toggle (sun/moon icon). Falls back gracefully if CSS vars don’t exist.
(() => {
  const btn = document.getElementById("themeToggle");
  const icon = document.getElementById("themeIcon");
  if (!btn || !icon) return;

  const THEME_KEY = "portfolio_theme";

  const applyTheme = (theme) => {
    // If project already uses these vars/classes, hook into them.
    // Otherwise just swap the icon.
    document.documentElement.dataset.theme = theme;
    const isDark = theme === "dark";
    icon.classList.toggle("fa-moon", isDark);
    icon.classList.toggle("fa-sun", !isDark);
  };

  const stored = localStorage.getItem(THEME_KEY);
  const initial = stored || (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  applyTheme(initial);

  btn.addEventListener("click", () => {
    const current = document.documentElement.dataset.theme || "light";
    const next = current === "dark" ? "light" : "dark";
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  });
})();

// Mobile menu
(() => {
  const btn = document.getElementById("mobileMenuBtn");
  const menu = document.getElementById("mobileMenu");
  if (!btn || !menu) return;

  const toggle = () => {
    const hidden = menu.hasAttribute("hidden");
    if (hidden) {
      menu.removeAttribute("hidden");
    } else {
      menu.setAttribute("hidden", "true");
    }
  };

  btn.addEventListener("click", toggle);
  menu.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("a");
    if (a) menu.setAttribute("hidden", "true");
  });
})();

