"use strict";
const menuButton = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const yearElement = document.querySelector("[data-current-year]");
if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
}
if (menuButton && mobileMenu) {
    const closeMenu = () => {
        mobileMenu.hidden = true;
        menuButton.setAttribute("aria-expanded", "false");
    };
    menuButton.addEventListener("click", () => {
        const isOpen = menuButton.getAttribute("aria-expanded") === "true";
        menuButton.setAttribute("aria-expanded", String(!isOpen));
        mobileMenu.hidden = isOpen;
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
            menuButton.focus();
        }
    });
}
const sectionLinks = document.querySelectorAll(".desktop-nav a[href^='#'], .mobile-menu a[href^='#']");
const sections = document.querySelectorAll("main section[id]");
if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }
            sectionLinks.forEach((link) => {
                const isCurrent = link.hash === `#${entry.target.id}`;
                if (isCurrent) {
                    link.setAttribute("aria-current", "location");
                }
                else {
                    link.removeAttribute("aria-current");
                }
            });
        });
    }, { rootMargin: "-30% 0px -60% 0px" });
    sections.forEach((section) => sectionObserver.observe(section));
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.remove("reveal-pending");
                observer.unobserve(entry.target);
            }
        });
    }, { rootMargin: "0px 0px -5% 0px" });
    sections.forEach((section) => {
        if (!section.matches(".hero") && section.getBoundingClientRect().top >= window.innerHeight) {
            section.classList.add("reveal-pending", "reveal-ready");
            revealObserver.observe(section);
        }
    });
}
