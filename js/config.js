/**
 * ============================================================
 * CONFIGURACIÓN PERSONALIZABLE DEL REGALO VIRTUAL ❤️
 * ============================================================
 * Edita cualquier texto, nombre, fecha, fotografía o mensaje
 * en este archivo y guarda los cambios. ¡Todo se actualizará
 * automáticamente en la página web!
 */

window.REGALO_CONFIG = {
  // 1. Nombres y fecha especial (opcional para el contador de amor)
  pareja: {
    para: "Mi Amor",
    de: "Con todo mi corazón",
    // Formato YYYY-MM-DD (ejemplo: "2024-02-14"). Cambia esta fecha por la suya.
    fechaInicio: "2024-02-14",
    mostrarContador: true,
    tituloContador: "Cada instante a tu lado cuenta"
  },

  // 2. Pantalla de Bienvenida
  bienvenida: {
    etiqueta: "Un detalle creado solo para ti",
    titulo: "HE PREPARADO ALGO ESPECIAL PARA TI ❤️",
    subtitulo: "Porque hay personas que llegan a nuestra vida y la convierten en algo maravilloso...",
    boton: "💌 ABRIR MI REGALO"
  },

  // 3. Sección Principal: Mi Amor
  principal: {
    etiqueta: "Mi Amor",
    titulo: "TE AMO, MI AMOR ❤️",
    subtitulo: "Eres mi pensamiento favorito al despertar y el sueño más bonito al cerrar los ojos.",
    textoOso: "Un abrazo eterno lleno de cariño",
    textoRosas: "Rosas que nunca se marchitan, como mi amor por ti"
  },

  // 4. Carta Romántica Interactiva
  carta: {
    etiqueta: "Desde el fondo de mi corazón",
    titulo: "Una Carta Para Ti",
    botonAbrir: "💌 Abrir mi carta",
    botonCerrar: "Guardar carta",
    botonReleer: "✨ Volver a escribir",
    saludoSobre: "Para la persona más especial de mi vida",
    texto: `Mi amor:

Quiero que sepas lo importante que eres para mí. Gracias por cada sonrisa, cada momento compartido y por hacer que mis días sean más especiales.

No necesito regalos costosos para demostrarte lo mucho que te amo, porque tenerte en mi vida es uno de los regalos más bonitos que puedo recibir.

Quiero seguir compartiendo momentos contigo, cumplir sueños juntos y construir recuerdos que permanezcan siempre en nuestros corazones.

Nunca olvides que eres una persona muy especial para mí.

TE AMO CON TODO MI CORAZÓN. ❤️`,
    firma: "Siempre tuyo/a ❤️"
  },

  // 5. Galería de Recuerdos ("NUESTROS MOMENTOS ESPECIALES")
  // Para usar tus propias fotos:
  // 1) Copia tus fotos en la carpeta: assets/images/recuerdos/
  // 2) Cambia la ruta "imagen" por el nombre de tu foto (ej: "assets/images/recuerdos/foto1.jpg")
  galeria: {
    etiqueta: "Instantes inolvidables",
    titulo: "NUESTROS MOMENTOS ESPECIALES",
    subtitulo: "Cada fotografía guarda un latido, una sonrisa y una historia que atesoro para siempre.",
    recuerdos: [
      {
        imagen: "assets/images/recuerdos/recuerdo-1.jpg",
        titulo: "Nuestro Comienzo",
        fecha: "El día que todo cambió",
        descripcion: "Desde ese instante supe que mi vida sería mucho más bonita contigo."
      },
      {
        imagen: "assets/images/recuerdos/recuerdo-2.jpg",
        titulo: "Tu Sonrisa Favorita",
        fecha: "Un momento mágico",
        descripcion: "Tu risa tiene el poder de iluminar hasta el día más gris."
      },
      {
        imagen: "assets/images/recuerdos/recuerdo-3.jpg",
        titulo: "Caminando Juntos",
        fecha: "De la mano siempre",
        descripcion: "No importa el destino, si voy tomado/a de tu mano todo es perfecto."
      },
      {
        imagen: "assets/images/recuerdos/recuerdo-4.jpg",
        titulo: "Noches Inolvidables",
        fecha: "Bajo las estrellas",
        descripcion: "Conversaciones eternas, abrazos cálidos y promesas al oído."
      },
      {
        imagen: "assets/images/recuerdos/recuerdo-5.jpg",
        titulo: "Pequeños Detalles",
        fecha: "Nuestro lenguaje de amor",
        descripcion: "En los gestos más sencillos descubrí el amor más grande."
      },
      {
        imagen: "assets/images/recuerdos/recuerdo-6.jpg",
        titulo: "Nuestro Futuro",
        fecha: "Todo lo que nos espera",
        descripcion: "Aún nos quedan mil aventuras, sueños y recuerdos por vivir juntos."
      }
    ]
  },

  // 6. Sección de Sorpresas (4 botones interactivos)
  sorpresas: {
    etiqueta: "Toca cada botón con el corazón",
    titulo: "Pequeñas Sorpresas Para Ti",
    subtitulo: "Cada detalle guarda un mensaje especial pensado únicamente para hacerte sonreír.",
    botones: [
      {
        id: "cuanto-te-amo",
        icono: "❤️",
        etiqueta: "¿SABES CUÁNTO TE AMO?",
        tituloModal: "Más de lo que las palabras alcanzan a decir ❤️",
        efecto: "corazones",
        mensajes: [
          "Te amo más allá del infinito, más que a cada estrella en el cielo nocturno, y cada día encuentro una razón nueva para amarte todavía más.",
          "Si tuviera que elegir de nuevo en esta vida y en mil vidas más, te volvería a elegir a ti sin dudarlo un solo segundo.",
          "Mi amor por ti se mide en cada pensamiento bonito que me regalas, en cada abrazo que me da paz y en las ganas infinitas de verte feliz."
        ]
      },
      {
        id: "mensaje-para-ti",
        icono: "💌",
        etiqueta: "UN MENSAJE PARA TI",
        tituloModal: "Un susurro directo a tu corazón 💌",
        efecto: "destellos",
        mensajes: [
          "Gracias por existir, por ser exactamente como eres y por llenar mi mundo de ternura. Contigo entendí que el hogar no es un lugar, eres tú.",
          "Cuando tengas un día difícil, recuerda siempre esto: aquí estoy yo, admirándote, cuidándote y amándote con toda mi alma.",
          "Eres la coincidencia más hermosa de mi destino y mi capítulo favorito de todos los tiempos."
        ]
      },
      {
        id: "una-rosa",
        icono: "🌹",
        etiqueta: "UNA ROSA PARA MI PERSONA FAVORITA",
        tituloModal: "Esta rosa es solo para ti 🌹",
        efecto: "petalos",
        mostrarRosa: true,
        mensajes: [
          "Te entrego esta rosa eterna que nunca perderá su brillo, como símbolo de un cariño sincero, profundo e incondicional.",
          "Cada pétalo guarda un deseo bonito para ti: alegría, paz, amor infinito y una vida llena de momentos luminosos a mi lado.",
          "Entre millones de flores en el mundo, tú siempre serás la más especial y la que ilumina mi corazón."
        ]
      },
      {
        id: "sorpresa-especial",
        icono: "✨",
        etiqueta: "PRESIONA PARA UNA SORPRESA",
        tituloModal: "¡Sorpresa de amor para ti! ✨",
        efecto: "celebracion",
        esPromesa: true,
        mensajes: [
          "✨ VALE INFINITO DE AMOR ✨\n\nEste vale es canjeable en cualquier momento por:\n• Un abrazo largo que cure cualquier cansancio\n• Mil besos llenos de ternura\n• Una cita especial solo para nosotros dos\n• Y mi promesa de amarte hoy, mañana y siempre. ❤️",
          "✨ PROMESA BAJO LAS ESTRELLAS ✨\n\nPrometo celebrar tus logros, sostener tu mano en los retos, escucharte con el corazón y recordarte todos los días lo maravillosa persona que eres. ❤️"
        ]
      }
    ]
  }
};
