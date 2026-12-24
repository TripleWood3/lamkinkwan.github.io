(function () {
  "use strict";

  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      const open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const field = document.getElementById("hero-field");
  if (field && field.getContext) {
    const ctx = field.getContext("2d");
    const shards = [];
    const colors = ["#d6ff3f", "#ff6a3d", "#7ad7ff", "#efe8d6"];
    let width = 0;
    let height = 0;
    let frame = 0;

    function resize() {
      width = field.clientWidth;
      height = field.clientHeight;
      const ratio = window.devicePixelRatio || 1;
      field.width = Math.floor(width * ratio);
      field.height = Math.floor(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function bounds() {
      const mobile = width < 760;
      return {
        minX: mobile ? 0 : width * 0.52,
        maxX: width,
        minY: 0,
        maxY: mobile ? height * 0.32 : height,
      };
    }

    function seed() {
      shards.length = 0;
      const area = bounds();
      const count = Math.max(16, Math.floor(((area.maxX - area.minX) * (area.maxY - area.minY)) / 22000));
      for (let i = 0; i < count; i += 1) {
        shards.push({
          x: area.minX + Math.random() * (area.maxX - area.minX),
          y: area.minY + Math.random() * (area.maxY - area.minY),
          size: 6 + Math.random() * 16,
          speed: 0.15 + Math.random() * 0.45,
          drift: (Math.random() - 0.5) * 0.3,
          rot: Math.random() * Math.PI,
          spin: (Math.random() - 0.5) * 0.01,
          color: colors[i % colors.length],
        });
      }
    }

    function paint(animate) {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#0b0c0a";
      ctx.fillRect(0, 0, width, height);
      const area = bounds();
      shards.forEach(function (shard) {
        if (animate) {
          shard.y -= shard.speed;
          shard.x += shard.drift;
          shard.rot += shard.spin;
          if (shard.y < area.minY - 20) shard.y = area.maxY + 20;
          if (shard.y > area.maxY + 20) shard.y = area.minY - 20;
          if (shard.x < area.minX - 20) shard.x = area.maxX + 20;
          if (shard.x > area.maxX + 20) shard.x = area.minX - 20;
        }
        ctx.save();
        ctx.translate(shard.x, shard.y);
        ctx.rotate(shard.rot);
        ctx.globalAlpha = 0.38;
        ctx.fillStyle = shard.color;
        ctx.beginPath();
        ctx.moveTo(0, -shard.size);
        ctx.lineTo(shard.size * 0.7, shard.size * 0.6);
        ctx.lineTo(-shard.size * 0.7, shard.size * 0.6);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });
    }

    function draw() {
      paint(true);
      frame = window.requestAnimationFrame(draw);
    }

    resize();
    seed();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      paint(false);
    } else {
      draw();
    }
    window.addEventListener("resize", function () {
      resize();
      seed();
    });
  }

  const typed = document.querySelector("[data-typed]");
  if (typed) {
    const words = (typed.getAttribute("data-typed") || "")
      .split(",")
      .map(function (word) {
        return word.trim();
      })
      .filter(Boolean);
    let index = 0;
    if (words.length) {
      typed.textContent = words[0];
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        window.setInterval(function () {
          index = (index + 1) % words.length;
          typed.textContent = words[index];
        }, 1800);
      }
    }
  }

  const filterButtons = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll(".work-card");
  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const filter = button.getAttribute("data-filter");
      filterButtons.forEach(function (other) {
        other.setAttribute("aria-pressed", other === button ? "true" : "false");
      });
      cards.forEach(function (card) {
        const kinds = (card.getAttribute("data-kinds") || "").split(/\s+/);
        card.hidden = filter !== "all" && kinds.indexOf(filter) === -1;
      });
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
