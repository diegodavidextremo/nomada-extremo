# NÓMADA EXTREMO 3.0

Web del proyecto académico **Nómada Extremo**, creado por **Diego David Gómez García** (`Diego David Extremo`) durante 1.º GMN (2025–2026) y desarrollado en **2.º GMN (2026–2027)** dentro del Proyecto Intermodular del **IES Europa de Águilas (Murcia)**.

- **Web publicada:** https://diegodavidextremo.github.io/nomada-extremo/
- **Estado:** Proyecto académico **no operativo** (sin reservas, cobros, ventas ni actividades comerciales reales).

## Qué incluye

- **69 páginas HTML estáticas** organizadas en portada, catálogo de 33 experiencias principales en 8 familias, fichas técnicas individuales, packs, viajes, Escuela Nómada, seguridad, material, Logbook conceptual, comunidad, guías editoriales y memoria de 2.º GMN.
- **8 guías editoriales** de *Material y destinos* (barranquismo, escalada, espeleología y vía ferrata) con fotografías de referencia licenciadas y atribuidas.
- **Multidioma en 7 idiomas:** `ES`, `EN`, `FR`, `DE`, `IT`, `PT` y `NL`, con panel opcional de países y territorios por idioma.
- **Buscador global (`Ctrl + K` / `⌘ + K`)** integrado con `assets/data/activity-specs.json` y `assets/data/assistant-index.json`.
- **Asistente editorial local** (sin IA generativa ni envío de conversaciones).
- **Funciones interactivas:** recomendador de actividades en 3 pasos, mapa interactivo de zonas de Águilas y Murcia, checklist interactiva e imprimible de material por actividad, referencias meteorológicas (AEMET / Windy) y vista de resumen ejecutivo de 1 pantalla para la defensa académica.

## Estructura del proyecto

```text
.
├── *.html                    # Páginas principales, fichas, guías y memoria GMN
├── assets/
│   ├── css/                  # Hojas fuente + shared.css generado
│   ├── data/                 # JSON de especificaciones, índice, zonas e idiomas
│   ├── documents/            # PDF descargable de ficha de campo
│   ├── fonts/                # Fuentes locales woff2
│   ├── icons/                # Favicons y manifest PWA
│   ├── images/               # Imágenes optimizadas (WebP), editoriales y banderas
│   └── js/                   # Componentes compartidos, buscador, i18n y widgets
├── docs/                     # Auditorías e informes de evolución
├── i18n/                     # Catálogos de traducción y subconjuntos compactos
└── tools/                    # Scripts de generación, auditoría y tests Playwright
```

## Validación local

Desde la raíz del proyecto (Node.js 22+):

```bash
node tools/build-audit-assets.js       # Regenera shared.css, activity-specs.js e i18n/compact
node tools/build-assistant-index.js    # Regenera assets/data/assistant-index.json
node tools/audit-stage3.js             # Auditoría estática: enlaces, IDs, H1, JSON, JS y GMN
node tools/build-audit-assets.js --check
node tools/build-assistant-index.js --check
node tools/responsive-accessibility-audit.js --summary
```

El workflow de integración continua está definido en `.github/workflows/validate.yml`.

## Nota de privacidad y licencias

- Los contenidos de demostración (precios, reseñas editoriales, formularios y Logbook) no representan operaciones comerciales reales.
- Las fotografías de referencia de Wikimedia Commons conservan su autoría y licencia original en los pies de foto.
- Las imágenes generadas o ilustrativas están señalizadas en las páginas donde aparecen.
