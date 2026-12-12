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
      const safeText = String(text || "");
      currentEl = el;
      fullText = safeText;
      el.textContent = "";
      el.classList.add("is-typing");

      let i = 0;
      function step() {
        if (i < safeText.length) {
          const ch = safeText.charAt(i);
          el.textContent += ch;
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

  function syncBodyModalLock() {
    document.body.classList.toggle("modal-open", Boolean(document.querySelector(".modal-overlay.is-open")));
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

    let opened = false;
    openGiftBtn.addEventListener("click", (e) => {
      if (opened) return;
      opened = true;
      openGiftBtn.disabled = true;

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
        document.querySelectorAll("#mi-amor .reveal").forEach((el) => el.classList.add("in-view"));
        window.scrollTo(0, 0);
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
    if (Number.isNaN(startDate.getTime())) {
      wrap.hidden = true;
      return;
    }
    const daysEl = document.getElementById("count-days");
    const hoursEl = document.getElementById("count-hours");
    const minutesEl = document.getElementById("count-minutes");
    const secondsEl = document.getElementById("count-seconds");

    function updateCounter() {
      if (document.hidden) return;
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
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) updateCounter();
    });
  }

  // ------------------------------------------------------------
  // 4. CARTA ROMÁNTICA INTERACTIVA (SUPERPUESTA)
  // ------------------------------------------------------------
  function setupLetter() {
    const envelope = document.getElementById("romantic-envelope");
    const toggleBtn = document.getElementById("toggle-letter-btn");
    const toggleLabel = document.getElementById("toggle-letter-label");
    const letterModal = document.getElementById("letter-modal");
    const modalCloseBtn = document.getElementById("letter-modal-close");
    const paper = document.getElementById("letter-paper");
    const contentEl = document.getElementById("letter-content");
    const replayBtn = document.getElementById("replay-letter-btn");
    const showFullBtn = document.getElementById("show-full-letter-btn");
    const closeBtn = document.getElementById("close-letter-btn");

    if (!envelope || !toggleBtn || !letterModal || !paper || !contentEl) return;

    let isOpen = false;
    let openTimer = null;

    function openLetter(triggerEvent) {
      isOpen = true;
      envelope.classList.add("is-open");
      toggleBtn.setAttribute("aria-expanded", "true");
      toggleLabel.textContent = "💌 Carta abierta";

      if (window.RomanticEffects) {
        const x = (triggerEvent && triggerEvent.clientX) || window.innerWidth / 2;
        const y = (triggerEvent && triggerEvent.clientY) || window.innerHeight / 2;
        window.RomanticEffects.burst("corazones", x, y);
      }

      if (openTimer) clearTimeout(openTimer);
      openTimer = window.setTimeout(() => {
        if (!isOpen) return;
        paper.scrollTop = 0;
        letterModal.classList.add("is-open");
        letterModal.setAttribute("aria-hidden", "false");
        syncBodyModalLock();
        letterTyper.type(contentEl, config.carta.texto, 20);
      }, 220);
    }

    function closeLetter() {
      if (openTimer) {
        clearTimeout(openTimer);
        openTimer = null;
      }
      isOpen = false;
      letterTyper.stop();
      envelope.classList.remove("is-open");
      letterModal.classList.remove("is-open");
      letterModal.setAttribute("aria-hidden", "true");
      syncBodyModalLock();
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

    if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeLetter);
    if (closeBtn) closeBtn.addEventListener("click", closeLetter);

    letterModal.addEventListener("click", (e) => {
      if (e.target === letterModal) closeLetter();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && letterModal.classList.contains("is-open")) {
        closeLetter();
      }
    });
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
      syncBodyModalLock();
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      syncBodyModalLock();
    }

    grid.innerHTML = "";
    memories.forEach((item, index) => {
      const card = document.createElement("article");
      card.className = "memory-card reveal";
      card.style.transitionDelay = `${index * 70}ms`;

      const frame = document.createElement("div");
      frame.className = "memory-frame";
      frame.setAttribute("role", "button");
      frame.setAttribute("tabindex", "0");
      frame.setAttribute("aria-label", `Ver fotografía: ${item.titulo}`);

      const img = document.createElement("img");
      img.src = item.imagen;
      img.alt = item.titulo;
      img.loading = "lazy";
      img.decoding = "async";

      const replaceBtn = document.createElement("button");
      replaceBtn.className = "replace-photo-btn";
      replaceBtn.type = "button";
      replaceBtn.title = "Probar otra foto desde tu dispositivo";
      replaceBtn.setAttribute("aria-label", `Cambiar foto de ${item.titulo}`);
      replaceBtn.textContent = "📷";

      frame.append(img, replaceBtn);

      const meta = document.createElement("div");
      meta.className = "memory-meta";

      const dateEl = document.createElement("span");
      dateEl.className = "memory-date";
      dateEl.textContent = item.fecha;

      const titleEl = document.createElement("h3");
      titleEl.className = "memory-title";
      titleEl.textContent = item.titulo;

      const descEl = document.createElement("p");
      descEl.className = "memory-desc";
      descEl.textContent = item.descripcion;

      meta.append(dateEl, titleEl, descEl);
      card.append(frame, meta);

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
        const item = memories[pendingReplaceIndex];
        pendingReplaceIndex = null;
        if (!item || !item._imgEl) return;

        if (item._objectUrl) {
          URL.revokeObjectURL(item._objectUrl);
        }
        const objectUrl = URL.createObjectURL(file);
        item._objectUrl = objectUrl;
        item.imagen = objectUrl;
        item._imgEl.src = objectUrl;

        if (window.RomanticEffects) {
          window.RomanticEffects.burst("destellos", window.innerWidth / 2, window.innerHeight / 2);
        }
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
      syncBodyModalLock();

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
      syncBodyModalLock();
    }

    grid.innerHTML = "";
    buttons.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "surprise-btn";
      btn.dataset.surpriseId = item.id;

      const iconEl = document.createElement("span");
      iconEl.className = "surprise-icon";
      iconEl.setAttribute("aria-hidden", "true");
      iconEl.textContent = item.icono;

      const textWrap = document.createElement("span");
      textWrap.className = "surprise-text-wrap";

      const labelEl = document.createElement("span");
      labelEl.className = "surprise-label";
      labelEl.textContent = item.etiqueta;

      const subEl = document.createElement("span");
      subEl.className = "surprise-sub";
      subEl.textContent = "Toca para descubrir tu mensaje ✨";

      textWrap.append(labelEl, subEl);
      btn.append(iconEl, textWrap);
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
      let lastBurstAt = 0;
      sendHeartsBtn.addEventListener("click", (e) => {
        const now = Date.now();
        if (now - lastBurstAt < 450) return;
        lastBurstAt = now;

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
