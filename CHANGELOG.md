# Changelog

All notable changes to `japt-dev/design-system` are documented here following [Semantic Versioning](https://semver.org/).

## [1.4.1] — 2026-12-22
### Fixed
- Eliminado bloque HTML duplicado de sub-tabs 03 y 04 que había quedado residual al final de la Sección `05` en `index.html`.
- Alineadas las pestañas de ejemplo de la Sección `04` a español (`01 Hoy · 02 Captura · 03 Resumen`) y documentado el formato híbrido `EN_PREFIX // Etiqueta ES` para badges de estado.
### Added
- Check automático en `scripts/build-tokens.mjs --check` (y CI) que detecta atributos `id="..."` o paneles `data-s04-panel="..."` duplicados en `index.html`.

## [1.4.0] — 2026-12-22
### Added
- `--text-on-danger: #FFFFFF` (`4.83:1` WCAG AA sobre `#DC2626`) para botones destructivos / `DETENER GRABACIÓN`.
- `--border-control: #71717A` (`3.51:1` Dark / `3.81:1` Light, WCAG 1.4.11) separado de `--border-grid`.
- Generación nativa de Android `tokens/android/values/japt_colors.xml` y `tokens/android/values-night/japt_colors.xml` (eliminando los XML heredados duplicados).
- Fuentes auto-alojadas `Inter` 400/500 (`assets/fonts/inter_regular.woff2`, `inter_medium.woff2`), eliminando dependencia de CDN externo.
- Sección `04` reorganizada con 4 sub-tabs (`Controles & Foco`, `Estados de Sistema`, `Retícula, Espaciado & Capas`, `En Contexto (Apps)`).
- Checks de CI ampliados en `scripts/build-tokens.mjs --check`: WCAG AA + 1.4.11 (9 pares), paridad SemVer multi-archivo y detección de variables CSS huérfanas.
- `LICENSE`, `CHANGELOG.md`, `engines.node >= 18` y guía Quickstart en `README.md`.

### Changed
- Ratios exactos sincronizados en la tabla WCAG de Sección `02` y `DESIGN.md`.
- Tarjeta del Hero renombrada a `ISO-01 // JP EJE COMPARTIDO` para evitar colisión con capítulo `01 //`.
- Formalizada la regla de Voz Bilingüe (EN telemetría / ES UI), la frontera Carmesí de Marca vs. Semántico Crítico, y uso de `signature 1650ms` solo en *cold start* / Hero.
- Footer actualizado con enlace directo a `japt.dev` y accesos a `JaptTokens.kt` y `JaptWearTokens.kt`.

## [1.3.1] — 2026-12-22
- Validación automática WCAG 2.1 AA en `scripts/build-tokens.mjs` (Dark + Light Mode).
- Tabla de contrastes Light Mode añadida en Sección `02` y `DESIGN.md`.

## [1.3.0] — 2026-12-22
- Generador multiplataforma sin dependencias (`scripts/build-tokens.mjs`) desde `tokens/tokens.json` para Web, Jetpack Compose, Android XML y Wear OS Compose.
- Workflow de GitHub Actions `.github/workflows/verify-tokens.yml` y pestañas Kotlin en Sección `08`.

## [1.2.0] — 2026-12-22
- Estados de sistema: Empty State (`00 // EMPTY`), Loading / Skeleton (`1400ms` + barra hairline `2px`) y Error Boundary (`1px solid #DC2626`).

## [1.1.0] — 2026-12-22
- Tokens completos para agentes de IA (`state`, `focus`, `space`, `zIndex`, `typography.scale`, `motion.duration`), `prefers-reduced-motion`, `:focus-visible`, favicons/safe zone y snippet `AGENTS.md`.

## [1.0.0] — 2026-12-22
- Lanzamiento inicial de `DESIGN.md`, tokens base, isotipos (`JAPT.`, `Moebius Mind`, `FrameDate`, `japt-watch`) y GitHub Page interactiva.
