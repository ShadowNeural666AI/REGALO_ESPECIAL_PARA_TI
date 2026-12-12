/**
 * ============================================================
 * MOTOR DE EFECTOS ROMÁNTICOS (CANVAS 2D)
 * - Corazones luminosos flotando continuamente
 * - Pétalos de rosas cayendo suavemente
 * - Partículas brillantes doradas (polvo de estrellas)
 * - Ráfagas especiales al presionar botones interactivos
 * ============================================================
 */

(function () {
  const canvas = document.getElementById("ambient-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const hearts = [];
  const petals = [];
  const sparkles = [];
  const bursts = [];

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createHeart(startAtBottom = false) {
    return {
      x: rand(0, width),
      y: startAtBottom ? height + rand(12, 80) : rand(0, height),
      size: rand(7, 16),
      speedY: rand(0.32, 0.92),
      driftX: rand(-0.35, 0.35),
      phase: rand(0, Math.PI * 2),
      opacity: rand(0.22, 0.62),
      color: Math.random() > 0.35 ? "#f4729f" : "#e6c37a"
    };
  }

  function createPetal(startAtTop = false) {
    const palette = ["#c81d46", "#9f1239", "#e13264", "#7f102d"];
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
      color: palette[Math.floor(Math.random() * palette.length)]
    };
  }

  function createSparkle() {
    return {
      x: rand(0, width),
      y: rand(0, height),
      radius: rand(0.8, 2.3),
      phase: rand(0, Math.PI * 2),
      speed: rand(0.012, 0.036),
      driftY: rand(-0.18, 0.08),
      color: Math.random() > 0.3 ? "#faecc8" : "#ffc2d4"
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

  function drawHeartShape(x, y, size, color, alpha, rotation = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 12;

    const s = size * 0.5;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.35);
    ctx.bezierCurveTo(s, -s * 0.55, s * 1.65, s * 0.65, 0, s * 1.75);
    ctx.bezierCurveTo(-s * 1.65, s * 0.65, -s, -s * 0.55, 0, s * 0.35);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawPetalShape(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.globalAlpha = p.opacity;

    const grad = ctx.createRadialGradient(-p.size * 0.2, -p.size * 0.2, 1, 0, 0, p.size);
    grad.addColorStop(0, "#ff7aa2");
    grad.addColorStop(0.55, p.color);
    grad.addColorStop(1, "#4c071b");

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, -p.size * 0.6);
    ctx.bezierCurveTo(p.size * 0.75, -p.size * 0.45, p.size * 0.8, p.size * 0.55, 0, p.size * 0.7);
    ctx.bezierCurveTo(-p.size * 0.65, p.size * 0.45, -p.size * 0.55, -p.size * 0.45, 0, -p.size * 0.6);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawSparkle(s) {
    const twinkle = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(s.phase));
    ctx.save();
    ctx.globalAlpha = twinkle * 0.85;
    ctx.fillStyle = s.color;
    ctx.shadowColor = s.color;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Ráfaga interactiva (corazones, pétalos, destellos o celebración)
  function spawnBurst(type = "corazones", originX = width * 0.5, originY = height * 0.5) {
    const count = reducedMotion ? 10 : 34;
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
        decay: rand(0.008, 0.016),
        color:
          kind === "sparkle"
            ? "#faecc8"
            : kind === "petal"
            ? "#d81e4d"
            : Math.random() > 0.35
            ? "#ff7aa2"
            : "#e6c37a"
      });
    }
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    // 1. Partículas brillantes
    for (let i = 0; i < sparkles.length; i++) {
      const s = sparkles[i];
      if (!reducedMotion) {
        s.phase += s.speed;
        s.y += s.driftY;
        if (s.y < -10) {
          s.y = height + 10;
          s.x = rand(0, width);
        }
      }
      drawSparkle(s);
    }

    // 2. Corazones flotantes
    for (let i = 0; i < hearts.length; i++) {
      const h = hearts[i];
      if (!reducedMotion) {
        h.y -= h.speedY;
        h.phase += 0.015;
        h.x += Math.sin(h.phase) * 0.45 + h.driftX;
        if (h.y < -30) {
          Object.assign(h, createHeart(true));
        }
      }
      drawHeartShape(h.x, h.y, h.size, h.color, h.opacity, Math.sin(h.phase) * 0.14);
    }

    // 3. Pétalos de rosas cayendo
    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      if (!reducedMotion) {
        p.y += p.speedY;
        p.phase += 0.02;
        p.x += Math.sin(p.phase) * p.sway + p.speedX;
        p.angle += p.spin;
        if (p.y > height + 30) {
          Object.assign(p, createPetal(true));
        }
      }
      drawPetalShape(p);
    }

    // 4. Ráfagas interactivas
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.x += b.vx;
      b.y += b.vy;
      b.vy += b.gravity;
      b.vx *= 0.99;
      b.angle += b.spin;
      b.life -= b.decay;

      if (b.life <= 0) {
        bursts.splice(i, 1);
        continue;
      }

      if (b.kind === "heart") {
        drawHeartShape(b.x, b.y, b.size, b.color, b.life, b.angle * 0.2);
      } else if (b.kind === "petal") {
        drawPetalShape({ ...b, opacity: b.life });
      } else {
        ctx.save();
        ctx.globalAlpha = b.life;
        ctx.fillStyle = b.color;
        ctx.shadowColor = b.color;
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    requestAnimationFrame(render);
  }

  resize();
  initParticles();
  window.addEventListener("resize", () => {
    resize();
    initParticles();
  });
  requestAnimationFrame(render);

  window.RomanticEffects = {
    burst: spawnBurst
  };
})();
