# JAPT. // Design System

> **Fuente única de verdad** del sistema visual de **Ingeniería Industrial Suiza Minimalista** para el ecosistema de Jorge Pulido (`japt.dev`, **Moebius Mind**, **FrameDate**, **japt-watch** y futuras aplicaciones web, Android y Wear OS).

[![Brand](https://img.shields.io/badge/brand-JAPT.-0C0C0E?style=flat-square)](DESIGN.md)
[![Accent](https://img.shields.io/badge/accent-%23DC2626-DC2626?style=flat-square)](tokens/tokens.json)
[![Version](https://img.shields.io/badge/version-1.4.0-0C0C0E?style=flat-square)](CHANGELOG.md)
[![Live Docs](https://img.shields.io/badge/docs-GitHub%20Pages-0C0C0E?style=flat-square)](https://japt-dev.github.io/design-system/)

---

## Estructura

```text
design-system/
├── index.html                           # GitHub Page interactiva (Dark/Light, demos, galería y visores)
├── styles.css                           # Estilos de la documentación (basados en tokens/tokens.css)
├── app.js                               # Interactividad: theme toggle, sub-tabs, blueprints, heatmap, copy
├── .nojekyll                            # Sirve estáticos directos en GitHub Pages
├── DESIGN.md                            # Guía maestra: color, WCAG AA, estados, tipografía, motion y Do's/Don'ts
├── CHANGELOG.md                         # Historial SemVer (v1.0.0 → v1.4.0)
├── LICENSE                              # MIT (código/tokens), SIL OFL (fuentes), Marca JAPT. reservada
├── package.json                         # Scripts build:tokens y check:tokens (Node >=18 nativo)
├── scripts/
│   └── build-tokens.mjs                 # Generador + validador WCAG AA/1.4.11, SemVer y CSS vars
├── .github/workflows/
│   └── verify-tokens.yml                # CI en push/PR a main
├── tokens/
│   ├── tokens.json                      # Única fuente de verdad (editable)
│   ├── tokens.css                       # Generado — Web (Dark + Light + reduced-motion)
│   ├── android/
│   │   ├── JaptTokens.kt                # Generado — Jetpack Compose (Colors, Space, Radii, Motion, Type)
│   │   ├── values/japt_colors.xml       # Generado — Android res/values/ (Light + compartidos)
│   │   └── values-night/japt_colors.xml # Generado — Android res/values-night/ (Carbon Matte Dark)
│   └── wear/
│       └── JaptWearTokens.kt            # Generado — Wear OS Compose (True AMOLED #000000 + AOD)
└── assets/
    ├── svg/
    │   ├── jp-eje-compartido.svg        # Isotipo oficial JAPT. (ISO-01 // JP Eje Compartido)
    │   ├── moebius-angular.svg          # Isotipo de producto (Moebius Mind by JAPT.DEV)
    │   ├── framedate-viewfinder.svg     # Isotipo de producto (FrameDate by JAPT.DEV)
    │   └── watch/                       # Assets Wear OS de japt-watch (AOD, tick ring y 8 iconos de clima)
    ├── android/
    │   ├── icons/                       # Set base 24×24 dp (2dp butt/miter)
    │   └── framedate/                   # Vector drawables de FrameDate
    └── fonts/                           # Space Grotesk Bold, Inter 400/500 & JetBrains Mono Medium (SIL OFL)
```

---

## Principios Rápidos

1. **Alto contraste monocromático + WCAG AA/1.4.11:** Dark Carbon Matte `#0C0C0E` (True AMOLED `#000000` en Wear OS), texto `#F4F4F5` / `#A1A1AA`; Light `#F4F4F5` con texto `#0C0C0E` / `#52525B`; divisores `--border-grid` (`1px`/`1dp`) separados de bordes interactivos `--border-control` (`#71717A`, ≥ 3:1).
2. **Carmesí quirúrgico (`#DC2626`, máx. 5–10%):** separado entre **Marca** (rombo `◆`, punto `JAPT.`, `//`, tab activa, pico heatmap) y **Semántico Crítico** (REC con `--text-on-danger: #FFFFFF` `4.83:1`, Error Boundary `1px solid #DC2626`, destructivo). Texto pequeño de error: `#EF4444` (dark) / `#B91C1C` (light).
3. **Geometría mecánica y estados de sistema:** radios `0–4px` (`4dp` móvil), cero píldoras, cero liquid glass, cero spinners circulares ni shimmer neón (usar Skeleton plano `1400ms` o barra hairline `2px`).
4. **Movimiento y accesibilidad:** curva única `cubic-bezier(0.22, 1, 0.36, 1)`, cero rebote, `signature 1650ms` solo en *cold start* / Hero, y respeto estricto a `prefers-reduced-motion` y `ANIMATOR_DURATION_SCALE == 0f`.
5. **Voz bilingüe:** telemetría/metadatos en inglés (`EN`, `JetBrains Mono` uppercase: `OK //`, `SYNC 64%`); UI y acciones humanas en español (`ES`).

---

## Quickstart / Consumo

### Generar y validar tokens (Node ≥ 18, cero dependencias)
```bash
npm run build:tokens   # Genera CSS, Jetpack Compose, Android values/values-night XML y Wear OS
npm run check:tokens   # Valida paridad byte a byte, WCAG AA/1.4.11, SemVer y CSS vars
```

### Web
```html
<link rel="stylesheet" href="./tokens/tokens.css" />
```

### Android (Jetpack Compose & XML)
- Copiar `tokens/android/JaptTokens.kt` e importar `dev.japt.designsystem.tokens.*` (`JaptDarkColorScheme` / `JaptLightColorScheme` con `dynamicColor = false`).
- Copiar `tokens/android/values/japt_colors.xml` y `tokens/android/values-night/japt_colors.xml` en `app/src/main/res/`.

### Wear OS (Compose)
- Copiar `tokens/wear/JaptWearTokens.kt` e importar `dev.japt.designsystem.wear.JaptWearTokens`.

---

## Uso para Agentes de IA

En cualquier proyecto nuevo de `japt-dev`, referencia [`DESIGN.md`](DESIGN.md) y [`tokens/tokens.json`](tokens/tokens.json) desde `AGENTS.md` / `CLAUDE.md` / `GEMINI.md` (o copia el snippet listo en la sección `08` de la [GitHub Page](https://japt-dev.github.io/design-system/)).
