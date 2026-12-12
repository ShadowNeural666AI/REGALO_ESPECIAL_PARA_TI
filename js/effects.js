/**
 * ============================================================
 * MOTOR DE EFECTOS ROMÁNTICOS (CANVAS 2D OPTIMIZADO)
 * - Corazones luminosos flotando continuamente
 * - Pétalos de rosas cayendo suavemente
 * - Partículas brillantes doradas (polvo de estrellas)
 * - Ráfagas especiales al presionar botones interactivos
 * ============================================================
 */

(function () {
  const canvas = document.getElementById("ambient-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const MAX_BURSTS = 100;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = null;
  let lastTime = 0;
  let resizeTimer = null;

  const hearts = [];
  const petals = [];
  const sparkles = [];
  const bursts = [];

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  // ------------------------------------------------------------
  // Sprites pre-renderizados fuera de pantalla (cero shadowBlur por frame)
  // ------------------------------------------------------------
  function createHeartSprite(color) {
    const size = 48;
    const off = document.createElement("canvas");
    off.width = size;
    off.height = size;
    const octx = off.getContext("2d");
    const s = 14 * 0.5;

    octx.save();
    octx.translate(size / 2, size / 2 - 4);
    octx.fillStyle = color;
    octx.shadowColor = color;
    octx.shadowBlur = 10;
    octx.beginPath();
    octx.moveTo(0, s * 0.35);
    octx.bezierCurveTo(s, -s * 0.55, s * 1.65, s * 0.65, 0, s * 1.75);
    octx.bezierCurveTo(-s * 1.65, s * 0.65, -s, -s * 0.55, 0, s * 0.35);
    octx.closePath();
    octx.fill();
    octx.restore();
    return off;
  }

  function createPetalSprite(color) {
    const size = 44;
    const off = document.createElement("canvas");
    off.width = size;
    off.height = size;
    const octx = off.getContext("2d");
    const r = 14;

    octx.save();
    octx.translate(size / 2, size / 2);
    const grad = octx.createRadialGradient(-r * 0.2, -r * 0.2, 1, 0, 0, r);
    grad.addColorStop(0, "#ff7aa2");
    grad.addColorStop(0.55, color);
    grad.addColorStop(1, "#4c071b");
    octx.fillStyle = grad;
    octx.beginPath();
    octx.moveTo(0, -r * 0.6);
    octx.bezierCurveTo(r * 0.75, -r * 0.45, r * 0.8, r * 0.55, 0, r * 0.7);
    octx.bezierCurveTo(-r * 0.65, r * 0.45, -r * 0.55, -r * 0.45, 0, -r * 0.6);
    octx.closePath();
    octx.fill();
    octx.restore();
    return off;
  }

  function createSparkleSprite(color) {
    const size = 28;
    const off = document.createElement("canvas");
    off.width = size;
    off.height = size;
    const octx = off.getContext("2d");
    const center = size / 2;

    const grad = octx.createRadialGradient(center, center, 0.5, center, center, center - 1);
    grad.addColorStop(0, color);
    grad.addColorStop(0.28, color);
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");

    octx.fillStyle = grad;
    octx.beginPath();
    octx.arc(center, center, center - 1, 0, Math.PI * 2);
    octx.fill();
    return off;
  }

  const heartSprites = {
    "#f4729f": createHeartSprite("#f4729f"),
    "#e6c37a": createHeartSprite("#e6c37a"),
    "#ff7aa2": createHeartSprite("#ff7aa2")
  };

  const petalPalette = ["#c81d46", "#9f1239", "#e13264", "#7f102d"];
  const petalSprites = {};
  petalPalette.forEach((c) => {
    petalSprites[c] = createPetalSprite(c);
  });
  petalSprites["#d81e4d"] = createPetalSprite("#d81e4d");

  const sparkleSprites = {
    "#faecc8": createSparkleSprite("#faecc8"),
    "#ffc2d4": createSparkleSprite("#ffc2d4")
  };

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    const isMobile = width < 720;
    dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createHeart(startAtBottom = false) {
    const color = Math.random() > 0.35 ? "#f4729f" : "#e6c37a";
    return {
      x: rand(0, width),
      y: startAtBottom ? height + rand(12, 80) : rand(0, height),
      size: rand(7, 16),
      speedY: rand(0.32, 0.92),
      driftX: rand(-0.35, 0.35),
      phase: rand(0, Math.PI * 2),
      opacity: rand(0.22, 0.62),
      color,
      sprite: heartSprites[color]
    };
  }

  function createPetal(startAtTop = false) {
    const color = petalPalette[Math.floor(Math.random() * petalPalette.length)];
    return {
      x: rand(0, width),
      y: startAtTop ? rand(-90, -16) : rand(0, height),
      size: rand(8, 15),
      speedY: rand(0.55, 1.35),
      speedX: rand(-0.45, 0.55),
      angle: rand(0, Math.PI * 2),
      spin: rand(-0.025, 0.025),
      sway: rand(0.4, 1.2),
      phase: rand(0, Math.PI * 2),
      opacity: rand(0.38, 0.78),
      color,
      sprite: petalSprites[color]
    };
  }

  function createSparkle() {
    const color = Math.random() > 0.3 ? "#faecc8" : "#ffc2d4";
    return {
      x: rand(0, width),
      y: rand(0, height),
      radius: rand(0.8, 2.3),
      phase: rand(0, Math.PI * 2),
      speed: rand(0.012, 0.036),
      driftY: rand(-0.18, 0.08),
      color,
      sprite: sparkleSprites[color]
    };
  }

  function initParticles() {
    hearts.length = 0;
    petals.length = 0;
    sparkles.length = 0;

    const isMobile = width < 720;
    const heartCount = reducedMotion ? 6 : isMobile ? 16 : 26;
    const petalCount = reducedMotion ? 5 : isMobile ? 12 : 20;
    const sparkleCount = reducedMotion ? 14 : isMobile ? 28 : 48;

    for (let i = 0; i < heartCount; i++) hearts.push(createHeart(false));
    for (let i = 0; i < petalCount; i++) petals.push(createPetal(false));
    for (let i = 0; i < sparkleCount; i++) sparkles.push(createSparkle());
  }

  function drawSprite(sprite, x, y, drawSize, alpha, rotation = 0) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    if (rotation !== 0) ctx.rotate(rotation);
    ctx.drawImage(sprite, -drawSize * 0.5, -drawSize * 0.5, drawSize, drawSize);
    ctx.restore();
  }

  // Ráfaga interactiva (corazones, pétalos, destellos o celebración)
  function spawnBurst(type = "corazones", originX = width * 0.5, originY = height * 0.5) {
    const isMobile = width < 720;
    const count = reducedMotion ? 8 : isMobile ? 20 : 28;

    for (let i = 0; i < count; i++) {
      const angle = rand(0, Math.PI * 2);
      const speed = rand(1.6, 6.2);
      let kind = "heart";
      if (type === "petalos") kind = "petal";
      else if (type === "destellos") kind = "sparkle";
      else if (type === "celebracion") {
        const pick = i % 3;
        kind = pick === 0 ? "heart" : pick === 1 ? "petal" : "sparkle";
      }

      const color =
        kind === "sparkle"
          ? "#faecc8"
          : kind === "petal"
          ? "#d81e4d"
          : Math.random() > 0.35
          ? "#ff7aa2"
          : "#e6c37a";

      const sprite =
        kind === "sparkle"
          ? sparkleSprites[color]
          : kind === "petal"
          ? petalSprites[color]
          : heartSprites[color];

      bursts.push({
        kind,
        x: originX + rand(-24, 24),
        y: originY + rand(-24, 24),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - rand(1.0, 2.8),
        gravity: kind === "petal" ? 0.045 : 0.06,
        size: kind === "sparkle" ? rand(2.2, 4.4) : rand(9, 17),
        angle: rand(0, Math.PI * 2),
        spin: rand(-0.08, 0.08),
        life: 1,
        decay: rand(0.01, 0.018),
        sprite
      });
    }

    if (bursts.length > MAX_BURSTS) {
      bursts.splice(0, bursts.length - MAX_BURSTS);
    }
  }

  function render(now) {
    if (document.hidden) {
      rafId = null;
      return;
    }

    if (!lastTime) lastTime = now;
    const dt = Math.min((now - lastTime) / 16.6667, 2.5);
    lastTime = now;

    ctx.clearRect(0, 0, width, height);

    // 1. Partículas brillantes
    for (let i = 0; i < sparkles.length; i++) {
      const s = sparkles[i];
      if (!reducedMotion) {
        s.phase += s.speed * dt;
        s.y += s.driftY * dt;
        if (s.y < -10) {
          s.y = height + 10;
          s.x = rand(0, width);
        }
      }
      const twinkle = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(s.phase));
      drawSprite(s.sprite, s.x, s.y, s.radius * 7, twinkle * 0.85);
    }

    // 2. Corazones flotantes
    for (let i = 0; i < hearts.length; i++) {
      const h = hearts[i];
      if (!reducedMotion) {
        h.y -= h.speedY * dt;
        h.phase += 0.015 * dt;
        h.x += (Math.sin(h.phase) * 0.45 + h.driftX) * dt;
        if (h.y < -30) {
          Object.assign(h, createHeart(true));
        }
      }
      drawSprite(h.sprite, h.x, h.y, h.size * 3.2, h.opacity, Math.sin(h.phase) * 0.14);
    }

    // 3. Pétalos de rosas cayendo
    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      if (!reducedMotion) {
        p.y += p.speedY * dt;
        p.phase += 0.02 * dt;
        p.x += (Math.sin(p.phase) * p.sway + p.speedX) * dt;
        p.angle += p.spin * dt;
        if (p.y > height + 30) {
          Object.assign(p, createPetal(true));
        }
      }
      drawSprite(p.sprite, p.x, p.y, p.size * 2.8, p.opacity, p.angle);
    }

    // 4. Ráfagas interactivas
    const damping = Math.pow(0.99, dt);
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.vy += b.gravity * dt;
      b.vx *= damping;
      b.angle += b.spin * dt;
      b.life -= b.decay * dt;

      if (b.life <= 0) {
        bursts.splice(i, 1);
        continue;
      }

      if (b.kind === "heart") {
        drawSprite(b.sprite, b.x, b.y, b.size * 3.2, b.life, b.angle * 0.2);
      } else if (b.kind === "petal") {
        drawSprite(b.sprite, b.x, b.y, b.size * 2.8, b.life, b.angle);
      } else {
        drawSprite(b.sprite, b.x, b.y, b.size * 5.2, b.life);
      }
    }

    rafId = requestAnimationFrame(render);
  }

  function startLoop() {
    if (rafId !== null || document.hidden) return;
    lastTime = 0;
    rafId = requestAnimationFrame(render);
  }

  resize();
  initParticles();
  startLoop();

  window.addEventListener("resize", () => {
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      const prevWidth = width;
      resize();
      if (Math.abs(width - prevWidth) > 24) {
        initParticles();
      }
    }, 180);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else {
      startLoop();
    }
  });

  window.RomanticEffects = {
    burst: spawnBurst
  };
})();
