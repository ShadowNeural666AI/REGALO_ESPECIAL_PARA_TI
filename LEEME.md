# ❤️ Regalo Virtual Romántico

Una página web romántica, interactiva, elegante y 100% personalizable diseñada como un regalo digital sorpresa.

## 📁 Estructura del Proyecto

```text
regalo-virtual/
├── index.html                    # Página principal
├── css/
│   └── styles.css                # Diseño visual, animaciones y responsive
├── js/
│   ├── config.js                 # ⭐ ARCHIVO PRINCIPAL PARA PERSONALIZAR TODO
│   ├── effects.js                # Corazones flotantes, pétalos y partículas brillantes
│   └── app.js                    # Interactividad (bienvenida, carta, galería, sorpresas)
├── assets/
│   └── images/
│       ├── oso-corazon.jpg       # Oso de peluche abrazando un corazón
│       ├── ramo-rosas.jpg        # Ramo de rosas rojas iluminadas
│       ├── rosa-especial.jpg     # Rosa luminosa para la sorpresa
│       └── recuerdos/            # 6 fotografías románticas (recuerdo-1.jpg a recuerdo-6.jpg)
└── LEEME.md                      # Esta guía
```

---

## 🖥️ Cómo abrirlo en tu navegador

1. Descomprime el archivo `regalo-virtual.zip` (o abre la carpeta `regalo-virtual`).
2. Haz doble clic sobre el archivo **`index.html`**.
3. Se abrirá automáticamente en Chrome, Edge, Safari o Firefox. ¡Listo para disfrutar!

---

## ✏️ Cómo personalizar nombres, fechas, mensajes y fotos

Todo el contenido está centralizado en **`js/config.js`**. Ábrelo con el Bloc de notas, VS Code o cualquier editor de texto:

1. **Nombres y fecha de inicio:** Edita `pareja.para`, `pareja.de` y `pareja.fechaInicio` (formato `AAAA-MM-DD`).
2. **Carta romántica:** Edita `carta.texto` y `carta.firma`.
3. **Fotografías de la galería:**
   - La galería ya incluye 6 fotografías románticas listas en `assets/images/recuerdos/` (`recuerdo-1.jpg` a `recuerdo-6.jpg`).
   - Si deseas reemplazarlas por tus propias fotos, simplemente guarda tus imágenes en esa carpeta con los mismos nombres o actualiza las rutas, títulos, fechas y descripciones en `galeria.recuerdos` dentro de `js/config.js`.
   - *Tip:* También puedes tocar el botón 📷 sobre cualquier foto dentro de la página para previsualizar tus propias fotos al instante.
4. **Mensajes de las sorpresas:** Edita los textos dentro de `sorpresas.botones`.

---

## 🌐 Cómo publicarlo GRATIS en Internet para compartir el enlace

### Opción 1: Netlify Drop (la más rápida — menos de 1 minuto)
1. Ingresa a [https://app.netlify.com/drop](https://app.netlify.com/drop) (crea una cuenta gratuita si aún no tienes una).
2. Arrastra y suelta la carpeta **`regalo-virtual`** completa dentro del recuadro de la página.
3. En unos segundos Netlify generará un enlace HTTPS (por ejemplo, `https://tu-regalo-especial.netlify.app`).
4. ¡Copia ese enlace y envíaselo a tu pareja por WhatsApp o mensaje!

### Opción 2: GitHub Pages (gratis y permanente)
1. Crea una cuenta gratuita en [https://github.com](https://github.com).
2. Crea un nuevo repositorio público (por ejemplo, `mi-regalo-para-ti`).
3. Haz clic en **Add file → Upload files** y sube todos los archivos y carpetas que están *dentro* de `regalo-virtual` (`index.html`, `css/`, `js/`, `assets/`).
4. Guarda con **Commit changes**.
5. Ve a **Settings → Pages**.
6. En **Branch**, selecciona `main` y `/ (root)`, luego pulsa **Save**.
7. En 1 o 2 minutos tu página estará en línea en `https://tu-usuario.github.io/mi-regalo-para-ti/`. ❤️
