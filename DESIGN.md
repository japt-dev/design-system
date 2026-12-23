# DESIGN.md — JAPT. Personal Brand & Multiplatform UI System (`v1.4.1`)

> **Identidad:** Ingeniería industrial suiza minimalista para Jorge Pulido (`japt.dev` / `@pulido.dev`).
> **Principio rector:** Rigor arquitectónico, alto contraste monocromático, retículas modulares limpias (`1px`/`1dp`) y uso quirúrgico del rojo carmesí (`#DC2626`, 5–10 % máximo).

---

## 1. Tokens de Color y Contraste WCAG AA

### Modo Oscuro (Principal — Web, Android & Wear OS)

| Token | Hex | Uso |
| :--- | :--- | :--- |
| `--bg-amoled` | `#000000` | Fondo base True AMOLED (Wear OS y AOD) |
| `--bg-canvas` | `#0C0C0E` | Fondo base Carbon Matte (Web & Android) |
| `--bg-surface-1` | `#141417` | Tarjetas, paneles, widgets home, sidebars y barras |
| `--bg-surface-2` | `#1C1C20` | Inputs, estados hover, cajas de métricas, nivel 0 heatmap |
| `--bg-lockstar` | `#EB0C0C0E` | Widgets sobre pantalla de bloqueo (92% opacidad + borde `#27272A`) |
| `--border-grid` | `#27272A` | Retículas suizas y divisores estructurales (`1px` / `1dp solid`) |
| `--border-control` | `#71717A` | Bordes de controles e inputs (`3.51:1` sobre Surface 2, WCAG 1.4.11) |
| `--text-primary` | `#F4F4F5` | Títulos, texto principal, trazos del isotipo, botón primario |
| `--text-secondary` | `#A1A1AA` | Metadatos, etiquetas técnicas, descripciones |
| `--text-muted` | `#71717A` | Footers y etiquetas auxiliares |
| `--accent-crimson` | `#DC2626` | **Marca:** rombo `◆`, punto `JAPT.`, `//`, tab activa, pico heatmap. **Semántico crítico:** REC, Error Boundary, destructivo |
| `--text-on-danger` | `#FFFFFF` | Texto sobre botones destructivos o `DETENER GRABACIÓN` (`4.83:1` WCAG AA) |
| `--japt-color-danger-text` | `#EF4444` | Texto pequeño de error/alerta sobre `#0C0C0E` (`5.19:1`) / Surface 2 (`4.51:1`) |

### Modo Claro (Docs, PDFs & Apps Light Mode)

| Token | Hex | Uso |
| :--- | :--- | :--- |
| `--bg-canvas` | `#F4F4F5` | Fondo base (`--bg-canvas-alt: #F8F8FA` opcional en presentaciones) |
| `--bg-surface-1` | `#FFFFFF` | Tarjetas, paneles y widgets |
| `--bg-surface-2` | `#E4E4E7` | Inputs secundarios y cajas de métricas |
| `--border-grid` | `#D4D4D8` | Líneas divisorias (`1px` / `1dp solid`) |
| `--text-primary` | `#0C0C0E` | Títulos, texto principal, trazos del isotipo, botón primario |
| `--text-secondary` | `#52525B` | Texto secundario y metadatos |
| `--japt-color-danger-text` | `#B91C1C` | Texto pequeño de error/alerta sobre `#F4F4F5` / `#FFFFFF` (~6.0:1 WCAG AA) |

### Pares de Contraste Permitidos (WCAG 2.1 AA + 1.4.11 — Validado en CI)

| Par | Ratio exacto | Estado |
| :--- | :--- | :--- |
| `#F4F4F5` sobre `#0C0C0E` | `17.78:1` | AAA — Texto principal (Dark) |
| `#A1A1AA` sobre `#0C0C0E` | `7.63:1` | AAA — Metadatos y texto secundario (Dark) |
| `#EF4444` sobre `#0C0C0E` | `5.19:1` | AA — Texto pequeño de error/alerta (Dark; `4.51:1` en Surface 2) |
| `#0C0C0E` sobre `#F4F4F5` | `17.78:1` | AAA — Texto principal (Light) |
| `#52525B` sobre `#F4F4F5` | `7.03:1` | AAA — Metadatos y texto secundario (`--text-secondary` en Light) |
| `#B91C1C` sobre `#F4F4F5` | `5.89:1` | AA — Texto pequeño de error/alerta (Light) |
| `#FFFFFF` sobre `#DC2626` | `4.83:1` | AA — `--text-on-danger` en botón `DETENER GRABACIÓN` / destructivo |
| `#71717A` sobre `#1C1C20` / `#E4E4E7` | `3.51:1` / `3.81:1` | WCAG 1.4.11 — `--border-control` para bordes interactivos de inputs |
| `#DC2626` sobre `#0C0C0E` / `#F4F4F5` | `4.05:1` / `4.39:1` | **Solo gráficos**, bordes, rombo `◆`, prefijos `//` o pico heatmap |
| `#A1A1AA` sobre `#F4F4F5` | `2.35:1` | **Prohibido en Light** — Solo válido en Dark Mode; nunca heredar en `[data-theme="light"]` |

> **Regla de Voz Bilingüe:** telemetría y prefijos técnicos en **inglés** (`EN_PREFIX //`, uppercase, `JetBrains Mono`: formato híbrido `OK // SINCRONIZADO`, `WARN // COLA OFFLINE`, `SYNC 64%`); interfaz, pestañas, títulos y acciones humanas en **español** (`ES`, `Inter` / `Space Grotesk`).

> **Regla Android / Wear OS:** desactivar el tintado dinámico de Material You (`system_accent1_*`) en apps y widgets para preservar la identidad monocromática + carmesí quirúrgico.

---

## 2. Estados Semánticos, Espaciado y Capas

### Estrategia Semántica Monocromática
Para preservar el 90–95 % monocromático y evitar verdes/amarillos/azules arbitrarios, los estados informativos usan **prefijos técnicos**:
- **Success:** `OK //` (`#F4F4F5` dark / `#0C0C0E` light)
- **Warning:** `WARN //` (`#F4F4F5` dark / `#0C0C0E` light)
- **Info:** `INFO //` (`#A1A1AA` dark / `#52525B` light)
- **Danger:** borde/acento `#DC2626` + texto de validación `--japt-color-danger-text` (`#EF4444` dark / `#B91C1C` light).
- **Disabled:** `opacity: 0.4`, `fg: #52525B`, `bg: #141417`, `border: #27272A`.
- **Skeleton:** `base: #141417`, `highlight: #1C1C20` (`baseLight: #E4E4E7`, `highlightLight: #F4F4F5`).

### Estados de Sistema (Empty · Loading / Skeleton · Error Boundary)
> **Regla explícita:** Prohibidos los spinners circulares genéricos, shimmer con gradientes y fondos rojos saturados en errores; usar **Skeleton plano**, **barra hairline `2px`** o **Error Boundary con borde `1px solid #DC2626`**.

1. **Empty State (`00 // EMPTY`):** contenedor `Surface 1` (`#141417`), borde `1px dashed var(--border-grid)`, radio `4px`/`4dp`, padding `32–48px`. Prefijo técnico `00 // SIN REGISTROS` (`--text-secondary`), glifo opcional `◆` en `#52525B` (nunca carmesí), título factual (`h3`), descripción máx. 2 líneas y botón primario monocromático.
2. **Loading / Skeleton (`STATE: LOADING`):**
   - *A. Skeleton de layout:* bloques planos `2px`/`4px` con pulso mecánico discreto entre `--state-skeleton-base` y `--state-skeleton-highlight` (`1400ms`, `cubic-bezier(0.22, 1, 0.36, 1)`, alterno). Bajo `prefers-reduced-motion: reduce`: bloque estático en `--state-skeleton-base` con borde `1px solid var(--border-grid)`.
   - *B. Progreso determinado/indeterminado:* barra hairline `2px` (`border-radius: 0px`), track `#27272A`, activa `#F4F4F5` (dark) / `#0C0C0E` (light), etiqueta `SYNC // 64%` en `JetBrains Mono` con `tnum`.
   - *C. Inferencia / AI Thinking:* isotipo estático con rombo `#DC2626` en pulso contenido + etiqueta `AI // PROCESANDO`.
   - *Android / Jetpack Compose:* usar `Box` con `animateColorAsState` (sin `CircularProgressIndicator` por defecto) y `LinearProgressIndicator` de `2.dp` con `strokeCap = StrokeCap.Butt`.
3. **Error Boundary / System Fault (`ERR // FAULT`):** contenedor `Surface 1` (`#141417`), borde `1px solid #DC2626`, radio `4px`. Cabecera `ERR // [CÓDIGO]` en `--japt-color-danger-text` (WCAG AA), título claro, traza opcional en `Surface 2` (`1px solid #27272A`, `JetBrains Mono 12px`) + botón primario monocromático (`Reintentar`) y secundario `1px` (`Copiar log` / `Volver`).

### Escala de Espaciado (`space`, base `4px` / `4dp`)
`0` (`0px`), `1` (`4px`), `2` (`8px`), `3` (`12px`), `4` (`16px`), `5` (`20px`), `6` (`24px`), `8` (`32px`), `10` (`40px`), `12` (`48px`), `16` (`64px`), `20` (`80px`), `24` (`96px`).

### Capas (`zIndex`)
`base: 0` · `sticky: 100` · `dropdown: 200` · `overlay: 300` · `modal: 400` · `toast: 500`.

---

## 3. Tipografía y Numeración Técnica

| Token | Familia | Peso | Web / Android | Line Height | Tracking | Uso |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `display` | `Space Grotesk` | `700` | `3rem` / `48sp` | `1.05` | `-0.03em` | Hero, contadores principales |
| `h1` | `Space Grotesk` | `700` | `2rem` / `32sp` | `1.15` | `-0.02em` | Títulos de sección |
| `h2` | `Space Grotesk` | `700` | `1.375rem` / `22sp` | `1.25` | `-0.015em` | Subtítulos, encabezados de tarjeta |
| `h3` | `Space Grotesk` | `700` | `1.0625rem` / `17sp` | `1.3` | `-0.01em` | Bloques internos |
| `body` | `Inter` | `400` | `0.9375rem` / `15sp` | `1.6` | `0em` | Lectura principal |
| `body-sm` | `Inter` | `400/500` | `0.8125rem` / `13sp` | `1.5` | `0em` | Descripciones secundarias, ayuda |
| `mono-label` | `JetBrains Mono` | `500` | `0.75rem` / `12sp` | `1.2` | `0.08em` | Prefijos `01 //`, badges, metadatos |
| `mono-metric` | `JetBrains Mono` | `500` | `1.5rem` / `24sp` | `1.1` | `0.02em` | Relojes, rachas, timers (`tnum`) |

- **Jerarquía numerada:** prefijar bloques principales con `01 // TÍTULO` (`letter-spacing: 0.08em`, `#A1A1AA` con `//` en `#DC2626`).
- **Números tabulares (`tnum`):** obligatorio en contadores de racha, relojes, temporizadores de grabación, calendarios y métricas para evitar saltos horizontales.

---

## 4. Geometría, Foco y Reglas de Interfaz

- **Botones primarios:** contraste monocromático (`#F4F4F5` con texto `#0C0C0E` en dark; `#0C0C0E` con texto `#F4F4F5` en light). **Nunca** usar `#DC2626` para botones primarios normales; reservarlo para detener grabación, alertas o acciones destructivas.
- **Radios mecánicos:** `0–2px` en web (máximo `4px` en controles); `4dp` en tarjetas, botones, inputs y widgets Android/Wear OS; `2–3dp` en celdas de heatmap y badges; `1dp` en divisores e indicadores cuadrados. **Cero botones píldora (`28dp`/`9999px`) ni squircles.**
- **Foco por teclado (`:focus-visible`):** `outline: var(--japt-focus-width) solid var(--japt-focus-color); outline-offset: var(--japt-focus-offset);` (`2px`, offset `2px`, `#F4F4F5` en dark y `#0C0C0E` en light). Obligatorio en botones, links, tabs, swatches, celdas del heatmap, inputs y controles de cierre.
- **Arquitectura de marca en productos:** cada aplicación hereda el chasis base y firma con:
  - Prefijo de suite: `JAPT. // [APP]` (ej. `JAPT. // 01`), o
  - Marca de producto propia + autoría discreta: `[PRODUCTO]` (`Space Grotesk Bold`) + `BY JAPT.DEV` (`JetBrains Mono`, `.` en `#DC2626`).
- **Handles:** usar `JAPT.` y el isotipo **JP Eje Compartido** como sistema de marca; mantener `@pulido.dev` únicamente como handle social personal.

---

## 5. Iconografía, Favicons y Familia de Isotipos

### Isotipo Oficial (`01 // JP Eje Compartido`)
Ver [`assets/svg/jp-eje-compartido.svg`](assets/svg/jp-eje-compartido.svg). Trazos `#F4F4F5` (`#0C0C0E` en light), `stroke-width="9"`, `stroke-linecap="butt"`, `stroke-linejoin="miter"`, con rombo central `#DC2626`.

### Isotipos de Producto (Familia `by JAPT.DEV`)
Todo producto propio con identidad independiente debe construirse con las mismas reglas geométricas: trazo angular `stroke-width="8..9"`, `butt`/`miter`, diagonales limpias a 45° y el **rombo carmesí `#DC2626`** como firma central de la familia `JAPT.`:
- **Moebius Mind:** [`assets/svg/moebius-angular.svg`](assets/svg/moebius-angular.svg)
- **FrameDate:** [`assets/svg/framedate-viewfinder.svg`](assets/svg/framedate-viewfinder.svg) y vectores Android en [`assets/android/framedate/`](assets/android/framedate/)
- **japt-watch (Wear OS):** variantes AMOLED/AOD y set de 8 iconos de clima geométricos en [`assets/svg/watch/`](assets/svg/watch/)

### Favicons & App Icons
- **Web Favicons:** isotipo standalone (sin wordmark) a `16×16`, `32×32` y `48×48` en variantes Dark (`#0C0C0E` / `#000000`) y Light (`#F4F4F5` / `#FFFFFF`).
- **Android Adaptive Icon:** lienzo `108×108 dp` con zona segura circular de **`66 dp`** centrada.
- **Wear OS:** máscara circular sobre fondo True AMOLED `#000000` respetando margen perimetral de seguridad.

### Iconografía Interna (`24×24 dp`)
- Trazo uniforme de **`2dp`**, `strokeLineCap="butt"` y `strokeLineJoin="miter"` (cero puntas redondeadas).
- Indicadores de estado en widgets/barras: **rombos o cuadrados geométricos**, nunca emojis ni iconos orgánicos redondeados.

---

## 6. Movimiento, Duraciones y Reduced Motion

- **Curva única:** `cubic-bezier(0.22, 1, 0.36, 1)` (mecánica, cero rebote elástico ni sobreimpulso `scale(1.06)`).
- **Duraciones (`motion.duration`):** `instant: 100ms` (hover bordes/links) · `fast: 150ms` (botones/tabs/tooltips) · `normal: 250ms` (modales/paneles/rotación `90°`) · `slow: 400ms` (cambios de tema/vista) · `skeleton: 1400ms` (pulso mecánico alterno) · `signature: 1650ms` (entrada de 3 fases).
- **Firma de entrada:** `01 // SPINE` (`0–550ms`) → `02 // J + P` (`520–1100ms`) → `03 // AI CORE` (`1100–1650ms`, escala estrictamente monotónica `scale(0.45) → scale(1)`). Usar `1650ms` **únicamente en cold start, About o Hero web**; en navegación recurrente o micro-capturas mostrar el isotipo ensamblado o una variante compacta (`≤ 350ms`).
- **Hover / Reloj:** estructura fija; únicamente el rombo carmesí gira `90°` de forma mecánica (`250ms`).
- **AI Thinking / Inferencia:** estructura del isotipo inmóvil; únicamente el rombo central `#DC2626` ejecuta un pulso rítmico contenido.
- **Reduced Motion (Accesibilidad):**
  - **Web:** bajo `@media (prefers-reduced-motion: reduce)`, renderizar `.jp-spine`, `.jp-j`, `.jp-p` y `.jp-core` en estado final (`animation: none; opacity: 1; stroke-dashoffset: 0; transform: scale(1)`) y desactivar transiciones/pulsos repetitivos.
  - **Android / Wear OS:** respetar `Settings.Global.ANIMATOR_DURATION_SCALE == 0f` y sustituir el pulso de *AI Thinking* por un indicador estático con etiqueta técnica (`PROC //`).

---

## 7. Escala de Heatmap (5 Niveles)

| Nivel | Dark | Light | Significado |
| :--- | :--- | :--- | :--- |
| `0` | `#1C1C20` (borde `#27272A`) | `#E4E4E7` (borde `#D4D4D8`) | Sin actividad |
| `1` | `#3F3F46` | `#D4D4D8` | Actividad base |
| `2` | `#71717A` | `#A1A1AA` | Actividad media |
| `3` | `#F4F4F5` | `#0C0C0E` | Alta actividad |
| `4` | `#DC2626` | `#DC2626` | Pico máximo (acento quirúrgico) |

---

## 8. Prohibiciones (Don'ts)

- No usar brillos neón (glows), blobs de color, degradados llamativos, biseles 3D ni estética liquid glass.
- No saturar pantallas con fondos rojos (`#DC2626` máximo 5–10 %) ni usar `#DC2626` para texto pequeño sobre fondos oscuros (usar `--japt-color-danger-text`).
- No usar clichés de código (`< />`) ni estrellas curvas genéricas de IA (`✦`) en lugar del rombo central `◆`.
- No usar emojis ni iconos redondeados en barras, botones o widgets.
- No usar animaciones con rebote elástico (`spring`, `bounce`, `OvershootInterpolator`, `scale(1.06)`).

---

## 9. Consumo Nativo (Android / Wear OS) y Generador de Tokens

> **Regla de fuente única de verdad:** Nunca editar `tokens/tokens.css`, `tokens/android/JaptTokens.kt`, `tokens/wear/JaptWearTokens.kt`, `tokens/android/values/japt_colors.xml` ni `tokens/android/values-night/japt_colors.xml` manualmente; modificar `tokens/tokens.json` y ejecutar `npm run build:tokens`.

- **Generar todas las plataformas:** `npm run build:tokens` (Node.js ≥ 18 nativo, cero dependencias externas).
- **Validar paridad, WCAG AA/1.4.11, SemVer y CSS vars:** `npm run check:tokens` (falla con exit code `1` ante cualquier desfase).
- **Android Jetpack Compose:** importar `dev.japt.designsystem.tokens.*` desde [`tokens/android/JaptTokens.kt`](tokens/android/JaptTokens.kt) (`JaptColors`, `JaptDarkColorScheme`, `JaptLightColorScheme` con `dynamicColor = false`, `JaptRadii`, `JaptSpace`, `JaptMotion`, `JaptTypography`).
- **Android Views / Glance Widgets:** copiar `tokens/android/values/japt_colors.xml` y `tokens/android/values-night/japt_colors.xml` a `res/values/` y `res/values-night/` para cambio automático Dark/Light.
- **Wear OS Compose:** importar `dev.japt.designsystem.wear.JaptWearTokens` desde [`tokens/wear/JaptWearTokens.kt`](tokens/wear/JaptWearTokens.kt) (True AMOLED `#000000`, AOD, `CircularSafeZoneRatio = 0.61f` y `isReducedMotionEnabled(context)`).
