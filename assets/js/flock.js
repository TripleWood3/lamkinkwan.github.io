(function () {
  "use strict";

  const canvas = document.getElementById("hero-flock");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const paper = "#ebe4d6";
  const ink = "#1b1814";
  const accent = "#9c3d28";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const COUNT = 42;
  const NEIGHBOR = 92;
  const SEPARATE = 26;
  const MAX_SPEED = 1.2;
  const MIN_SPEED = 0.62;
  const MAX_FORCE = 0.05;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let birds = [];
  let frame = 0;
  let heading = 0.4;
  let running = false;
  let visible = true;

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function limit(vx, vy, max) {
    const speed = Math.hypot(vx, vy);
    if (speed > max && speed > 0) {
      return { x: (vx / speed) * max, y: (vy / speed) * max };
    }
    return { x: vx, y: vy };
  }

  function makeBirds() {
    birds = [];
    const cx = width * 0.5;
    const cy = height * 0.48;
    heading = rand(-0.4, 0.8);
    for (let i = 0; i < COUNT; i += 1) {
      const angle = heading + rand(-0.55, 0.55);
      const speed = rand(MIN_SPEED, MAX_SPEED);
      birds.push({
        x: cx + rand(-120, 120),
        y: cy + rand(-88, 88),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        accent: i % 8 === 0
      });
    }
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const nextWidth = Math.max(1, Math.round(rect.width));
    const nextHeight = Math.max(1, Math.round(rect.height));
    const firstLayout = width < 8 || height < 8;
    if (birds.length && width > 8 && height > 8) {
      const sx = nextWidth / width;
      const sy = nextHeight / height;
      for (let i = 0; i < birds.length; i += 1) {
        birds[i].x *= sx;
        birds[i].y *= sy;
      }
    }
    width = nextWidth;
    height = nextHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!birds.length || firstLayout) makeBirds();
    draw();
  }

  function steer(bird) {
    let sepX = 0;
    let sepY = 0;
    let aliX = 0;
    let aliY = 0;
    let cohX = 0;
    let cohY = 0;
    let neighbors = 0;
    let crowded = 0;

    for (let i = 0; i < birds.length; i += 1) {
      const other = birds[i];
      if (other === bird) continue;
      const dx = bird.x - other.x;
      const dy = bird.y - other.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 0 && dist < SEPARATE) {
        sepX += dx / dist;
        sepY += dy / dist;
        crowded += 1;
      }
      if (dist > 0 && dist < NEIGHBOR) {
        aliX += other.vx;
        aliY += other.vy;
        cohX += other.x;
        cohY += other.y;
        neighbors += 1;
      }
    }

    let ax = 0;
    let ay = 0;

    if (crowded) {
      const sep = limit(sepX, sepY, MAX_FORCE * 1.6);
      ax += sep.x;
      ay += sep.y;
    }

    if (neighbors) {
      aliX /= neighbors;
      aliY /= neighbors;
      const ali = limit(aliX - bird.vx, aliY - bird.vy, MAX_FORCE);
      ax += ali.x;
      ay += ali.y;

      cohX = cohX / neighbors - bird.x;
      cohY = cohY / neighbors - bird.y;
      const coh = limit(cohX, cohY, MAX_FORCE * 0.85);
      ax += coh.x * 0.012;
      ay += coh.y * 0.012;
    }

    const leadX = width * 0.5 + Math.cos(heading) * Math.min(width * 0.18, width * 0.5 - 80);
    const leadY = height * 0.48 + Math.sin(heading * 0.85) * Math.min(height * 0.16, height * 0.5 - 80);
    const toward = limit(leadX - bird.x, leadY - bird.y, MAX_FORCE * 0.7);
    ax += toward.x * 0.018;
    ay += toward.y * 0.018;

    const margin = 64;
    if (bird.x < margin) ax += 0.06;
    if (bird.x > width - margin) ax -= 0.06;
    if (bird.y < margin) ay += 0.06;
    if (bird.y > height - margin) ay -= 0.06;

    bird.vx += ax;
    bird.vy += ay;

    const limited = limit(bird.vx, bird.vy, MAX_SPEED);
    bird.vx = limited.x;
    bird.vy = limited.y;

    const speed = Math.hypot(bird.vx, bird.vy);
    if (speed < MIN_SPEED && speed > 0) {
      bird.vx = (bird.vx / speed) * MIN_SPEED;
      bird.vy = (bird.vy / speed) * MIN_SPEED;
    }

    bird.x += bird.vx;
    bird.y += bird.vy;

    const pad = 16;
    if (bird.x < pad) {
      bird.x = pad;
      bird.vx = Math.abs(bird.vx);
    } else if (bird.x > width - pad) {
      bird.x = width - pad;
      bird.vx = -Math.abs(bird.vx);
    }
    if (bird.y < pad) {
      bird.y = pad;
      bird.vy = Math.abs(bird.vy);
    } else if (bird.y > height - pad) {
      bird.y = height - pad;
      bird.vy = -Math.abs(bird.vy);
    }
  }

  function drawBird(bird) {
    const angle = Math.atan2(bird.vy, bird.vx);
    ctx.save();
    ctx.translate(bird.x, bird.y);
    ctx.rotate(angle);
    ctx.strokeStyle = bird.accent ? accent : ink;
    ctx.lineWidth = 1.55;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(-7.4, -4);
    ctx.lineTo(7.6, 0);
    ctx.lineTo(-7.4, 4);
    ctx.stroke();
    ctx.restore();
  }

  function draw() {
    ctx.fillStyle = paper;
    ctx.fillRect(0, 0, width, height);
    for (let i = 0; i < birds.length; i += 1) {
      drawBird(birds[i]);
    }
  }

  function step() {
    frame += 1;
    heading += 0.0035 + Math.sin(frame * 0.007) * 0.002;
    for (let i = 0; i < birds.length; i += 1) {
      steer(birds[i]);
    }
    draw();
  }

  function loop() {
    if (!running) return;
    if (visible && !document.hidden) step();
    requestAnimationFrame(loop);
  }

  function start() {
    if (reduceMotion.matches) {
      running = false;
      for (let i = 0; i < 160; i += 1) step();
      draw();
      return;
    }
    if (running) return;
    running = true;
    requestAnimationFrame(loop);
  }

  function stop() {
    running = false;
  }

  if (typeof ResizeObserver === "function") {
    new ResizeObserver(resize).observe(canvas);
  } else {
    window.addEventListener("resize", resize);
  }

  if (typeof IntersectionObserver === "function") {
    new IntersectionObserver(function (entries) {
      visible = entries[0] && entries[0].isIntersecting;
    }, { threshold: 0.05 }).observe(canvas);
  }

  if (typeof reduceMotion.addEventListener === "function") {
    reduceMotion.addEventListener("change", function () {
      stop();
      start();
    });
  }

  resize();
  start();
})();
