/* JAPT. // Design System — Interactive Spec Controller */

(() => {
  const DARK_SWATCHES = [
    { token: "--bg-amoled", hex: "#000000", use: "True AMOLED (Wear OS & AOD)" },
    { token: "--bg-canvas", hex: "#0C0C0E", use: "Fondo base Carbon Matte" },
    { token: "--bg-surface-1", hex: "#141417", use: "Tarjetas, widgets y barras" },
    { token: "--bg-surface-2", hex: "#1C1C20", use: "Inputs, hover y heatmap 0" },
    { token: "--bg-lockstar", hex: "#EB0C0C0E", cssBg: "rgba(12, 12, 14, 0.92)", use: "LockScreen 92% + borde #27272A" },
    { token: "--border-grid", hex: "#27272A", use: "Retículas suizas 1px / 1dp" },
    { token: "--text-primary", hex: "#F4F4F5", use: "Títulos, isotipo, botón primario" },
    { token: "--text-secondary", hex: "#A1A1AA", use: "Metadatos y etiquetas técnicas" },
    { token: "--text-muted", hex: "#71717A", use: "Footers y etiquetas WCAG AA" },
    { token: "--accent-crimson", hex: "#DC2626", use: "Rombo ◆, punto, //, REC, pico 4" }
  ];

  const LIGHT_SWATCHES = [
    { token: "--bg-light-canvas", hex: "#F4F4F5", use: "Fondo base modo claro" },
    { token: "--bg-light-surface", hex: "#FFFFFF", use: "Tarjetas, paneles y widgets" },
    { token: "--bg-light-surface-2", hex: "#E4E4E7", use: "Inputs secundarios y métricas" },
    { token: "--border-light", hex: "#D4D4D8", use: "Líneas divisorias 1px / 1dp" },
    { token: "--text-light-primary", hex: "#0C0C0E", use: "Títulos, isotipo, botón primario" },
    { token: "--text-light-secondary", hex: "#52525B", use: "Texto secundario y metadatos" }
  ];

  /* Iconos reales de assets/android/icons/ (24x24, 2dp butt/miter) */
  const UI_ICONS = [
    {
      name: "ic_tab_today",
      svg: `<svg viewBox="0 0 24 24" fill="none"><path d="M3,5 L21,5 L21,21 L3,21 Z" stroke="currentColor" stroke-width="2" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M3,10 L21,10 M8,2 L8,6 M16,2 L16,6" stroke="currentColor" stroke-width="2" stroke-linecap="butt" stroke-linejoin="miter"/><path fill="currentColor" d="M7,13 H10 V16 H7 Z M14,13 H17 V16 H14 Z"/></svg>`
    },
    {
      name: "ic_tab_digest",
      svg: `<svg viewBox="0 0 24 24" fill="none"><path d="M3,20 L21,20 M6,20 L6,12 M12,20 L12,5 M18,20 L18,9" stroke="currentColor" stroke-width="2" stroke-linecap="butt" stroke-linejoin="miter"/></svg>`
    },
    {
      name: "ic_tab_settings",
      svg: `<svg viewBox="0 0 24 24" fill="none"><path d="M3,7 L8,7 M12,7 L21,7 M3,17 L14,17 M18,17 L21,17" stroke="currentColor" stroke-width="2" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M8,4 L12,4 L12,10 L8,10 Z M14,14 L18,14 L18,20 L14,20 Z" stroke="currentColor" stroke-width="2" stroke-linecap="butt" stroke-linejoin="miter"/></svg>`
    },
    {
      name: "ic_widget_mic",
      svg: `<svg viewBox="0 0 24 24" fill="none"><path d="M9,3 L15,3 L15,13 L9,13 Z" stroke="currentColor" stroke-width="2" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M5,11 L5,15 L19,15 L19,11 M12,15 L12,21 M8,21 L16,21" stroke="currentColor" stroke-width="2" stroke-linecap="butt" stroke-linejoin="miter"/></svg>`
    },
    {
      name: "ic_widget_stop",
      svg: `<svg viewBox="0 0 24 24" fill="none"><rect x="6" y="6" width="12" height="12" fill="#DC2626"/></svg>`
    },
    {
      name: "ic_widget_refresh",
      svg: `<svg viewBox="0 0 24 24" fill="none"><path d="M4,12 L4,6 L18,6 M15,3 L19,6 L15,9 M20,12 L20,18 L6,18 M9,15 L5,18 L9,21" stroke="currentColor" stroke-width="2" stroke-linecap="butt" stroke-linejoin="miter"/></svg>`
    },
    {
      name: "ic_widget_open",
      svg: `<svg viewBox="0 0 24 24" fill="none"><path d="M14,4 L20,4 L20,10 M20,4 L10,14 M19,14 L19,20 L4,20 L4,5 L10,5" stroke="currentColor" stroke-width="2" stroke-linecap="butt" stroke-linejoin="miter"/></svg>`
    },
    {
      name: "ic_widget_hourglass",
      svg: `<svg viewBox="0 0 24 24" fill="none"><path d="M6,3 L18,3 M6,21 L18,21 M7,3 L7,7 L12,12 L17,7 L17,3 M7,21 L7,17 L12,12 L17,17 L17,21" stroke="currentColor" stroke-width="2" stroke-linecap="butt" stroke-linejoin="miter"/></svg>`
    },
    {
      name: "ic_widget_flame",
      svg: `<svg viewBox="0 0 24 24" fill="none"><path d="M12,3 L21,12 L12,21 L3,12 Z" stroke="currentColor" stroke-width="2" stroke-linecap="butt" stroke-linejoin="miter"/></svg>`
    },
    {
      name: "ic_widget_flame_glow",
      svg: `<svg viewBox="0 0 24 24" fill="none"><path d="M12,3 L21,12 L12,21 L3,12 Z" fill="#DC2626"/></svg>`
    }
  ];

  /* Iconos reales de clima Wear OS de japt-watch (assets/svg/watch/weather/) */
  const WATCH_WEATHER_ICONS = [
    {
      name: "weather_clear_day",
      svg: `<svg viewBox="0 0 24 24" fill="none"><rect x="8" y="8" width="8" height="8" stroke="currentColor" stroke-width="2"/><polygon points="12,10.2 13.8,12 12,13.8 10.2,12" fill="#DC2626"/><g stroke="currentColor" stroke-width="2" stroke-linecap="butt"><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/><line x1="4.8" y1="4.8" x2="6.8" y2="6.8"/><line x1="17.2" y1="17.2" x2="19.2" y2="19.2"/><line x1="19.2" y1="4.8" x2="17.2" y2="6.8"/><line x1="6.8" y1="17.2" x2="4.8" y2="19.2"/></g></svg>`
    },
    {
      name: "weather_clear_night",
      svg: `<svg viewBox="0 0 24 24" fill="none"><path d="M 15 4 L 8 4 L 4 8 L 4 16 L 8 20 L 16 20 L 20 16 L 13 16 L 10 13 L 10 8 L 15 4 Z" stroke="currentColor" stroke-width="2" stroke-linejoin="miter"/><polygon points="18,6 19.8,7.8 18,9.6 16.2,7.8" fill="#DC2626"/><rect x="15" y="11" width="2" height="2" fill="#A1A1AA"/></svg>`
    },
    {
      name: "weather_partly_cloudy",
      svg: `<svg viewBox="0 0 24 24" fill="none"><g stroke="#A1A1AA" stroke-width="1.8" stroke-linecap="butt"><polyline points="11,9 11,6 17,6 17,11"/><line x1="14" y1="2" x2="14" y2="4"/><line x1="20" y1="8.5" x2="22" y2="8.5"/><line x1="18.8" y1="3.8" x2="20.2" y2="2.4"/></g><polygon points="14,7.4 15.3,8.7 14,10 12.7,8.7" fill="#DC2626"/><path d="M 3 19 L 3 13 L 7 13 L 9 10 L 16 10 L 18 13 L 21 13 L 21 19 Z" stroke="currentColor" stroke-width="2" stroke-linejoin="miter"/></svg>`
    },
    {
      name: "weather_cloudy",
      svg: `<svg viewBox="0 0 24 24" fill="none"><path d="M 7 12 L 9 8 L 16 8 L 18 11 L 21 11 L 21 15" stroke="#A1A1AA" stroke-width="1.8" stroke-linejoin="miter"/><path d="M 3 19 L 3 13 L 7 13 L 9 10 L 15 10 L 17 13 L 20 13 L 20 19 Z" stroke="currentColor" stroke-width="2" stroke-linejoin="miter"/></svg>`
    },
    {
      name: "weather_rain",
      svg: `<svg viewBox="0 0 24 24" fill="none"><path d="M 3 14 L 3 9 L 7 9 L 9 6 L 16 6 L 18 9 L 21 9 L 21 14 Z" stroke="currentColor" stroke-width="2" stroke-linejoin="miter"/><g stroke="currentColor" stroke-width="2" stroke-linecap="butt"><line x1="8" y1="17" x2="6" y2="22"/><line x1="13" y1="17" x2="11" y2="22"/><line x1="18" y1="17" x2="16" y2="22"/></g></svg>`
    },
    {
      name: "weather_storm",
      svg: `<svg viewBox="0 0 24 24" fill="none"><path d="M 3 13 L 3 8 L 7 8 L 9 5 L 16 5 L 18 8 L 21 8 L 21 13 Z" stroke="currentColor" stroke-width="2" stroke-linejoin="miter"/><polyline points="13,13 9,18 13,18 10,23" stroke="#DC2626" stroke-width="2.2" stroke-linejoin="miter" stroke-linecap="butt"/></svg>`
    },
    {
      name: "weather_fog",
      svg: `<svg viewBox="0 0 24 24" fill="none"><g stroke-width="2" stroke-linecap="butt"><line x1="3" y1="6" x2="21" y2="6" stroke="currentColor"/><line x1="5" y1="11" x2="19" y2="11" stroke="#A1A1AA"/><line x1="3" y1="16" x2="21" y2="16" stroke="currentColor"/><line x1="7" y1="21" x2="17" y2="21" stroke="#71717A"/></g></svg>`
    },
    {
      name: "weather_wind",
      svg: `<svg viewBox="0 0 24 24" fill="none"><g stroke="currentColor" stroke-width="2" stroke-linecap="butt" stroke-linejoin="miter"><polyline points="3,8 17,8 17,5 14,5"/><polyline points="3,13 21,13 21,10 19,10"/><polyline points="3,18 14,18 14,21 11,21"/></g></svg>`
    }
  ];

  const FILES = {
    css: {
      filename: "tokens.css",
      mime: "text/css",
      content: `/* JAPT. Personal Brand & UI System — CSS Tokens */
:root {
  --bg-amoled: #000000;
  --bg-canvas: #0C0C0E;
  --bg-surface-1: #141417;
  --bg-surface-2: #1C1C20;
  --border-grid: #27272A;
  --text-primary: #F4F4F5;
  --text-secondary: #A1A1AA;
  --text-muted: #71717A;
  --accent-crimson: #DC2626;
  --btn-primary-bg: #F4F4F5;
  --btn-primary-fg: #0C0C0E;

  --font-heading: "Space Grotesk", system-ui, sans-serif;
  --font-body: "Inter", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;

  --radius-sm: 2px;
  --radius-md: 4px;
  --ease-mechanical: cubic-bezier(0.22, 1, 0.36, 1);
}

[data-theme="light"] {
  --bg-canvas: #F4F4F5;
  --bg-surface-1: #FFFFFF;
  --bg-surface-2: #E4E4E7;
  --border-grid: #D4D4D8;
  --text-primary: #0C0C0E;
  --text-secondary: #52525B;
  --text-muted: #71717A;
  --btn-primary-bg: #0C0C0E;
  --btn-primary-fg: #F4F4F5;
}`
    },
    json: {
      filename: "tokens.json",
      mime: "application/json",
      content: `{
  "$schema": "https://tr.designtokens.org/format/",
  "brand": "JAPT.",
  "version": "1.0.0",
  "color": {
    "dark": {
      "amoled": "#000000",
      "canvas": "#0C0C0E",
      "surface1": "#141417",
      "surface2": "#1C1C20",
      "lockstar": "#EB0C0C0E",
      "borderGrid": "#27272A",
      "textPrimary": "#F4F4F5",
      "textSecondary": "#A1A1AA",
      "textMuted": "#71717A",
      "buttonPrimaryBg": "#F4F4F5",
      "buttonPrimaryFg": "#0C0C0E"
    },
    "light": {
      "canvas": "#F4F4F5",
      "surface1": "#FFFFFF",
      "surface2": "#E4E4E7",
      "borderGrid": "#D4D4D8",
      "textPrimary": "#0C0C0E",
      "textSecondary": "#52525B",
      "textMuted": "#71717A",
      "buttonPrimaryBg": "#0C0C0E",
      "buttonPrimaryFg": "#F4F4F5"
    },
    "accent": {
      "crimson": "#DC2626",
      "warning": "#D97706",
      "successDark": "#4ADE80",
      "successLight": "#15803D"
    },
    "heatmapDark": ["#1C1C20", "#3F3F46", "#71717A", "#F4F4F5", "#DC2626"]
  },
  "typography": {
    "heading": { "family": "Space Grotesk", "weight": 700 },
    "body": { "family": "Inter", "weights": [400, 500] },
    "mono": { "family": "JetBrains Mono", "weight": 500, "features": ["tnum"] }
  },
  "geometry": {
    "borderWidth": "1px",
    "radiusWeb": "0px..4px",
    "radiusMobile": "4dp",
    "radiusHeatmapCell": "2dp",
    "iconStroke": "2dp",
    "iconCap": "butt",
    "iconJoin": "miter"
  },
  "motion": {
    "easing": "cubic-bezier(0.22, 1, 0.36, 1)",
    "bounceAllowed": false
  }
}`
    },
    design: {
      filename: "DESIGN.md",
      mime: "text/markdown",
      content: `# DESIGN.md — JAPT. Personal Brand & Multiplatform UI System

> Identidad: Ingeniería industrial suiza minimalista para Jorge Pulido (japt.dev / @pulido.dev).
> Principio rector: Rigor arquitectónico, alto contraste monocromático, retículas modulares limpias (1px/1dp) y uso quirúrgico del rojo carmesí (#DC2626, 5–10% máximo).

## 1. Tokens de Color
- Dark (Principal): AMOLED #000000 | Canvas #0C0C0E | Surface 1 #141417 | Surface 2 #1C1C20 | Border #27272A | Text #F4F4F5 / #A1A1AA / #71717A | Crimson #DC2626
- Light (Docs/Apps): Canvas #F4F4F5 | Surface #FFFFFF | Surface 2 #E4E4E7 | Border #D4D4D8 | Text #0C0C0E / #52525B
- Regla Android / Wear OS: desactivar tintado dinámico de Material You (system_accent1_*).

## 2. Tipografía y Numeración Técnica
- Headings & Wordmark: Space Grotesk 700
- Body: Inter 400/500
- Technical / Metadata: JetBrains Mono 500 (prefijos 01 // TÍTULO, tnum obligatorio)

## 3. Geometría y Reglas de Interfaz
- Botones primarios monocromáticos (#F4F4F5 sobre #0C0C0E en dark; invertido en light). Nunca #DC2626 en botones primarios normales.
- Radios mecánicos: 0–4px web, 4dp controles/widgets Android/Wear OS, 2–3dp heatmap/badges. Cero píldoras ni squircles.
- Arquitectura de marca: JAPT. // [APP] o [PRODUCTO] + BY JAPT.DEV.

## 4. Iconografía y Familia de Isotipos
- Core: JP Eje Compartido (assets/svg/jp-eje-compartido.svg)
- Moebius Mind: Moebius Angular (assets/svg/moebius-angular.svg)
- FrameDate: Viewfinder + Cronómetro (assets/svg/framedate-viewfinder.svg)
- japt-watch: AOD + 8 iconos de clima geométricos (assets/svg/watch/)
- Iconos internos 24x24 dp: trazo 2dp, butt/miter.

## 5. Movimiento y Estados de IA
- Curva única: cubic-bezier(0.22, 1, 0.36, 1) (cero rebote elástico).
- Firma de entrada: 01 // SPINE (0–550ms) -> 02 // J + P (520–1100ms) -> 03 // AI CORE (1100–1650ms).
- Hover / Reloj: rombo carmesí gira 90°. AI Thinking: pulso rítmico contenido en el rombo.

## 6. Escala de Heatmap (5 Niveles)
- Dark: 0 #1C1C20 | 1 #3F3F46 | 2 #71717A | 3 #F4F4F5 | 4 #DC2626
- Light: 0 #E4E4E7 | 1 #D4D4D8 | 2 #A1A1AA | 3 #0C0C0E | 4 #DC2626

## 7. Prohibiciones (Don'ts)
- Cero glows neón, blobs, gradientes llamativos, biseles 3D o liquid glass.
- No saturar con fondos rojos (#DC2626 máx. 5–10%).
- No usar < />, estrellas ✦, emojis ni iconos redondeados.
- Cero animaciones con spring/bounce/OvershootInterpolator.`
    }
  };

  /* Toast notification */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 1800);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`COPIED // ${label}`);
    } catch {
      showToast(`COPY FAILED // ${label}`);
    }
  }

  /* Theme toggle */
  const themeToggle = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");
  function setTheme(theme) {
    const isLight = theme === "light";
    if (isLight) {
      document.documentElement.setAttribute("data-theme", "light");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    if (themeToggle) themeToggle.setAttribute("aria-pressed", String(isLight));
    if (themeLabel) themeLabel.textContent = isLight ? "LIGHT // DOCS" : "DARK // CARBON";
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      setTheme(next);
    });
  }

  /* Hero isotipo modes */
  const heroIso = document.getElementById("hero-iso");
  const stageStateLabel = document.getElementById("stage-state-label");
  const isoButtons = document.querySelectorAll("[data-iso-mode]");
  isoButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-iso-mode");
      isoButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      if (!heroIso) return;
      heroIso.classList.remove("is-replaying", "is-hover-rot", "is-thinking");
      void heroIso.offsetWidth;
      if (mode === "replay") {
        heroIso.classList.add("is-replaying");
        if (stageStateLabel) stageStateLabel.textContent = "STATE: ENTRANCE (1650MS)";
      } else if (mode === "hover") {
        heroIso.classList.add("is-hover-rot");
        if (stageStateLabel) stageStateLabel.textContent = "STATE: HOVER ROTATE 90°";
      } else if (mode === "thinking") {
        heroIso.classList.add("is-thinking");
        if (stageStateLabel) stageStateLabel.textContent = "STATE: AI THINKING PULSE";
      }
    });
  });

  /* Copy CSS from hero */
  const copyCssHero = document.getElementById("copy-css-hero");
  if (copyCssHero) {
    copyCssHero.addEventListener("click", () => copyText(FILES.css.content, "tokens.css"));
  }

  function downloadFile(key) {
    const file = FILES[key];
    if (!file) return;
    const blob = new Blob([file.content], { type: `${file.mime};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = file.filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`DOWNLOAD // ${file.filename}`);
  }

  /* Render color swatches */
  function renderSwatches(containerId, items) {
    const root = document.getElementById(containerId);
    if (!root) return;
    items.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "swatch";
      btn.setAttribute("aria-label", `Copiar ${item.token} (${item.hex})`);
      btn.innerHTML = `
        <span class="swatch-chip" style="background: ${item.cssBg || item.hex};">
          <span class="swatch-copied">COPIED</span>
        </span>
        <span class="swatch-body">
          <span class="swatch-token">${item.token}</span>
          <span class="swatch-hex tnum">${item.hex}</span>
          <span class="swatch-use">${item.use}</span>
        </span>
      `;
      btn.addEventListener("click", () => {
        copyText(item.hex, `${item.token} ${item.hex}`);
        btn.classList.add("is-copied");
        setTimeout(() => btn.classList.remove("is-copied"), 1100);
      });
      root.appendChild(btn);
    });
  }
  renderSwatches("dark-swatches", DARK_SWATCHES);
  renderSwatches("light-swatches", LIGHT_SWATCHES);

  /* Live tabular-nums clock comparison */
  const clockTnum = document.getElementById("clock-tnum");
  const clockProp = document.getElementById("clock-prop");
  const startTime = performance.now();
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function updateClocks() {
    const elapsed = performance.now() - startTime;
    const totalCs = Math.floor(elapsed / 10);
    const cs = String(totalCs % 100).padStart(2, "0");
    const totalSec = Math.floor(totalCs / 100);
    const sec = String(totalSec % 60).padStart(2, "0");
    const min = String(Math.floor(totalSec / 60) % 60).padStart(2, "0");
    const hr = String(Math.floor(totalSec / 3600)).padStart(2, "0");
    const formatted = `${hr}:${min}:${sec}.${cs}`;
    if (clockTnum) clockTnum.textContent = formatted;
    if (clockProp) clockProp.textContent = formatted;
  }
  updateClocks();
  if (!prefersReduced) {
    setInterval(updateClocks, 80);
  }

  /* REC / STOP button demo */
  const recToggle = document.getElementById("rec-toggle");
  const recLabel = document.getElementById("rec-label");
  if (recToggle && recLabel) {
    recToggle.addEventListener("click", () => {
      const isRecording = recToggle.getAttribute("aria-pressed") === "true";
      const next = !isRecording;
      recToggle.setAttribute("aria-pressed", String(next));
      recToggle.classList.toggle("btn-crimson", next);
      recToggle.classList.toggle("btn-primary", !next);
      recLabel.textContent = next ? "DETENER GRABACIÓN" : "INICIAR CAPTURA";
    });
  }

  /* Demo tabs */
  const demoTabs = document.querySelectorAll(".demo-tab");
  const tabOutput = document.getElementById("tab-output");
  demoTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      demoTabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
      if (tabOutput) tabOutput.textContent = tab.getAttribute("data-tab-panel") || "";
    });
  });

  /* Blueprint & AMOLED weather toggles */
  const blueprintToggle = document.getElementById("blueprint-toggle");
  const isotipoGrid = document.getElementById("isotipo-grid");
  if (blueprintToggle && isotipoGrid) {
    blueprintToggle.addEventListener("click", () => {
      const active = isotipoGrid.classList.toggle("is-blueprint");
      blueprintToggle.setAttribute("aria-pressed", String(active));
    });
  }

  const amoledWeatherToggle = document.getElementById("amoled-weather-toggle");
  const weatherGrid = document.getElementById("watch-weather-grid");
  if (amoledWeatherToggle && weatherGrid) {
    amoledWeatherToggle.addEventListener("click", () => {
      const active = weatherGrid.classList.toggle("is-amoled-preview");
      amoledWeatherToggle.setAttribute("aria-pressed", String(active));
      amoledWeatherToggle.textContent = active ? "Clima: True AMOLED" : "Clima: Tema Actual";
    });
  }

  /* Render UI & Watch Weather Icons */
  function renderIconGrid(containerId, items) {
    const root = document.getElementById(containerId);
    if (!root) return;
    items.forEach((item) => {
      const tile = document.createElement("div");
      tile.className = "icon-tile";
      tile.innerHTML = `${item.svg}<span class="icon-name">${item.name}</span>`;
      root.appendChild(tile);
    });
  }
  renderIconGrid("ui-icons-grid", UI_ICONS);
  renderIconGrid("watch-weather-grid", WATCH_WEATHER_ICONS);

  /* Motion comparator */
  const motionTrigger = document.getElementById("motion-trigger");
  const trackJapt = document.getElementById("track-japt");
  const trackBounce = document.getElementById("track-bounce");
  if (motionTrigger && trackJapt && trackBounce) {
    motionTrigger.addEventListener("click", () => {
      trackJapt.classList.toggle("is-moved");
      trackBounce.classList.toggle("is-moved");
    });
  }

  /* Interactive 5-level Heatmap (16 x 5 = 80 cells) */
  const heatmapBoard = document.getElementById("heatmap-board");
  const heatmapStatus = document.getElementById("heatmap-status");
  const heatmapReset = document.getElementById("heatmap-reset");
  const LEVEL_NAMES = [
    "0 // Sin actividad",
    "1 // Actividad base",
    "2 // Actividad media",
    "3 // Alta actividad",
    "4 // Pico máximo (#DC2626)"
  ];

  function buildHeatmap() {
    if (!heatmapBoard) return;
    heatmapBoard.innerHTML = "";
    const pattern = [
      0, 1, 2, 1, 3, 2, 0, 1, 2, 3, 4, 2, 1, 3, 2, 4,
      1, 2, 3, 2, 1, 0, 1, 2, 3, 2, 3, 1, 2, 4, 3, 2,
      0, 1, 1, 3, 4, 3, 2, 0, 1, 2, 2, 3, 1, 2, 3, 3,
      1, 0, 2, 2, 3, 1, 1, 2, 4, 3, 2, 1, 0, 1, 2, 4,
      0, 1, 2, 1, 2, 2, 3, 1, 2, 3, 1, 0, 2, 3, 4, 3
    ];
    pattern.forEach((lvl, idx) => {
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "hm-cell";
      cell.dataset.level = String(lvl);
      cell.setAttribute("aria-label", `Día ${idx + 1}, nivel ${lvl}`);
      const updateStatus = () => {
        if (heatmapStatus) {
          heatmapStatus.textContent = `DÍA ${String(idx + 1).padStart(2, "0")} // NIVEL ${LEVEL_NAMES[Number(cell.dataset.level)]}`;
        }
      };
      cell.addEventListener("mouseenter", updateStatus);
      cell.addEventListener("focus", updateStatus);
      cell.addEventListener("click", () => {
        const next = (Number(cell.dataset.level) + 1) % 5;
        cell.dataset.level = String(next);
        cell.setAttribute("aria-label", `Día ${idx + 1}, nivel ${next}`);
        updateStatus();
      });
      heatmapBoard.appendChild(cell);
    });
  }
  buildHeatmap();
  if (heatmapReset) {
    heatmapReset.addEventListener("click", () => {
      buildHeatmap();
      showToast("HEATMAP // PATRÓN RESTAURADO");
    });
  }

  /* Code tabs & Integrated Spec File Dialog (zero 404s) */
  const codeDisplay = document.getElementById("code-display");
  const codeTabs = document.querySelectorAll("[data-code-tab]");
  const copyCodeBtn = document.getElementById("copy-code-btn");
  const downloadCodeBtn = document.getElementById("download-code-btn");
  let activeSnippet = "css";

  function renderCode(key) {
    if (!FILES[key]) return;
    activeSnippet = key;
    if (codeDisplay) codeDisplay.textContent = FILES[key].content;
    codeTabs.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-code-tab") === key));
    });
  }
  renderCode("css");

  codeTabs.forEach((btn) => {
    btn.addEventListener("click", () => renderCode(btn.getAttribute("data-code-tab")));
  });
  if (copyCodeBtn) {
    copyCodeBtn.addEventListener("click", () => {
      copyText(FILES[activeSnippet].content, FILES[activeSnippet].filename);
    });
  }
  if (downloadCodeBtn) {
    downloadCodeBtn.addEventListener("click", () => downloadFile(activeSnippet));
  }

  const docDialog = document.getElementById("doc-dialog");
  const docDialogTitle = document.getElementById("doc-dialog-title");
  const docDialogCode = document.getElementById("doc-dialog-code");
  const docDialogCopy = document.getElementById("doc-dialog-copy");
  const docDialogDownload = document.getElementById("doc-dialog-download");
  const docDialogClose = document.getElementById("doc-dialog-close");
  let activeDialogKey = "json";

  function openDocDialog(key) {
    const file = FILES[key];
    if (!file || !docDialog) return;
    activeDialogKey = key;
    if (docDialogTitle) docDialogTitle.textContent = file.filename;
    if (docDialogCode) docDialogCode.textContent = file.content;
    if (typeof docDialog.showModal === "function") {
      docDialog.showModal();
    } else {
      docDialog.setAttribute("open", "");
    }
  }

  document.querySelectorAll("[data-doc-viewer]").forEach((trigger) => {
    trigger.addEventListener("click", () => openDocDialog(trigger.getAttribute("data-doc-viewer")));
  });

  if (docDialogCopy) {
    docDialogCopy.addEventListener("click", () => {
      copyText(FILES[activeDialogKey].content, FILES[activeDialogKey].filename);
    });
  }
  if (docDialogDownload) {
    docDialogDownload.addEventListener("click", () => downloadFile(activeDialogKey));
  }
  if (docDialogClose && docDialog) {
    docDialogClose.addEventListener("click", () => docDialog.close());
  }
  if (docDialog) {
    docDialog.addEventListener("click", (e) => {
      if (e.target === docDialog) docDialog.close();
    });
  }

  /* Active section highlight in nav */
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((l) => {
              l.classList.toggle("is-active", l.getAttribute("href") === `#${entry.target.id}`);
            });
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
  }
})();
