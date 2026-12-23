# DESIGN.md — JAPT. Personal Brand & Multiplatform UI System

> **Identidad:** Ingeniería industrial suiza minimalista para Jorge Pulido (`japt.dev` / `@pulido.dev`).
> **Principio rector:** Rigor arquitectónico, alto contraste monocromático, retículas modulares limpias (`1px`/`1dp`) y uso quirúrgico del rojo carmesí (`#DC2626`, 5–10 % máximo).

---

## 1. Tokens de Color

### Modo Oscuro (Principal — Web, Android & Wear OS)

| Token | Hex | Uso |
| :--- | :--- | :--- |
| `--bg-amoled` | `#000000` | Fondo base True AMOLED (Wear OS y AOD) |
| `--bg-canvas` | `#0C0C0E` | Fondo base Carbon Matte (Web & Android) |
| `--bg-surface-1` | `#141417` | Tarjetas, paneles, widgets home, sidebars y barras |
| `--bg-surface-2` | `#1C1C20` | Inputs, estados hover, cajas de métricas, nivel 0 heatmap |
| `--bg-lockstar` | `#EB0C0C0E` | Widgets sobre pantalla de bloqueo (92% opacidad + borde `#27272A`) |
| `--border-grid` | `#27272A` | Retículas suizas y divisores (`1px` / `1dp solid`) |
| `--text-primary` | `#F4F4F5` | Títulos, texto principal, trazos del isotipo, botón primario |
| `--text-secondary` | `#A1A1AA` | Metadatos, etiquetas técnicas, descripciones |
| `--text-muted` | `#71717A` | Footers y etiquetas auxiliares (contraste WCAG AA) |
| `--accent-crimson` | `#DC2626` | Núcleo del isotipo `◆`, punto `JAPT.`, prefijos `//`, estado grabando/detener, indicador de pestaña activa, pico máximo heatmap |

### Modo Claro (Docs, PDFs & Apps Light Mode)

| Token | Hex | Uso |
| :--- | :--- | :--- |
| `--bg-light-canvas` | `#F4F4F5` | Fondo base (`#F8F8FA` opcional en presentaciones) |
| `--bg-light-surface` | `#FFFFFF` | Tarjetas, paneles y widgets |
| `--bg-light-surface-2` | `#E4E4E7` | Inputs secundarios y cajas de métricas |
| `--border-light` | `#D4D4D8` | Líneas divisorias (`1px` / `1dp solid`) |
| `--text-light-primary` | `#0C0C0E` | Títulos, texto principal, trazos del isotipo, botón primario |
| `--text-light-secondary` | `#52525B` | Texto secundario y metadatos |

> **Regla Android / Wear OS:** desactivar el tintado dinámico de Material You (`system_accent1_*`) en apps y widgets para preservar la identidad monocromática + carmesí quirúrgico.

---

## 2. Tipografía y Numeración Técnica

| Rol | Familia | Peso | Uso |
| :--- | :--- | :--- | :--- |
| **Headings & Wordmark** | `Space Grotesk` | `700` | Títulos, wordmarks (`JAPT.`, `MOEBIUS MIND`), botones primarios, contadores hero |
| **Body** | `Inter` / Sans-serif | `400` / `500` | Párrafos, cuerpo de lectura, formularios |
| **Technical / Metadata** | `JetBrains Mono` | `500` | Prefijos numerados (`01 // CONSTANCIA`), estados (`LIVE`), pestañas, rutas, código, `BY JAPT.DEV` |

- **Jerarquía numerada:** prefijar bloques principales con `01 // TÍTULO` (`11–11.5sp`, `letter-spacing: 0.08em`, `#A1A1AA` con `//` en `#DC2626`).
- **Números tabulares (`tnum`):** obligatorio en contadores de racha, relojes, temporizadores de grabación, calendarios y métricas para evitar saltos horizontales.

---

## 3. Geometría y Reglas de Interfaz

- **Botones primarios:** contraste monocromático (`#F4F4F5` con texto `#0C0C0E` en dark; `#0C0C0E` con texto `#F4F4F5` en light). **Nunca** usar `#DC2626` para botones primarios normales; reservarlo para detener grabación, alertas o acciones destructivas.
- **Radios mecánicos:** `0–2px` en web (máximo `4px` en controles); `4dp` en tarjetas, botones, inputs y widgets Android/Wear OS; `2–3dp` en celdas de heatmap y badges; `1dp` en divisores e indicadores cuadrados. **Cero botones píldora (`28dp`/`9999px`) ni squircles.**
- **Arquitectura de marca en productos:** cada aplicación hereda el chasis base y firma con:
  - Prefijo de suite: `JAPT. // [APP]` (ej. `JAPT. // 01`), o
  - Marca de producto propia + autoría discreta: `[PRODUCTO]` (`Space Grotesk Bold`) + `BY JAPT.DEV` (`JetBrains Mono`, `.` en `#DC2626`).
- **Handles:** usar `JAPT.` y el isotipo **JP Eje Compartido** como sistema de marca; mantener `@pulido.dev` únicamente como handle social personal.

---

## 4. Iconografía y Sistemas de Marca

### Isotipo Oficial (`01 // JP Eje Compartido`)
Ver [`assets/svg/jp-eje-compartido.svg`](assets/svg/jp-eje-compartido.svg). Trazos `#F4F4F5` (`#0C0C0E` en light), `stroke-width="9"`, `stroke-linecap="butt"`, `stroke-linejoin="miter"`, con rombo central `#DC2626`.

### Isotipos de Producto (Familia `by JAPT.DEV`)
Todo producto propio con identidad independiente debe construirse con las mismas reglas geométricas: trazo angular `stroke-width="8..9"`, `butt`/`miter`, diagonales limpias a 45° y el **rombo carmesí `#DC2626`** como firma central de la familia `JAPT.`:
- **Moebius Mind:** [`assets/svg/moebius-angular.svg`](assets/svg/moebius-angular.svg)
- **FrameDate:** [`assets/svg/framedate-viewfinder.svg`](assets/svg/framedate-viewfinder.svg) y vectores Android en [`assets/android/framedate/`](assets/android/framedate/)
- **japt-watch (Wear OS):** variantes AMOLED/AOD y set de 8 iconos de clima geométricos en [`assets/svg/watch/`](assets/svg/watch/)

### Iconografía Interna (`24×24 dp`)
- Trazo uniforme de **`2dp`**, `strokeLineCap="butt"` y `strokeLineJoin="miter"` (cero puntas redondeadas).
- Indicadores de estado en widgets/barras: **rombos o cuadrados geométricos**, nunca emojis ni iconos orgánicos redondeados.

---

## 5. Movimiento y Estados de IA

- **Curva única:** `cubic-bezier(0.22, 1, 0.36, 1)` (mecánica, cero rebote elástico).
- **Firma de entrada:** `01 // SPINE` (0–550ms) → `02 // J + P` (520–1100ms) → `03 // AI CORE` (1100–1650ms).
- **Hover / Reloj:** estructura fija; únicamente el rombo carmesí gira `90°` de forma mecánica.
- **AI Thinking / Inferencia:** estructura del isotipo inmóvil; únicamente el rombo central `#DC2626` ejecuta un pulso rítmico contenido.

---

## 6. Escala de Heatmap (5 Niveles)

| Nivel | Dark | Light | Significado |
| :--- | :--- | :--- | :--- |
| `0` | `#1C1C20` (borde `#27272A`) | `#E4E4E7` (borde `#D4D4D8`) | Sin actividad |
| `1` | `#3F3F46` | `#D4D4D8` | Actividad base |
| `2` | `#71717A` | `#A1A1AA` | Actividad media |
| `3` | `#F4F4F5` | `#0C0C0E` | Alta actividad |
| `4` | `#DC2626` | `#DC2626` | Pico máximo (acento quirúrgico) |

---

## 7. Prohibiciones (Don'ts)

- No usar brillos neón (glows), blobs de color, degradados llamativos, biseles 3D ni estética liquid glass.
- No saturar pantallas con fondos rojos (`#DC2626` máximo 5–10 %).
- No usar clichés de código (`< />`) ni estrellas curvas genéricas de IA (`✦`) en lugar del rombo central `◆`.
- No usar emojis ni iconos redondeados en barras, botones o widgets.
- No usar animaciones con rebote elástico (`spring`, `bounce`, `OvershootInterpolator`).
