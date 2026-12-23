# JAPT. // Design System

> **Fuente única de verdad** del sistema visual de **Ingeniería Industrial Suiza Minimalista** para el ecosistema de Jorge Pulido (`japt.dev`, `Moebius Mind`, `japt-watch` y futuras aplicaciones web, Android y Wear OS).

[![Brand](https://img.shields.io/badge/brand-JAPT.-0C0C0E?style=flat-square)](DESIGN.md)
[![Accent](https://img.shields.io/badge/accent-%23DC2626-DC2626?style=flat-square)](tokens/tokens.json)
[![Version](https://img.shields.io/badge/version-1.3.0-0C0C0E?style=flat-square)](DESIGN.md)
[![Live Docs](https://img.shields.io/badge/docs-GitHub%20Pages-0C0C0E?style=flat-square)](https://japt-dev.github.io/design-system/)

---

## Estructura

```text
design-system/
├── index.html                       # GitHub Page interactiva del Design System (Dark/Light, demos y galería)
├── styles.css                       # Estilos de la documentación (basados en tokens/tokens.css)
├── app.js                           # Interactividad: theme toggle, blueprints, heatmap, motion y copy
├── .nojekyll                        # Desactiva Jekyll para servir estáticos directos en GitHub Pages
├── DESIGN.md                        # Guía maestra: color, tipografía, geometría, movimiento, iconografía y Do's/Don'ts
├── package.json                     # Scripts build:tokens y check:tokens (Node >=18 nativo)
├── scripts/
│   └── build-tokens.mjs             # Generador multiplataforma desde tokens/tokens.json
├── .github/workflows/
│   └── verify-tokens.yml            # CI: paridad byte a byte de tokens + sintaxis app.js
├── tokens/
│   ├── tokens.json                  # Única fuente de verdad (editable)
│   ├── tokens.css                   # Generado — Web (Dark + Light + reduced-motion)
│   ├── android/
│   │   ├── JaptTokens.kt            # Generado — Jetpack Compose (Colors, Space, Radii, Motion, Type)
│   │   ├── japt_colors.xml          # Generado — Android Views / Glance Widgets / Resources
│   │   ├── colors.xml               # Recursos Android heredados (Modo Claro)
│   │   └── colors-night.xml         # Recursos Android heredados (Carbon Matte Dark)
│   └── wear/
│       └── JaptWearTokens.kt        # Generado — Wear OS Compose (True AMOLED #000000 + AOD)
└── assets/
    ├── svg/
    │   ├── jp-eje-compartido.svg    # Isotipo oficial JAPT. (01 // JP Eje Compartido)
    │   ├── moebius-angular.svg      # Isotipo de producto (Moebius Mind by JAPT.DEV)
    │   ├── framedate-viewfinder.svg # Isotipo de producto (FrameDate by JAPT.DEV)
    │   └── watch/                   # Assets Wear OS de japt-watch (AOD, tick ring y 8 iconos de clima)
    ├── android/
    │   ├── icons/                   # Adaptive Icons y set base 24×24 dp (2dp butt/miter)
    │   └── framedate/               # Vector drawables de FrameDate (foreground, monochrome, mark)
    └── fonts/                       # Space Grotesk Bold & JetBrains Mono Medium (SIL OFL)
```

---

## Principios Rápidos

1. **Alto contraste monocromático:** Carbon Matte `#0C0C0E` (True AMOLED `#000000` en Wear OS), Surface 1 `#141417`, Surface 2 `#1C1C20`, retículas `1px`/`1dp solid #27272A`, texto `#F4F4F5` / `#A1A1AA`.
2. **Rojo carmesí quirúrgico (`#DC2626`, máx. 5–10%):** punto de `JAPT.`, prefijos `//`, rombo central `◆`, estados activos de grabación/alerta y nivel máximo de heatmaps. **Nunca** en botones primarios normales.
3. **Botones primarios monocromáticos:** `#F4F4F5` con texto `#0C0C0E` (dark) y `#0C0C0E` con texto `#F4F4F5` (light).
4. **Geometría mecánica:** radios `2–4dp` (web `0–4px`), bordes `1dp`, cero liquid glass, cero blobs neón, cero emojis en UI.
5. **Movimiento mecánico:** `cubic-bezier(0.22, 1, 0.36, 1)`, cero rebote elástico (`spring`/`OvershootInterpolator`).

---

## Uso para Agentes de IA

En cualquier proyecto nuevo de `japt-dev`, referencia [`DESIGN.md`](DESIGN.md) y [`tokens/tokens.json`](tokens/tokens.json) desde `AGENTS.md` / `CLAUDE.md` / `GEMINI.md` para garantizar consistencia automática en web, Android y Wear OS.
