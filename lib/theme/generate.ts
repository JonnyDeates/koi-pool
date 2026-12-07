import { KoiTheme as Theme, toTheme } from "./names";
import { HARMONIES, THEME_SPECS, ThemeSpec } from "./themes";
import { deltaE, oklch, Vision, withAlpha } from "./color";

/** Every theme fills exactly these roles, in light and dark. Components read them as `--koi-*` vars. */
export type Palette = {
  /** Behind everything (html background) */
  canvas: string,
  /** Animated background gradient stops */
  gradient: [string, string, string, string],
  /** The page card and its folder tab */
  page: string,
  /** Cards inside the page (goals, Today, Spending, accounts) */
  surface: string,
  /** Alternate table rows / subtle fills */
  surfaceAlt: string,
  accent: string,
  accentHover: string,
  /** Text on accent fills */
  onAccent: string,
  text: string,
  textMuted: string,
  /** The three budget tables, always three clearly different colours */
  needs: string,
  wants: string,
  savings: string,
  /** Translucent neutral fills for controls (sort pills, selects, chips) */
  control: string,
  controlHover: string,
  /** Inputs sitting on a coloured fill */
  input: string,
  /** Table stripes on any fill */
  stripe: string,
  /** Input / divider borders */
  border: string,
  borderSoft: string,
  /** Status: fixed across themes, never reused for decoration */
  good: string,
  warning: string,
  bad: string,
  /**
   * Chart colours for the 8 spending categories (fixed slot per category) + "everything else".
   * Built from the accent hue in 45° steps with alternating lightness, so they belong to the theme
   * yet stay distinguishable; theme text is readable on every one.
   */
  categories: string[],
  categoryOther: string,
  /** Add (+) and delete action fills */
  add: string,
  danger: string
};

export type Mode = "light" | "dark";

const wrap = (h: number) => ((h % 360) + 360) % 360;

/** The theme's hues, from its base hue and harmony. */
export const harmonyHues = (spec: Pick<ThemeSpec, "harmony" | "baseHue">) =>
  HARMONIES[spec.harmony].map(offset => wrap(spec.baseHue + offset));

/**
 * Lightness (OKLCH L) per role. Light mode keeps every fill ≥ 0.70 so dark text always reads;
 * dark mode keeps fills ≤ 0.48 so light text always reads. The budget colours get their lightness
 * from `budgetColors`, which keeps them apart for every kind of colour vision.
 */
const STEPS = {
  light: {
    canvas: 0.74, gradient: 0.8, page: 0.82, surface: 0.92, surfaceAlt: 0.88, accent: 0.72, accentHover: 0.78,
    budget: { center: 0.81, min: 0.7, max: 0.92 }, text: 0.24, textMuted: 0.42, chroma: 1
  },
  dark: {
    canvas: 0.24, gradient: 0.32, page: 0.33, surface: 0.27, surfaceAlt: 0.3, accent: 0.45, accentHover: 0.51,
    budget: { center: 0.37, min: 0.26, max: 0.48 }, text: 0.96, textMuted: 0.8, chroma: 0.8
  }
} as const;

const STATUS = {
  light: { good: oklch(0.47, 0.13, 150), warning: oklch(0.49, 0.12, 70), bad: oklch(0.48, 0.17, 27), add: oklch(0.8, 0.15, 160), danger: oklch(0.74, 0.13, 25) },
  dark: { good: oklch(0.8, 0.13, 150), warning: oklch(0.83, 0.12, 80), bad: oklch(0.75, 0.13, 25), add: oklch(0.45, 0.1, 160), danger: oklch(0.43, 0.13, 25) }
};

const VISIONS: Vision[] = ["normal", "protan", "deutan", "tritan"];
const PERMUTATIONS = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
/** Smallest ΔE between any two of the colours, across normal and colour-blind vision. */
export const minSeparation = (colors: string[]) => Math.min(...VISIONS.flatMap(v =>
  colors.flatMap((a, i) => colors.slice(i + 1).map(b => deltaE(a, b, v)))));

/**
 * Needs / wants / savings: the harmony gives the hues; lightness is then chosen so the three stay
 * apart for normal, protan, deutan and tritan vision (hue alone can vanish, e.g. red vs teal for
 * protans). Tries every assignment of light/mid/dark to the three hues, widening the spacing
 * until the closest pair is at least ΔE 8.5; otherwise keeps the best found.
 */
const budgetColors = (hues: number[], chromas: number[], range: { center: number, min: number, max: number }) => {
  let best = { colors: [] as string[], separation: -1 };
  for (let spacing = 0.07; spacing <= 0.111; spacing += 0.01) {
    const levels = [range.center - spacing, range.center, range.center + spacing].map(l => Math.min(range.max, Math.max(range.min, l)));
    for (const order of PERMUTATIONS) {
      const colors = hues.map((h, i) => oklch(levels[order[i]], chromas[i], h));
      const separation = minSeparation(colors);
      if (separation >= 8.5) return colors;
      if (separation > best.separation) best = { colors, separation };
    }
  }
  return best.colors;
};

export const CATEGORY_SLOTS = 8;
const CATEGORY_RANGE = {
  light: { min: 0.64, max: 0.8, other: 0.72, chroma: 0.13 },
  dark: { min: 0.39, max: 0.52, other: 0.25, chroma: 0.14 }
};
/** Lightness patterns over the 8 hue steps (0 = darkest level … n-1 = lightest). */
const CATEGORY_PATTERNS = [[0, 1], [0, 2, 1], [0, 2, 1, 3], [0, 3, 1, 2]];
const normalSeparation = (colors: string[]) =>
  Math.min(...colors.flatMap((a, i) => colors.slice(i + 1).map(b => deltaE(a, b))));

/**
 * 8 category colours from the accent hue in 45° steps. Neighbouring hues get different lightness;
 * which pattern and starting offset work best depends on the theme (screens can't show some hues
 * vividly when dark), so a few are tried and the most separated set wins.
 */
const categoryColors = (accentHue: number, pageHue: number, mode: Mode) => {
  const r = CATEGORY_RANGE[mode];
  const other = oklch(r.other, 0.012, pageHue);
  let best = { colors: [] as string[], separation: -1 };
  for (const start of [0, 15, -15, 30])
    for (const pattern of CATEGORY_PATTERNS) {
      const steps = Math.max(...pattern) + 1;
      const level = (i: number) => r.min + ((r.max - r.min) * pattern[i % pattern.length]) / (steps - 1);
      const colors = Array.from({ length: CATEGORY_SLOTS }, (_, i) => oklch(level(i), r.chroma, wrap(accentHue + start + 45 * i)));
      const separation = normalSeparation([...colors, other]);
      if (separation > best.separation) best = { colors, separation };
    }
  return { categories: best.colors, categoryOther: other };
};

export const generatePalette = (spec: ThemeSpec, mode: Mode): Palette => {
  const s = STEPS[mode];
  const hues = harmonyHues(spec);
  const vivid = (spec.vivid ?? 1) * s.chroma;
  // A muted fish can still have a bright mark (Tancho's red crown, Karasugoi's orange belly)
  const accentVivid = (spec.accentVivid ?? spec.vivid ?? 1) * s.chroma;
  const tint = spec.pageTint ?? 1;
  const pageHue = hues[spec.pageHue ?? 0];
  const accentHue = hues[spec.accentHue ?? 0];
  const mono = hues.length === 1;
  const partnerHue = hues.find((_, i) => i !== (spec.pageHue ?? 0));

  // Budget hues: three different harmony hues where the harmony has them; with fewer, the
  // repeat is nudged to an analogous neighbour. Monochromatic themes keep one hue and vary chroma.
  const budgetHues = [0, 1, 2].map(i => {
    if (mono) return hues[0];
    const h = hues[i % hues.length];
    return i < hues.length ? h : wrap(h + 40);
  });
  const budgetChroma = mono ? [0.1, 0.05, 0.13] : [0.1, 0.1, 0.1];
  const [needs, wants, savings] = budgetColors(budgetHues, budgetChroma.map(c => c * vivid), s.budget);

  const text = oklch(s.text, 0.02, pageHue);

  return {
    canvas: oklch(s.canvas, 0.06 * vivid * Math.max(tint, 0.5), pageHue),
    // Mostly the page hue (±18°) so the background reads as one colour family, with one softer
    // stop of a partner harmony hue. (Filling stops by drifting round the wheel turned Asagi yellow.)
    gradient: [
      oklch(s.gradient, 0.09 * vivid, pageHue),
      oklch(s.gradient, 0.09 * vivid, wrap(pageHue + 18)),
      partnerHue === undefined ? oklch(s.gradient, 0.09 * vivid, wrap(pageHue + 36)) : oklch(s.gradient, 0.055 * vivid, partnerHue),
      oklch(s.gradient, 0.09 * vivid, wrap(pageHue - 18))
    ],
    page: oklch(s.page, 0.075 * vivid * tint, pageHue),
    surface: oklch(s.surface, 0.035 * vivid * tint, pageHue),
    surfaceAlt: oklch(s.surfaceAlt, 0.045 * vivid * tint, pageHue),
    accent: oklch(s.accent, 0.13 * accentVivid, accentHue),
    accentHover: oklch(s.accentHover, 0.12 * accentVivid, accentHue),
    onAccent: text,
    text,
    textMuted: oklch(s.textMuted, 0.02, pageHue),
    needs, wants, savings,
    control: withAlpha(text, 0.12),
    controlHover: withAlpha(text, 0.2),
    input: mode === "light" ? "#ffffff99" : "#ffffff1f",
    stripe: withAlpha(text, 0.07),
    border: withAlpha(text, 0.3),
    borderSoft: withAlpha(text, 0.15),
    ...categoryColors(accentHue, pageHue, mode),
    ...STATUS[mode]
  };
};

const cache = new Map<string, Palette>();
/** Palette for a stored theme name (legacy names are mapped) — memoised. */
export const paletteFor = (theme: Theme | string, darkmode: boolean): Palette => {
  const id = toTheme(theme);
  const key = `${id}:${darkmode}`;
  let palette = cache.get(key);
  if (!palette) {
    palette = generatePalette(THEME_SPECS[id], darkmode ? "dark" : "light");
    cache.set(key, palette);
  }
  return palette;
};

/** CSS custom properties (`--koi-need-s` style names) for a palette. */
export const paletteVars = (palette: Palette): Record<string, string> => {
  const vars: Record<string, string> = {};
  for (const [key, value] of Object.entries(palette)) {
    const name = key.replace(/[A-Z]/g, c => `-${c.toLowerCase()}`);
    if (Array.isArray(value)) value.forEach((v, i) => { vars[`--koi-${name}-${i + 1}`] = v; });
    else vars[`--koi-${name}`] = value;
  }
  return vars;
};
