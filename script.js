const palettes = [
  {
    id: "sunrise",
    family: "Editorial Calm",
    name: "Sunrise Paper",
    tags: ["上品", "朝の光", "落ち着き"],
    colors: {
      bg: "#f2ede3",
      surface: "rgba(255,255,255,0.78)",
      surfaceStrong: "rgba(255,255,255,0.94)",
      text: "#1f1a17",
      muted: "rgba(31,26,23,0.72)",
      line: "rgba(31,26,23,0.12)",
      accent: "#c86b4f",
      accentStrong: "#94412b",
      accentSoft: "rgba(200,107,79,0.16)",
      shadow: "0 24px 70px rgba(53,33,26,0.14)",
    },
  },
  {
    id: "forest",
    family: "Nature Soft",
    name: "Forest Linen",
    tags: ["自然", "安心感", "やわらかい"],
    colors: {
      bg: "#edf4ea",
      surface: "rgba(249,253,247,0.8)",
      surfaceStrong: "rgba(255,255,255,0.94)",
      text: "#162116",
      muted: "rgba(22,33,22,0.72)",
      line: "rgba(22,33,22,0.12)",
      accent: "#4a8b63",
      accentStrong: "#2c5a3f",
      accentSoft: "rgba(74,139,99,0.18)",
      shadow: "0 24px 64px rgba(32,56,37,0.14)",
    },
  },
  {
    id: "ocean",
    family: "Modern Clear",
    name: "Ocean Frame",
    tags: ["知的", "清潔感", "透明感"],
    colors: {
      bg: "#eaf3f8",
      surface: "rgba(255,255,255,0.7)",
      surfaceStrong: "rgba(255,255,255,0.93)",
      text: "#102133",
      muted: "rgba(16,33,51,0.7)",
      line: "rgba(16,33,51,0.12)",
      accent: "#2d84b8",
      accentStrong: "#13567a",
      accentSoft: "rgba(45,132,184,0.17)",
      shadow: "0 26px 72px rgba(24,67,94,0.15)",
    },
  },
  {
    id: "berry",
    family: "Bold Warm",
    name: "Berry Accent",
    tags: ["華やか", "親しみ", "明るい"],
    colors: {
      bg: "#f8e9ee",
      surface: "rgba(255,250,252,0.78)",
      surfaceStrong: "rgba(255,255,255,0.94)",
      text: "#2d1420",
      muted: "rgba(45,20,32,0.72)",
      line: "rgba(45,20,32,0.12)",
      accent: "#c84e7b",
      accentStrong: "#92284f",
      accentSoft: "rgba(200,78,123,0.18)",
      shadow: "0 25px 68px rgba(84,33,52,0.14)",
    },
  },
  {
    id: "sand",
    family: "Organic Neutral",
    name: "Sand Studio",
    tags: ["ナチュラル", "静けさ", "やさしい"],
    colors: {
      bg: "#f1ecdf",
      surface: "rgba(255,252,246,0.78)",
      surfaceStrong: "rgba(255,255,250,0.94)",
      text: "#2e261c",
      muted: "rgba(46,38,28,0.72)",
      line: "rgba(46,38,28,0.12)",
      accent: "#b68548",
      accentStrong: "#825a28",
      accentSoft: "rgba(182,133,72,0.17)",
      shadow: "0 24px 72px rgba(77,58,31,0.13)",
    },
  },
  {
    id: "night",
    family: "Night Contrast",
    name: "Nocturne Signal",
    tags: ["コントラスト", "都会的", "強い"],
    colors: {
      bg: "#10131a",
      surface: "rgba(19,24,34,0.8)",
      surfaceStrong: "rgba(23,29,40,0.95)",
      text: "#f1f4fb",
      muted: "rgba(241,244,251,0.7)",
      line: "rgba(241,244,251,0.12)",
      accent: "#8ed7ff",
      accentStrong: "#66f0c2",
      accentSoft: "rgba(142,215,255,0.18)",
      shadow: "0 26px 80px rgba(0,0,0,0.38)",
    },
  },
  {
    id: "mono",
    family: "Mono Precision",
    name: "Monochrome Grid",
    tags: ["無彩色", "精密", "ミニマル"],
    colors: {
      bg: "#ececec",
      surface: "rgba(255,255,255,0.74)",
      surfaceStrong: "rgba(255,255,255,0.96)",
      text: "#111111",
      muted: "rgba(17,17,17,0.68)",
      line: "rgba(17,17,17,0.14)",
      accent: "#2c2c2c",
      accentStrong: "#000000",
      accentSoft: "rgba(44,44,44,0.12)",
      shadow: "0 22px 58px rgba(20,20,20,0.12)",
    },
  },
  {
    id: "candy",
    family: "Playful Bright",
    name: "Candy Motion",
    tags: ["ポップ", "軽快", "元気"],
    colors: {
      bg: "#fff0de",
      surface: "rgba(255,255,255,0.74)",
      surfaceStrong: "rgba(255,255,255,0.94)",
      text: "#27170f",
      muted: "rgba(39,23,15,0.7)",
      line: "rgba(39,23,15,0.12)",
      accent: "#ff7a59",
      accentStrong: "#ff3f7f",
      accentSoft: "rgba(255,122,89,0.18)",
      shadow: "0 24px 68px rgba(94,42,22,0.15)",
    },
  },
  {
    id: "lavender",
    family: "Creative Soft",
    name: "Lavender Air",
    tags: ["創造的", "やわらかい", "軽い"],
    colors: {
      bg: "#f0ecfa",
      surface: "rgba(255,255,255,0.75)",
      surfaceStrong: "rgba(255,255,255,0.95)",
      text: "#221d34",
      muted: "rgba(34,29,52,0.72)",
      line: "rgba(34,29,52,0.12)",
      accent: "#8a6fd1",
      accentStrong: "#56449d",
      accentSoft: "rgba(138,111,209,0.17)",
      shadow: "0 24px 72px rgba(60,46,104,0.13)",
    },
  },
  {
    id: "festival",
    family: "Graphic Energy",
    name: "Festival Poster",
    tags: ["大胆", "高揚感", "視線誘導"],
    colors: {
      bg: "#fff6c8",
      surface: "rgba(255,251,233,0.8)",
      surfaceStrong: "rgba(255,255,255,0.94)",
      text: "#23170d",
      muted: "rgba(35,23,13,0.72)",
      line: "rgba(35,23,13,0.12)",
      accent: "#ef5b0c",
      accentStrong: "#006d77",
      accentSoft: "rgba(239,91,12,0.18)",
      shadow: "0 26px 72px rgba(102,61,24,0.14)",
    },
  },
];

const layoutFamilies = [
  {
    id: "editorial",
    label: "Editorial Calm",
    density: "airy",
    cardStyle: "soft",
    tone: "sunrise",
    displayFont: '"Yu Mincho", "Hiragino Mincho ProN", Georgia, serif',
    bodyFont: '"BIZ UDPGothic", "Hiragino Sans", "Yu Gothic", sans-serif',
  },
  {
    id: "split",
    label: "Split Modern",
    density: "balanced",
    cardStyle: "soft",
    tone: "ocean",
    displayFont: '"Arial Black", "Franklin Gothic Medium", sans-serif',
    bodyFont: '"Segoe UI", "Hiragino Sans", sans-serif',
  },
  {
    id: "poster",
    label: "Poster Impact",
    density: "compact",
    cardStyle: "sharp",
    tone: "festival",
    displayFont: '"Impact", "Arial Black", sans-serif',
    bodyFont: '"Trebuchet MS", "Hiragino Sans", sans-serif',
  },
  {
    id: "gallery",
    label: "Gallery Air",
    density: "airy",
    cardStyle: "organic",
    tone: "forest",
    displayFont: '"Georgia", "Yu Mincho", serif',
    bodyFont: '"Verdana", "Hiragino Sans", sans-serif',
  },
  {
    id: "stacked",
    label: "Stacked Story",
    density: "balanced",
    cardStyle: "soft",
    tone: "berry",
    displayFont: '"Palatino Linotype", "Yu Mincho", serif',
    bodyFont: '"Meiryo", "Hiragino Sans", sans-serif',
  },
  {
    id: "magazine",
    label: "Magazine Edge",
    density: "compact",
    cardStyle: "outline",
    tone: "mono",
    displayFont: '"Times New Roman", "Yu Mincho", serif',
    bodyFont: '"Helvetica", "Arial", sans-serif',
  },
  {
    id: "showcase",
    label: "Showcase Motion",
    density: "airy",
    cardStyle: "organic",
    tone: "candy",
    displayFont: '"Candara", "Segoe UI", sans-serif',
    bodyFont: '"Calibri", "Hiragino Sans", sans-serif',
  },
  {
    id: "minimal",
    label: "Minimal Frame",
    density: "compact",
    cardStyle: "sharp",
    tone: "mono",
    displayFont: '"Gill Sans", "Segoe UI", sans-serif',
    bodyFont: '"Aptos", "Yu Gothic", sans-serif',
  },
  {
    id: "mono",
    label: "Mono Precision",
    density: "balanced",
    cardStyle: "outline",
    tone: "mono",
    displayFont: '"Courier New", monospace',
    bodyFont: '"Consolas", "BIZ UDPGothic", monospace',
  },
  {
    id: "heroic",
    label: "Heroic Blend",
    density: "balanced",
    cardStyle: "soft",
    tone: "night",
    displayFont: '"Cambria", "Yu Mincho", serif',
    bodyFont: '"Tahoma", "Hiragino Sans", sans-serif',
  },
];

const themes = layoutFamilies.flatMap((layout, layoutIndex) =>
  palettes.map((palette, paletteIndex) => ({
    id: `pattern-${String(layoutIndex * palettes.length + paletteIndex + 1).padStart(2, "0")}`,
    number: layoutIndex * palettes.length + paletteIndex + 1,
    label: `${String(layoutIndex * palettes.length + paletteIndex + 1).padStart(2, "0")} ${layout.label} / ${palette.name}`,
    family: `${layout.label} / ${palette.family}`,
    tags: [...palette.tags, layout.id, layout.cardStyle],
    layout: layout.id,
    density: layout.density,
    cardStyle: layout.cardStyle,
    tone: palette.id === "night" ? "night" : palette.id,
    displayFont: layout.displayFont,
    bodyFont: layout.bodyFont,
    tracking: layout.id === "poster" ? "0.02em" : layout.id === "mono" ? "0.08em" : "0.05em",
    colors: palette.colors,
  }))
);

const body = document.body;
const select = document.getElementById("theme-select");
const grid = document.getElementById("theme-grid");
const prevButton = document.getElementById("prev-theme");
const nextButton = document.getElementById("next-theme");
const randomButton = document.getElementById("random-theme");
const themeId = document.getElementById("theme-id");
const themeFamily = document.getElementById("theme-family");
const themeTags = document.getElementById("theme-tags");

let currentIndex = 0;

function setRootVariable(name, value) {
  document.documentElement.style.setProperty(name, value);
}

function buildControls() {
  const options = themes
    .map(
      (theme, index) =>
        `<option value="${index}">Pattern ${String(theme.number).padStart(2, "0")} | ${theme.family}</option>`
    )
    .join("");
  select.innerHTML = options;

  const chips = themes
    .map(
      (theme, index) =>
        `<button class="theme-chip" type="button" data-index="${index}" aria-label="Pattern ${String(
          theme.number
        ).padStart(2, "0")}">${String(theme.number).padStart(2, "0")}</button>`
    )
    .join("");
  grid.innerHTML = chips;
}

function applyTheme(index) {
  currentIndex = (index + themes.length) % themes.length;
  const theme = themes[currentIndex];

  body.dataset.layout = theme.layout;
  body.dataset.density = theme.density;
  body.dataset.cardStyle = theme.cardStyle;
  body.dataset.tone = theme.tone;

  setRootVariable("--bg", theme.colors.bg);
  setRootVariable("--surface", theme.colors.surface);
  setRootVariable("--surface-strong", theme.colors.surfaceStrong);
  setRootVariable("--text", theme.colors.text);
  setRootVariable("--muted", theme.colors.muted);
  setRootVariable("--line", theme.colors.line);
  setRootVariable("--accent", theme.colors.accent);
  setRootVariable("--accent-strong", theme.colors.accentStrong);
  setRootVariable("--accent-soft", theme.colors.accentSoft);
  setRootVariable("--shadow", theme.colors.shadow);
  setRootVariable("--font-display", theme.displayFont);
  setRootVariable("--font-body", theme.bodyFont);
  setRootVariable("--tracking", theme.tracking);

  select.value = String(currentIndex);
  themeId.textContent = `Pattern ${String(theme.number).padStart(2, "0")}`;
  themeFamily.textContent = theme.family;
  themeTags.textContent = theme.tags.join(" / ");

  document.querySelectorAll(".theme-chip").forEach((chip, chipIndex) => {
    chip.classList.toggle("is-active", chipIndex === currentIndex);
  });
}

buildControls();
applyTheme(0);

select.addEventListener("change", (event) => {
  applyTheme(Number(event.target.value));
});

grid.addEventListener("click", (event) => {
  const chip = event.target.closest(".theme-chip");
  if (!chip) return;
  applyTheme(Number(chip.dataset.index));
});

prevButton.addEventListener("click", () => applyTheme(currentIndex - 1));
nextButton.addEventListener("click", () => applyTheme(currentIndex + 1));
randomButton.addEventListener("click", () => {
  let nextIndex = currentIndex;
  while (nextIndex === currentIndex) {
    nextIndex = Math.floor(Math.random() * themes.length);
  }
  applyTheme(nextIndex);
});
