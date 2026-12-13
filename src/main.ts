const menuButton = document.querySelector<HTMLButtonElement>(".menu-toggle");
const mobileMenu = document.querySelector<HTMLElement>(".mobile-menu");
const yearElement = document.querySelector<HTMLElement>("[data-current-year]");

if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

if (menuButton && mobileMenu) {
  const closeMenu = (): void => {
    mobileMenu.hidden = true;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
  };

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    mobileMenu.hidden = isOpen;
  });

  mobileMenu.querySelectorAll<HTMLAnchorElement>("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event: KeyboardEvent) => {
    if (event.key === "Escape" && !mobileMenu.hidden) {
      closeMenu();
      menuButton.focus();
    }
  });
}

const progressFill = document.querySelector<HTMLElement>(".scroll-progress-fill");
if (progressFill) {
  let updatePending = false;
  const updateProgress = (): void => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    progressFill.style.transform = `scaleX(${progress})`;
    updatePending = false;
  };
  const requestProgressUpdate = (): void => {
    if (!updatePending) {
      updatePending = true;
      window.requestAnimationFrame(updateProgress);
    }
  };
  window.addEventListener("scroll", requestProgressUpdate, { passive: true });
  window.addEventListener("resize", requestProgressUpdate);
  updateProgress();
}

const sectionLinks = document.querySelectorAll<HTMLAnchorElement>(
  ".desktop-nav a[href^='#'], .mobile-menu a[href^='#']",
);
const sections = document.querySelectorAll<HTMLElement>("main section[id]");
const motionButton = document.querySelector<HTMLButtonElement>(".motion-toggle");
let motionEnabled = true;
let revealObserver: IntersectionObserver | undefined;
const windows = document.querySelectorAll<HTMLElement>(
  ".template-panel, .reflection-template, .prompt-card, .goal-template, " +
  ".required-evidence article, .development-table, .evidence-line, " +
  ".career-reflection, .resource-section, .contact-card",
);

const setMotion = (enabled: boolean): void => {
  motionEnabled = enabled;
  document.documentElement.dataset.motion = enabled ? "on" : "off";
  if (motionButton) {
    motionButton.textContent = `Animations: ${enabled ? "on" : "off"}`;
    motionButton.setAttribute("aria-pressed", String(enabled));
    motionButton.hidden = false;
  }
  windows.forEach((panel) => {
    revealObserver?.unobserve(panel);
    panel.classList.remove("reveal-pending", "reveal-entering");
    if (enabled && revealObserver && panel.getBoundingClientRect().top >= window.innerHeight) {
      panel.classList.add("reveal-pending");
      revealObserver.observe(panel);
    }
  });
};

motionButton?.addEventListener("click", () => {
  setMotion(!motionEnabled);
});

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }
        sectionLinks.forEach((link) => {
          const isCurrent = link.hash === `#${entry.target.id}`;
          if (isCurrent) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    },
    { rootMargin: "-30% 0px -60% 0px" },
  );
  sections.forEach((section) => sectionObserver.observe(section));

  revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("reveal-pending");
          entry.target.classList.add("reveal-entering");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -15% 0px" },
  );
}
setMotion(motionEnabled);
