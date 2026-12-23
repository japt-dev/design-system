#!/usr/bin/env node
/**
 * JAPT. // Multiplatform Design Token Generator
 * Reads tokens/tokens.json (single source of truth) and generates:
 *   - tokens/tokens.css
 *   - tokens/android/JaptTokens.kt
 *   - tokens/android/japt_colors.xml
 *   - tokens/wear/JaptWearTokens.kt
 *
 * Usage:
 *   node scripts/build-tokens.mjs          # Generate and write all files
 *   node scripts/build-tokens.mjs --check  # Byte-for-byte parity check (CI)
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const TOKENS_PATH = path.join(ROOT, "tokens", "tokens.json");

const checkMode = process.argv.includes("--check");
const tokens = JSON.parse(fs.readFileSync(TOKENS_PATH, "utf8"));
const VERSION = tokens.version;
const HEADER_TEXT = `AUTO-GENERATED FROM tokens/tokens.json (v${VERSION}) — DO NOT EDIT MANUALLY.`;

/** WCAG 2.1 relative luminance and contrast ratio (zero dependencies) */
function relativeLuminance(hex) {
  const [r, g, b] = hex
    .replace("#", "")
    .match(/.{2}/g)
    .map((c) => {
      const s = parseInt(c, 16) / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(fg, bg) {
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

const WCAG_CHECKS = [
  // Dark Mode text (WCAG AA >= 4.5:1)
  { name: "Dark primary text", fg: tokens.color.dark.textPrimary, bg: tokens.color.dark.canvas, min: 4.5 },
  { name: "Dark secondary text", fg: tokens.color.dark.textSecondary, bg: tokens.color.dark.canvas, min: 4.5 },
  { name: "Dark danger text", fg: tokens.state.semantic.danger.textDark, bg: tokens.color.dark.canvas, min: 4.5 },
  // Light Mode text (WCAG AA >= 4.5:1)
  { name: "Light primary text", fg: tokens.color.light.textPrimary, bg: tokens.color.light.canvas, min: 4.5 },
  { name: "Light secondary text", fg: tokens.color.light.textSecondary, bg: tokens.color.light.canvas, min: 4.5 },
  { name: "Light danger text", fg: tokens.state.semantic.danger.textLight, bg: tokens.color.light.canvas, min: 4.5 },
  // Destructive button text (WCAG AA >= 4.5:1)
  { name: "Danger button text", fg: tokens.color.accent.textOnDanger, bg: tokens.color.accent.crimson, min: 4.5 },
  // Non-text UI control borders (WCAG 1.4.11 >= 3.0:1)
  { name: "Dark control border", fg: tokens.color.dark.borderControl, bg: tokens.color.dark.surface2, min: 3.0 },
  { name: "Light control border", fg: tokens.color.light.borderControl, bg: tokens.color.light.surface2, min: 3.0 }
];

for (const check of WCAG_CHECKS) {
  const ratio = contrastRatio(check.fg, check.bg);
  if (ratio < check.min) {
    console.error(`FAIL WCAG AA: ${check.name} (${check.fg} on ${check.bg}) = ${ratio.toFixed(2)}:1 < ${check.min}:1`);
    process.exit(1);
  }
  console.log(`WCAG OK: ${check.name} (${check.fg} on ${check.bg}) = ${ratio.toFixed(2)}:1`);
}

/** Convert #RRGGBB or #AARRGGBB to Compose Color(0xAARRGGBB) */
function hexToCompose(hex) {
  const clean = hex.replace(/^#/, "").toUpperCase();
  if (clean.length === 6) return `Color(0xFF${clean})`;
  if (clean.length === 8) return `Color(0x${clean})`;
  throw new Error(`Invalid hex color: ${hex}`);
}

/** Parse "100ms" -> 100 */
function msToInt(val) {
  const n = parseInt(String(val).replace(/ms$/i, ""), 10);
  if (Number.isNaN(n)) throw new Error(`Invalid ms value: ${val}`);
  return n;
}

/** Parse "16px" -> 16 */
function pxToInt(val) {
  const n = parseInt(String(val).replace(/px$/i, ""), 10);
  if (Number.isNaN(n)) throw new Error(`Invalid px value: ${val}`);
  return n;
}

/** Parse "48sp" -> 48 */
function spToInt(val) {
  const n = parseInt(String(val).replace(/sp$/i, ""), 10);
  if (Number.isNaN(n)) throw new Error(`Invalid sp value: ${val}`);
  return n;
}

/** Parse "#EB0C0C0E" -> "rgba(12, 12, 14, 0.92)" */
function argbHexToRgba(hex) {
  const clean = hex.replace(/^#/, "");
  if (clean.length !== 8) return hex;
  const a = +(parseInt(clean.slice(0, 2), 16) / 255).toFixed(2);
  const r = parseInt(clean.slice(2, 4), 16);
  const g = parseInt(clean.slice(4, 6), 16);
  const b = parseInt(clean.slice(6, 8), 16);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

function generateCss(t) {
  const d = t.color.dark;
  const l = t.color.light;
  const a = t.color.accent;
  const st = t.state;
  const f = t.focus;
  const ty = t.typography;
  const mo = t.motion;

  const spaceLines = Object.entries(t.space)
    .map(([k, v]) => `  --space-${k}: ${v};`)
    .join("\n");

  const zLines = Object.entries(t.zIndex)
    .map(([k, v]) => `  --z-${k}: ${v};`)
    .join("\n");

  const durLines = Object.entries(mo.duration)
    .map(([k, v]) => `  --duration-${k}: ${v};`)
    .join("\n");

  const hmDark = t.color.heatmapDark
    .map((hex, i) => `  --heatmap-${i}: ${hex};`)
    .join("\n");

  const hmLight = t.color.heatmapLight
    .map((hex, i) => `  --heatmap-${i}: ${hex};`)
    .join("\n");

  return `/* ${HEADER_TEXT} */
:root {
  /* Color — Dark Mode (Principal) */
  --bg-amoled: ${d.amoled};
  --bg-canvas: ${d.canvas};
  --bg-surface-1: ${d.surface1};
  --bg-surface-2: ${d.surface2};
  --bg-lockstar: ${argbHexToRgba(d.lockstar)};
  --border-grid: ${d.borderGrid};
  --border-control: ${d.borderControl};
  --text-primary: ${d.textPrimary};
  --text-secondary: ${d.textSecondary};
  --text-muted: ${d.textMuted};
  --accent-crimson: ${a.crimson};
  --text-on-danger: ${a.textOnDanger};
  --btn-primary-bg: ${d.buttonPrimaryBg};
  --btn-primary-fg: ${d.buttonPrimaryFg};

  /* Semantic & UI States */
  --japt-color-danger-text: ${st.semantic.danger.textDark};
  --japt-color-success-fg: ${st.semantic.success.fgDark};
  --japt-color-warning-fg: ${st.semantic.warning.fgDark};
  --japt-color-info-fg: ${st.semantic.info.fgDark};
  --japt-disabled-opacity: ${st.disabled.opacity};
  --japt-disabled-fg: ${st.disabled.fg};
  --japt-disabled-bg: ${st.disabled.bg};
  --japt-disabled-border: ${st.disabled.border};
  --japt-skeleton-base: ${st.skeleton.base};
  --japt-skeleton-highlight: ${st.skeleton.highlight};
  --state-skeleton-base: ${st.skeleton.base};
  --state-skeleton-highlight: ${st.skeleton.highlight};

  /* Heatmap (5 levels) */
${hmDark}

  /* Focus Ring (WCAG AA) */
  --japt-focus-width: ${f.width};
  --japt-focus-offset: ${f.offset};
  --japt-focus-color: ${f.colorDark};

  /* Typography */
  --font-heading: "${ty.heading.family}", system-ui, sans-serif;
  --font-body: "${ty.body.family}", system-ui, sans-serif;
  --font-mono: "${ty.mono.family}", ui-monospace, monospace;

  --text-display: ${ty.scale.display.sizeWeb};
  --text-h1: ${ty.scale.h1.sizeWeb};
  --text-h2: ${ty.scale.h2.sizeWeb};
  --text-h3: ${ty.scale.h3.sizeWeb};
  --text-body: ${ty.scale.body.sizeWeb};
  --text-body-sm: ${ty.scale["body-sm"].sizeWeb};
  --text-mono-label: ${ty.scale["mono-label"].sizeWeb};
  --text-mono-metric: ${ty.scale["mono-metric"].sizeWeb};

  /* Space (4px base) */
${spaceLines}

  /* Layers (z-index) */
${zLines}

  /* Geometry */
  --radius-sm: 2px;
  --radius-md: 4px;

  /* Motion */
  --ease-mechanical: ${mo.easing};
${durLines}
}

[data-theme="light"] {
  --bg-canvas: ${l.canvas};
  --bg-canvas-alt: ${l.canvasAlt};
  --bg-surface-1: ${l.surface1};
  --bg-surface-2: ${l.surface2};
  --border-grid: ${l.borderGrid};
  --border-control: ${l.borderControl};
  --text-primary: ${l.textPrimary};
  --text-secondary: ${l.textSecondary};
  --text-muted: ${l.textMuted};
  --btn-primary-bg: ${l.buttonPrimaryBg};
  --btn-primary-fg: ${l.buttonPrimaryFg};

  --japt-color-danger-text: ${st.semantic.danger.textLight};
  --japt-color-success-fg: ${st.semantic.success.fgLight};
  --japt-color-warning-fg: ${st.semantic.warning.fgLight};
  --japt-color-info-fg: ${st.semantic.info.fgLight};
  --japt-disabled-fg: ${l.textMuted};
  --japt-disabled-bg: ${l.surface2};
  --japt-disabled-border: ${l.borderGrid};
  --japt-skeleton-base: ${st.skeleton.baseLight};
  --japt-skeleton-highlight: ${st.skeleton.highlightLight};
  --state-skeleton-base: ${st.skeleton.baseLight};
  --state-skeleton-highlight: ${st.skeleton.highlightLight};

${hmLight}

  --japt-focus-color: ${f.colorLight};
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --duration-instant: 0.01ms;
    --duration-fast: 0.01ms;
    --duration-normal: 0.01ms;
    --duration-slow: 0.01ms;
    --duration-skeleton: 0.01ms;
    --duration-signature: 0.01ms;
  }
}
`;
}

function generateAndroidKotlin(t) {
  const d = t.color.dark;
  const l = t.color.light;
  const a = t.color.accent;
  const st = t.state;
  const mo = t.motion;
  const sc = t.typography.scale;

  const spaceProps = Object.entries(t.space)
    .map(([k, v]) => `    val Space${k}: Dp = ${pxToInt(v)}.dp`)
    .join("\n");

  const durProps = Object.entries(mo.duration)
    .map(([k, v]) => {
      const name = k.charAt(0).toUpperCase() + k.slice(1);
      return `    const val ${name}: Int = ${msToInt(v)}`;
    })
    .join("\n");

  function spLineHeight(entry) {
    const size = spToInt(entry.sizeAndroid);
    return Math.round(size * entry.lineHeight);
  }

  return `// ${HEADER_TEXT}
package dev.japt.designsystem.tokens

import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

/**
 * JAPT. Swiss Industrial Minimalist Color Tokens (v${VERSION})
 * Rule: Disable Material You dynamicColor (dynamicColor = false) across all JAPT. apps.
 */
object JaptColors {
    // Dark Mode (Principal)
    val TrueAmoled = ${hexToCompose(d.amoled)}
    val CarbonMatte = ${hexToCompose(d.canvas)}
    val Surface1 = ${hexToCompose(d.surface1)}
    val Surface2 = ${hexToCompose(d.surface2)}
    val LockStar = ${hexToCompose(d.lockstar)}
    val GraphiteGrid = ${hexToCompose(d.borderGrid)}
    val ControlBorder = ${hexToCompose(d.borderControl)}
    val OffWhite = ${hexToCompose(d.textPrimary)}
    val SilverGray = ${hexToCompose(d.textSecondary)}
    val TextMuted = ${hexToCompose(d.textMuted)}
    val Crimson = ${hexToCompose(a.crimson)}
    val TextOnDanger = ${hexToCompose(a.textOnDanger)}
    val DangerTextDark = ${hexToCompose(st.semantic.danger.textDark)}
    val SkeletonBase = ${hexToCompose(st.skeleton.base)}
    val SkeletonHighlight = ${hexToCompose(st.skeleton.highlight)}

    // Light Mode
    val LightCanvas = ${hexToCompose(l.canvas)}
    val LightCanvasAlt = ${hexToCompose(l.canvasAlt)}
    val LightSurface1 = ${hexToCompose(l.surface1)}
    val LightSurface2 = ${hexToCompose(l.surface2)}
    val LightBorder = ${hexToCompose(l.borderGrid)}
    val LightControlBorder = ${hexToCompose(l.borderControl)}
    val LightTextPrimary = ${hexToCompose(l.textPrimary)}
    val LightTextSecondary = ${hexToCompose(l.textSecondary)}
    val DangerTextLight = ${hexToCompose(st.semantic.danger.textLight)}
    val SkeletonBaseLight = ${hexToCompose(st.skeleton.baseLight)}
    val SkeletonHighlightLight = ${hexToCompose(st.skeleton.highlightLight)}

    // Heatmap 5-level scale
    val HeatmapDark = listOf(
        ${t.color.heatmapDark.map(hexToCompose).join(",\n        ")}
    )
    val HeatmapLight = listOf(
        ${t.color.heatmapLight.map(hexToCompose).join(",\n        ")}
    )
}

/** Always apply with dynamicColor = false to preserve monochrome + surgical crimson identity. */
val JaptDarkColorScheme = darkColorScheme(
    primary = JaptColors.OffWhite,
    onPrimary = JaptColors.CarbonMatte,
    secondary = JaptColors.SilverGray,
    onSecondary = JaptColors.CarbonMatte,
    background = JaptColors.CarbonMatte,
    onBackground = JaptColors.OffWhite,
    surface = JaptColors.Surface1,
    onSurface = JaptColors.OffWhite,
    surfaceVariant = JaptColors.Surface2,
    onSurfaceVariant = JaptColors.SilverGray,
    outline = JaptColors.GraphiteGrid,
    error = JaptColors.Crimson,
    onError = JaptColors.TextOnDanger
)

/** Always apply with dynamicColor = false to preserve monochrome + surgical crimson identity. */
val JaptLightColorScheme = lightColorScheme(
    primary = JaptColors.LightTextPrimary,
    onPrimary = JaptColors.OffWhite,
    secondary = JaptColors.LightTextSecondary,
    onSecondary = JaptColors.LightSurface1,
    background = JaptColors.LightCanvas,
    onBackground = JaptColors.LightTextPrimary,
    surface = JaptColors.LightSurface1,
    onSurface = JaptColors.LightTextPrimary,
    surfaceVariant = JaptColors.LightSurface2,
    onSurfaceVariant = JaptColors.LightTextSecondary,
    outline = JaptColors.LightBorder,
    error = JaptColors.Crimson,
    onError = JaptColors.TextOnDanger
)

object JaptRadii {
    val Grid: Dp = 0.dp
    val Badge: Dp = 2.dp
    val Control: Dp = 4.dp
    val BorderWidth: Dp = 1.dp
}

object JaptSpace {
${spaceProps}
}

object JaptMotion {
    val MechanicalEasing = CubicBezierEasing(0.22f, 1f, 0.36f, 1f)
    const val BounceAllowed: Boolean = ${mo.bounceAllowed}

${durProps}
}

object JaptTypography {
    val Display = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Bold,
        fontSize = ${spToInt(sc.display.sizeAndroid)}.sp,
        lineHeight = ${spLineHeight(sc.display)}.sp
    )
    val H1 = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Bold,
        fontSize = ${spToInt(sc.h1.sizeAndroid)}.sp,
        lineHeight = ${spLineHeight(sc.h1)}.sp
    )
    val H2 = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Bold,
        fontSize = ${spToInt(sc.h2.sizeAndroid)}.sp,
        lineHeight = ${spLineHeight(sc.h2)}.sp
    )
    val H3 = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Bold,
        fontSize = ${spToInt(sc.h3.sizeAndroid)}.sp,
        lineHeight = ${spLineHeight(sc.h3)}.sp
    )
    val Body = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Normal,
        fontSize = ${spToInt(sc.body.sizeAndroid)}.sp,
        lineHeight = ${spLineHeight(sc.body)}.sp
    )
    val BodySm = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Normal,
        fontSize = ${spToInt(sc["body-sm"].sizeAndroid)}.sp,
        lineHeight = ${spLineHeight(sc["body-sm"])}.sp
    )
    val MonoLabel = TextStyle(
        fontFamily = FontFamily.Monospace,
        fontWeight = FontWeight.Medium,
        fontSize = ${spToInt(sc["mono-label"].sizeAndroid)}.sp,
        lineHeight = ${spLineHeight(sc["mono-label"])}.sp,
        fontFeatureSettings = "tnum"
    )
    val MonoMetric = TextStyle(
        fontFamily = FontFamily.Monospace,
        fontWeight = FontWeight.Medium,
        fontSize = ${spToInt(sc["mono-metric"].sizeAndroid)}.sp,
        lineHeight = ${spLineHeight(sc["mono-metric"])}.sp,
        fontFeatureSettings = "tnum"
    )
}
`;
}

function generateWearKotlin(t) {
  const d = t.color.dark;
  const a = t.color.accent;
  const st = t.state;
  const mo = t.motion;

  return `// ${HEADER_TEXT}
package dev.japt.designsystem.wear

import android.content.Context
import android.provider.Settings
import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

/**
 * JAPT. Wear OS Compose Tokens (v${VERSION})
 * Mandatory True AMOLED #000000 canvas + Low-Power AOD palette.
 */
object JaptWearTokens {
    // True AMOLED (Active)
    val Canvas = ${hexToCompose(d.amoled)}
    val Surface1 = ${hexToCompose(d.surface1)}
    val Surface2 = ${hexToCompose(d.surface2)}
    val BorderGrid = ${hexToCompose(d.borderGrid)}
    val TextPrimary = ${hexToCompose(d.textPrimary)}
    val TextSecondary = ${hexToCompose(d.textSecondary)}
    val Crimson = ${hexToCompose(a.crimson)}
    val DangerText = ${hexToCompose(st.semantic.danger.textDark)}

    // Low-Power Ambient / Always-On Display (AOD)
    val AodCanvas = Color(0xFF000000)
    val AodStroke = Color(0xFF52525B)
    val AodCore = Color(0xFF991B1B)

    // Circular Safe Zone (66dp / 108dp) & Geometry
    const val CircularSafeZoneRatio: Float = 0.61f
    val BorderWidth: Dp = 1.dp
    val ControlRadius: Dp = 4.dp

    // Mechanical Motion (Zero Bounce)
    val MechanicalEasing = CubicBezierEasing(0.22f, 1f, 0.36f, 1f)
    const val DurationInstant: Int = ${msToInt(mo.duration.instant)}
    const val DurationFast: Int = ${msToInt(mo.duration.fast)}
    const val DurationNormal: Int = ${msToInt(mo.duration.normal)}
    const val DurationSkeleton: Int = ${msToInt(mo.duration.skeleton)}

    /**
     * Honor system reduced-motion setting on Wear OS / Android:
     * When true, replace AI Thinking diamond pulse with a static indicator ("PROC //").
     */
    fun isReducedMotionEnabled(context: Context): Boolean {
        val scale = Settings.Global.getFloat(
            context.contentResolver,
            Settings.Global.ANIMATOR_DURATION_SCALE,
            1f
        )
        return scale == 0f
    }
}
`;
}

function generateAndroidValuesXml(t) {
  const l = t.color.light;
  const a = t.color.accent;
  const st = t.state;

  return `<!-- ${HEADER_TEXT} -->
<!-- Android res/values/japt_colors.xml (Light Mode & Shared Tokens) -->
<resources>
    <color name="japt_amoled">${t.color.dark.amoled}</color>
    <color name="japt_canvas">${l.canvas}</color>
    <color name="japt_canvas_alt">${l.canvasAlt}</color>
    <color name="japt_surface_1">${l.surface1}</color>
    <color name="japt_surface_2">${l.surface2}</color>
    <color name="japt_border_grid">${l.borderGrid}</color>
    <color name="japt_border_control">${l.borderControl}</color>
    <color name="japt_text_primary">${l.textPrimary}</color>
    <color name="japt_text_secondary">${l.textSecondary}</color>
    <color name="japt_text_muted">${l.textMuted}</color>
    <color name="japt_btn_primary_bg">${l.buttonPrimaryBg}</color>
    <color name="japt_btn_primary_fg">${l.buttonPrimaryFg}</color>
    <color name="japt_danger_text">${st.semantic.danger.textLight}</color>
    <color name="japt_skeleton_base">${st.skeleton.baseLight}</color>
    <color name="japt_skeleton_highlight">${st.skeleton.highlightLight}</color>

    <!-- Surgical Accent & Wear OS AOD -->
    <color name="japt_accent_crimson">${a.crimson}</color>
    <color name="japt_text_on_danger">${a.textOnDanger}</color>
    <color name="japt_aod_stroke">#52525B</color>
    <color name="japt_aod_core">#991B1B</color>
</resources>
`;
}

function generateAndroidNightXml(t) {
  const d = t.color.dark;
  const st = t.state;

  return `<!-- ${HEADER_TEXT} -->
<!-- Android res/values-night/japt_colors.xml (Carbon Matte Dark Mode) -->
<resources>
    <color name="japt_canvas">${d.canvas}</color>
    <color name="japt_surface_1">${d.surface1}</color>
    <color name="japt_surface_2">${d.surface2}</color>
    <color name="japt_lockstar">${d.lockstar}</color>
    <color name="japt_border_grid">${d.borderGrid}</color>
    <color name="japt_border_control">${d.borderControl}</color>
    <color name="japt_text_primary">${d.textPrimary}</color>
    <color name="japt_text_secondary">${d.textSecondary}</color>
    <color name="japt_text_muted">${d.textMuted}</color>
    <color name="japt_btn_primary_bg">${d.buttonPrimaryBg}</color>
    <color name="japt_btn_primary_fg">${d.buttonPrimaryFg}</color>
    <color name="japt_danger_text">${st.semantic.danger.textDark}</color>
    <color name="japt_skeleton_base">${st.skeleton.base}</color>
    <color name="japt_skeleton_highlight">${st.skeleton.highlight}</color>
</resources>
`;
}

const OUTPUTS = [
  { rel: "tokens/tokens.css", content: generateCss(tokens) },
  { rel: "tokens/android/JaptTokens.kt", content: generateAndroidKotlin(tokens) },
  { rel: "tokens/android/values/japt_colors.xml", content: generateAndroidValuesXml(tokens) },
  { rel: "tokens/android/values-night/japt_colors.xml", content: generateAndroidNightXml(tokens) },
  { rel: "tokens/wear/JaptWearTokens.kt", content: generateWearKotlin(tokens) }
];

let outOfSync = 0;

for (const { rel, content } of OUTPUTS) {
  const fullPath = path.join(ROOT, rel);
  if (checkMode) {
    const existing = fs.existsSync(fullPath) ? fs.readFileSync(fullPath, "utf8") : null;
    if (existing !== content) {
      console.error(`OUT OF SYNC: ${rel} (run "npm run build:tokens")`);
      outOfSync++;
    } else {
      console.log(`OK: ${rel}`);
    }
  } else {
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, content, "utf8");
    console.log(`GENERATED: ${rel}`);
  }
}

if (checkMode) {
  // SemVer parity check across repository metadata and docs
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
  if (pkg.version !== VERSION) {
    console.error(`SEMVER MISMATCH: package.json (${pkg.version}) != tokens.json (${VERSION})`);
    outOfSync++;
  }
  for (const doc of ["DESIGN.md", "README.md", "index.html"]) {
    const text = fs.readFileSync(path.join(ROOT, doc), "utf8");
    if (!text.includes(VERSION)) {
      console.error(`SEMVER MISSING: ${doc} does not reference v${VERSION}`);
      outOfSync++;
    }
  }

  // Orphan CSS variables check in styles.css
  const cssTokensText = OUTPUTS[0].content;
  const stylesText = fs.readFileSync(path.join(ROOT, "styles.css"), "utf8");
  const usedVars = new Set([...stylesText.matchAll(/var\((--[a-z0-9-]+)\)/g)].map((m) => m[1]));
  for (const v of usedVars) {
    if (!cssTokensText.includes(`${v}:`) && !stylesText.includes(`${v}:`)) {
      console.error(`ORPHAN CSS VAR: ${v} used in styles.css is not defined in tokens/tokens.css`);
      outOfSync++;
    }
  }
  // Duplicate id="..." and data-s04-panel="..." check in index.html
  const htmlText = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const seenIds = new Set();
  for (const [, id] of htmlText.matchAll(/\bid="([^"]+)"/g)) {
    if (seenIds.has(id)) {
      console.error(`DUPLICATE HTML ID: id="${id}" in index.html`);
      outOfSync++;
    }
    seenIds.add(id);
  }
  const seenPanels = new Set();
  for (const [, panel] of htmlText.matchAll(/\bdata-s04-panel="([^"]+)"/g)) {
    if (seenPanels.has(panel)) {
      console.error(`DUPLICATE PANEL: data-s04-panel="${panel}" in index.html`);
      outOfSync++;
    }
    seenPanels.add(panel);
  }

  if (outOfSync === 0) {
    console.log(`SEMVER OK: v${VERSION} across package.json, tokens.json, DESIGN.md, README.md, index.html`);
    console.log(`CSS VARS OK: ${usedVars.size} variables verified in styles.css`);
    console.log(`HTML OK: ${seenIds.size} unique IDs and ${seenPanels.size} unique Section 04 panels verified`);
  }
}

if (checkMode && outOfSync > 0) {
  console.error(`\n${outOfSync} check(s) failed.`);
  process.exit(1);
}
