(function () {
  "use strict";

  const themeKey = "lkk-theme";
  const themeToggle = document.querySelector(".theme-toggle");

  function readTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme) {
    const dark = theme === "dark";
    if (dark) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem(themeKey, dark ? "dark" : "light");
    } catch (error) {}
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", dark ? "true" : "false");
      themeToggle.textContent = dark ? "Light" : "Dark";
      themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    }
  }

  applyTheme(readTheme());

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      applyTheme(readTheme() === "dark" ? "light" : "dark");
    });
  }

  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      const open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  const filterButtons = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll(".work-card");
  const workCount = document.querySelector("[data-work-count]");
  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const filter = button.getAttribute("data-filter");
      let visible = 0;
      filterButtons.forEach(function (other) {
        other.setAttribute("aria-pressed", other === button ? "true" : "false");
      });
      cards.forEach(function (card) {
        const kinds = (card.getAttribute("data-kinds") || "").split(/\s+/);
        const show = filter === "all" || kinds.indexOf(filter) !== -1;
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (workCount) {
        workCount.textContent = visible + (visible === 1 ? " work" : " works");
      }
    });
  });

  const gallery = document.querySelector("[data-gallery]");
  if (gallery) {
    const slides = Array.prototype.slice.call(gallery.querySelectorAll(".slide"));
    const prev = gallery.querySelector("[data-prev]");
    const next = gallery.querySelector("[data-next]");
    const count = gallery.querySelector("[data-count]");
    let current = 0;

    function render() {
      slides.forEach(function (slide, i) {
        slide.classList.toggle("is-active", i === current);
      });
      if (count) {
        count.textContent = current + 1 + " / " + slides.length;
      }
      if (prev) prev.disabled = slides.length < 2;
      if (next) next.disabled = slides.length < 2;
    }

    function go(step) {
      current = (current + step + slides.length) % slides.length;
      render();
    }

    if (prev) prev.addEventListener("click", function () { go(-1); });
    if (next) next.addEventListener("click", function () { go(1); });
    document.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") go(-1);
      if (event.key === "ArrowRight") go(1);
    });
    render();
  }

  const sectionLinks = document.querySelectorAll('.nav a[href^="#"]');
  if (sectionLinks.length) {
    const sections = Array.prototype.map.call(sectionLinks, function (link) {
      return document.querySelector(link.getAttribute("href"));
    });

    function markActive() {
      const y = window.scrollY + 120;
      let active = sectionLinks[0];
      sections.forEach(function (section, i) {
        if (section && section.offsetTop <= y) {
          active = sectionLinks[i];
        }
      });
      sectionLinks.forEach(function (link) {
        link.classList.toggle("is-active", link === active);
      });
    }

    window.addEventListener("scroll", markActive, { passive: true });
    markActive();
  }
})();
