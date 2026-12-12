/**
 * ============================================================
 * LÓGICA INTERACTIVA PRINCIPAL DEL REGALO VIRTUAL ❤️
 * ============================================================
 */

(function () {
  const config = window.REGALO_CONFIG;
  if (!config) return;

  // Utilidad para efecto de escritura progresiva (typewriter)
  function createTypewriter() {
    let activeTimer = null;
    let currentEl = null;
    let fullText = "";

    function stop() {
      if (activeTimer) {
        clearTimeout(activeTimer);
        activeTimer = null;
      }
      if (currentEl) {
        currentEl.classList.remove("is-typing");
      }
    }

    function finishImmediately() {
      stop();
      if (currentEl) {
        currentEl.textContent = fullText;
      }
    }

    function type(el, text, speed = 22, onDone) {
      stop();
      currentEl = el;
      fullText = text;
      el.textContent = "";
      el.classList.add("is-typing");

      let i = 0;
      function step() {
        if (i < text.length) {
          el.textContent += text.charAt(i);
          const ch = text.charAt(i);
          i++;
          const delay = ch === "\n" ? speed * 7 : ch === "." || ch === "," ? speed * 3.5 : speed;
          activeTimer = window.setTimeout(step, delay);
        } else {
          el.classList.remove("is-typing");
          activeTimer = null;
          if (typeof onDone === "function") onDone();
        }
      }
      step();
    }

    return { type, stop, finishImmediately };
  }

  const letterTyper = createTypewriter();
  const modalTyper = createTypewriter();

  // ------------------------------------------------------------
  // 1. POBLAR TEXTOS DESDE config.js (100% EDITABLE)
  // ------------------------------------------------------------
  function hydrateContent() {
    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el && typeof value === "string") el.textContent = value;
    };

    // Bienvenida
    setText("welcome-eyebrow", config.bienvenida.etiqueta);
    setText("welcome-title", config.bienvenida.titulo);
    setText("welcome-subtitle", config.bienvenida.subtitulo);
    setText("open-gift-label", config.bienvenida.boton);

    // Barra superior & pie
    setText("brand-name", config.pareja.para);
    setText("footer-signature", config.pareja.de);

    // Sección Principal
    setText("hero-eyebrow", config.principal.etiqueta);
    setText("hero-title", config.principal.titulo);
    setText("hero-subtitle", config.principal.subtitulo);
    setText("bear-caption", config.principal.textoOso);
    setText("roses-caption", config.principal.textoRosas);

    // Carta
    setText("letter-eyebrow", config.carta.etiqueta);
    setText("letter-section-title", config.carta.titulo);
    setText("envelope-greeting", config.carta.saludoSobre);
    setText("toggle-letter-label", config.carta.botonAbrir);
    setText("letter-signature", config.carta.firma);
    setText("replay-letter-btn", config.carta.botonReleer);
    setText("close-letter-btn", config.carta.botonCerrar);

    // Galería
    setText("gallery-eyebrow", config.galeria.etiqueta);
    setText("gallery-title", config.galeria.titulo);
    setText("gallery-subtitle", config.galeria.subtitulo);

    // Sorpresas
    setText("surprises-eyebrow", config.sorpresas.etiqueta);
    setText("surprises-title", config.sorpresas.titulo);
    setText("surprises-subtitle", config.sorpresas.subtitulo);
  }

  // ------------------------------------------------------------
  // 2. PANTALLA DE BIENVENIDA Y TRANSICIÓN ROMÁNTICA
  // ------------------------------------------------------------
  function setupWelcome() {
    const welcomeScreen = document.getElementById("welcome-screen");
    const openGiftBtn = document.getElementById("open-gift-btn");
    const transitionVeil = document.getElementById("transition-veil");
    const mainExp = document.getElementById("main-experience");
    const topBar = document.getElementById("top-bar");

    if (!openGiftBtn || !welcomeScreen) return;

    openGiftBtn.addEventListener("click", (e) => {
      if (window.RomanticEffects) {
        window.RomanticEffects.burst("celebracion", e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2);
      }

      transitionVeil.classList.add("is-active");

      window.setTimeout(() => {
        welcomeScreen.classList.add("is-hidden");
        document.body.classList.remove("welcome-active");
        mainExp.classList.add("is-visible");
        mainExp.setAttribute("aria-hidden", "false");
        topBar.classList.add("is-visible");
        window.scrollTo({ top: 0, behavior: "instant" });
      }, 420);

      window.setTimeout(() => {
        transitionVeil.classList.remove("is-active");
        if (window.RomanticEffects) {
          window.RomanticEffects.burst("corazones", window.innerWidth * 0.5, window.innerHeight * 0.35);
        }
      }, 920);
    });
  }

  // ------------------------------------------------------------
  // 3. CONTADOR DE TIEMPO JUNTOS
  // ------------------------------------------------------------
  function setupLoveCounter() {
    const wrap = document.getElementById("love-counter-wrap");
    if (!wrap) return;

    if (!config.pareja.mostrarContador || !config.pareja.fechaInicio) {
      wrap.hidden = true;
      return;
    }

    const titleEl = document.getElementById("counter-title");
    if (titleEl) titleEl.textContent = config.pareja.tituloContador;

    const startDate = new Date(`${config.pareja.fechaInicio}T00:00:00`);
    const daysEl = document.getElementById("count-days");
    const hoursEl = document.getElementById("count-hours");
    const minutesEl = document.getElementById("count-minutes");
    const secondsEl = document.getElementById("count-seconds");

    function updateCounter() {
      const now = new Date();
      const diffMs = Math.max(0, now - startDate);
      const totalSeconds = Math.floor(diffMs / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      daysEl.textContent = String(days);
      hoursEl.textContent = String(hours).padStart(2, "0");
      minutesEl.textContent = String(minutes).padStart(2, "0");
      secondsEl.textContent = String(seconds).padStart(2, "0");
    }

    updateCounter();
    window.setInterval(updateCounter, 1000);
  }

  // ------------------------------------------------------------
  // 4. CARTA ROMÁNTICA INTERACTIVA
  // ------------------------------------------------------------
  function setupLetter() {
    const envelope = document.getElementById("romantic-envelope");
    const toggleBtn = document.getElementById("toggle-letter-btn");
    const toggleLabel = document.getElementById("toggle-letter-label");
    const paper = document.getElementById("letter-paper");
    const contentEl = document.getElementById("letter-content");
    const replayBtn = document.getElementById("replay-letter-btn");
    const showFullBtn = document.getElementById("show-full-letter-btn");
    const closeBtn = document.getElementById("close-letter-btn");

    if (!envelope || !toggleBtn || !paper || !contentEl) return;

    let isOpen = false;

    function openLetter(triggerEvent) {
      isOpen = true;
      envelope.classList.add("is-open");
      paper.classList.add("is-open");
      paper.setAttribute("aria-hidden", "false");
      toggleBtn.setAttribute("aria-expanded", "true");
      toggleLabel.textContent = "💌 Carta abierta";

      if (window.RomanticEffects) {
        const x = (triggerEvent && triggerEvent.clientX) || window.innerWidth / 2;
        const y = (triggerEvent && triggerEvent.clientY) || window.innerHeight / 2;
        window.RomanticEffects.burst("corazones", x, y);
      }

      letterTyper.type(contentEl, config.carta.texto, 20);
      window.setTimeout(() => {
        paper.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 280);
    }

    function closeLetter() {
      isOpen = false;
      letterTyper.stop();
      envelope.classList.remove("is-open");
      paper.classList.remove("is-open");
      paper.setAttribute("aria-hidden", "true");
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleLabel.textContent = config.carta.botonAbrir;
    }

    toggleBtn.addEventListener("click", (e) => {
      if (isOpen) {
        closeLetter();
      } else {
        openLetter(e);
      }
    });

    envelope.addEventListener("click", (e) => {
      if (!isOpen) openLetter(e);
    });

    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        letterTyper.type(contentEl, config.carta.texto, 20);
      });
    }

    if (showFullBtn) {
      showFullBtn.addEventListener("click", () => {
        letterTyper.finishImmediately();
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", closeLetter);
    }
  }

  // ------------------------------------------------------------
  // 5. GALERÍA DE RECUERDOS + LIGHTBOX + REEMPLAZO RÁPIDO
  // ------------------------------------------------------------
  function setupGallery() {
    const grid = document.getElementById("gallery-grid");
    const photoPicker = document.getElementById("photo-picker");
    const lightbox = document.getElementById("lightbox-modal");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxDate = document.getElementById("lightbox-date");
    const lightboxTitle = document.getElementById("lightbox-title");
    const lightboxDesc = document.getElementById("lightbox-desc");
    const lightboxClose = document.getElementById("lightbox-close");

    if (!grid) return;

    const memories = config.galeria.recuerdos || [];
    let pendingReplaceIndex = null;

    function openLightbox(item) {
      lightboxImg.src = item.imagen;
      lightboxImg.alt = item.titulo;
      lightboxDate.textContent = item.fecha;
      lightboxTitle.textContent = item.titulo;
      lightboxDesc.textContent = item.descripcion;
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
    }

    grid.innerHTML = "";
    memories.forEach((item, index) => {
      const card = document.createElement("article");
      card.className = "memory-card reveal";
      card.style.transitionDelay = `${index * 70}ms`;

      card.innerHTML = `
        <div class="memory-frame" role="button" tabindex="0" aria-label="Ver fotografía: ${item.titulo}">
          <img src="${item.imagen}" alt="${item.titulo}" loading="lazy" />
          <button
            class="replace-photo-btn"
            type="button"
            title="Probar otra foto desde tu dispositivo"
            aria-label="Cambiar foto de ${item.titulo}"
          >📷</button>
        </div>
        <div class="memory-meta">
          <span class="memory-date">${item.fecha}</span>
          <h3 class="memory-title">${item.titulo}</h3>
          <p class="memory-desc">${item.descripcion}</p>
        </div>
      `;

      const frame = card.querySelector(".memory-frame");
      const img = card.querySelector("img");
      const replaceBtn = card.querySelector(".replace-photo-btn");

      frame.addEventListener("click", (e) => {
        if (e.target.closest(".replace-photo-btn")) return;
        openLightbox(item);
      });

      frame.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(item);
        }
      });

      replaceBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        pendingReplaceIndex = index;
        if (photoPicker) {
          photoPicker.value = "";
          photoPicker.click();
        }
      });

      // Guardar referencia a la imagen para actualización instantánea
      item._imgEl = img;
      grid.appendChild(card);
    });

    if (photoPicker) {
      photoPicker.addEventListener("change", () => {
        if (pendingReplaceIndex === null || !photoPicker.files || !photoPicker.files[0]) return;
        const file = photoPicker.files[0];
        const reader = new FileReader();
        reader.onload = (ev) => {
          const item = memories[pendingReplaceIndex];
          if (item && item._imgEl && typeof ev.target.result === "string") {
            item.imagen = ev.target.result;
            item._imgEl.src = ev.target.result;
            if (window.RomanticEffects) {
              window.RomanticEffects.burst("destellos", window.innerWidth / 2, window.innerHeight / 2);
            }
          }
          pendingReplaceIndex = null;
        };
        reader.readAsDataURL(file);
      });
    }

    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightbox) {
      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("is-open")) {
        closeLightbox();
      }
    });
  }

  // ------------------------------------------------------------
  // 6. SECCIÓN DE SORPRESAS (4 BOTONES INTERACTIVOS + MODAL)
  // ------------------------------------------------------------
  function setupSurprises() {
    const grid = document.getElementById("surprises-grid");
    const modal = document.getElementById("surprise-modal");
    const modalIcon = document.getElementById("modal-icon");
    const modalRoseWrap = document.getElementById("modal-rose-wrap");
    const modalTitle = document.getElementById("modal-title");
    const modalMessage = document.getElementById("modal-message");
    const modalClose = document.getElementById("modal-close");
    const modalOk = document.getElementById("modal-ok-btn");
    const modalNext = document.getElementById("modal-next-btn");
    const sendHeartsBtn = document.getElementById("send-hearts-btn");

    if (!grid || !modal) return;

    const buttons = config.sorpresas.botones || [];
    const messageIndices = {};
    let activeSurprise = null;

    function showSurpriseMessage(item) {
      const list = item.mensajes || [];
      const currentIdx = messageIndices[item.id] || 0;
      const text = list[currentIdx % list.length] || "";
      messageIndices[item.id] = (currentIdx + 1) % Math.max(1, list.length);

      modalIcon.textContent = item.icono;
      modalTitle.textContent = item.tituloModal;
      modalRoseWrap.hidden = !item.mostrarRosa;
      modalNext.hidden = list.length <= 1;

      modalTyper.type(modalMessage, text, 18);
    }

    function openSurprise(item, event) {
      activeSurprise = item;
      showSurpriseMessage(item);

      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");

      if (window.RomanticEffects) {
        const x = (event && event.clientX) || window.innerWidth / 2;
        const y = (event && event.clientY) || window.innerHeight / 2;
        window.RomanticEffects.burst(item.efecto || "corazones", x, y);
      }
    }

    function closeSurprise() {
      modalTyper.stop();
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
    }

    grid.innerHTML = "";
    buttons.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "surprise-btn";
      btn.dataset.surpriseId = item.id;
      btn.innerHTML = `
        <span class="surprise-icon" aria-hidden="true">${item.icono}</span>
        <span class="surprise-text-wrap">
          <span class="surprise-label">${item.etiqueta}</span>
          <span class="surprise-sub">Toca para descubrir tu mensaje ✨</span>
        </span>
      `;
      btn.addEventListener("click", (e) => openSurprise(item, e));
      grid.appendChild(btn);
    });

    if (modalNext) {
      modalNext.addEventListener("click", (e) => {
        if (!activeSurprise) return;
        showSurpriseMessage(activeSurprise);
        if (window.RomanticEffects) {
          window.RomanticEffects.burst(activeSurprise.efecto || "destellos", e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2);
        }
      });
    }

    if (modalClose) modalClose.addEventListener("click", closeSurprise);
    if (modalOk) modalOk.addEventListener("click", closeSurprise);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeSurprise();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closeSurprise();
      }
    });

    if (sendHeartsBtn) {
      sendHeartsBtn.addEventListener("click", (e) => {
        if (window.RomanticEffects) {
          window.RomanticEffects.burst("celebracion", e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2);
          window.setTimeout(() => {
            window.RomanticEffects.burst("petalos", window.innerWidth * 0.3, window.innerHeight * 0.35);
            window.RomanticEffects.burst("corazones", window.innerWidth * 0.7, window.innerHeight * 0.35);
          }, 220);
        }
      });
    }
  }

  // ------------------------------------------------------------
  // 7. ANIMACIONES DE APARICIÓN AL HACER SCROLL
  // ------------------------------------------------------------
  function setupScrollReveals() {
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("in-view"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  // Inicialización ordenada
  hydrateContent();
  setupWelcome();
  setupLoveCounter();
  setupLetter();
  setupGallery();
  setupSurprises();
  setupScrollReveals();
})();
