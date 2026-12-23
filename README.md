# JAPT. // Design System

> **Fuente única de verdad** del sistema visual de **Ingeniería Industrial Suiza Minimalista** para el ecosistema de Jorge Pulido (`japt.dev`, `Moebius Mind`, `japt-watch` y futuras aplicaciones web, Android y Wear OS).

[![Brand](https://img.shields.io/badge/brand-JAPT.-0C0C0E?style=flat-square)](DESIGN.md)
[![Accent](https://img.shields.io/badge/accent-%23DC2626-DC2626?style=flat-square)](tokens/tokens.json)
[![Version](https://img.shields.io/badge/version-1.0.0-0C0C0E?style=flat-square)](DESIGN.md)

---

## Estructura

```text
design-system/
├── DESIGN.md                        # Guía maestra: color, tipografía, geometría, movimiento, iconografía y Do's/Don'ts
├── tokens/
│   ├── tokens.json                  # Tokens canónicos multiplataforma
│   ├── tokens.css                   # Variables CSS listas para web / Tailwind
│   └── android/
│       ├── colors.xml               # Recursos Android (Modo Claro)
│       └── colors-night.xml         # Recursos Android (Carbon Matte Dark)
└── assets/
    ├── svg/
    │   ├── jp-eje-compartido.svg    # Isotipo oficial JAPT. (01 // JP Eje Compartido)
    │   └── moebius-angular.svg      # Isotipo de producto (Moebius Mind by JAPT.DEV)
    ├── android/                     # Adaptive Icons y set base 24×24 dp (2dp butt/miter)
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
