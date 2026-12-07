import { KoiTheme as Theme } from "./names";

/** Colour-wheel harmonies (as on Canva's colour wheel), as hue offsets from the theme's base hue. */
export const HARMONIES = {
  monochromatic: [0],
  analogous: [-30, 0, 30],
  complementary: [0, 180],
  "split-complementary": [0, 150, 210],
  triadic: [0, 120, 240],
  tetradic: [0, 90, 180, 270]
} as const;
export type Harmony = keyof typeof HARMONIES;

export type ThemeSpec = {
  id: Theme,
  /** One line for the picker: what the fish looks like. */
  blurb: string,
  /** The fish's real colours: [body, pattern, spots?] — painted on the little koi in Settings. */
  koiColors: string[],
  harmony: Harmony,
  /** OKLCH hue (degrees) the harmony is built from: the fish's signature colour. */
  baseHue: number,
  /** Overall colourfulness (1 = normal; metallic / neutral fish are lower). */
  vivid?: number,
  /** Colourfulness of the accent alone, when it should stand out from a muted page (default: vivid). */
  accentVivid?: number,
  /** How strongly the page and cards are tinted (white-bodied fish ≈ 0.3). */
  pageTint?: number,
  /** Which harmony hue tints the page, and which one the accent (buttons, tabs, highlights) uses. */
  pageHue?: number,
  accentHue?: number
};

/**
 * Hues are OKLCH degrees: red ≈ 25, orange ≈ 55, gold ≈ 80, yellow ≈ 100, green ≈ 140,
 * teal ≈ 190, blue ≈ 245, indigo ≈ 265, violet ≈ 300.
 */
export const THEME_SPECS: Record<Theme, ThemeSpec> = {
  Asagi: {
    id: "Asagi", blurb: "Blue net-patterned scales over an orange-red belly",
    koiColors: ["#a9c0d6", "#5b7fa6", "#e0603a"], harmony: "complementary", baseHue: 235, accentHue: 1
  },
  Kohaku: {
    id: "Kohaku", blurb: "Snow-white body with bold red patches",
    koiColors: ["#f7f4ef", "#c8102e"], harmony: "complementary", baseHue: 25, pageTint: 0.35
  },
  Sanke: {
    id: "Sanke", blurb: "White body, red patches and small black accents",
    koiColors: ["#f7f4ef", "#c8102e", "#1b1b1b"], harmony: "split-complementary", baseHue: 25, pageTint: 0.35
  },
  Showa: {
    id: "Showa", blurb: "Black body wrapped in red and white",
    koiColors: ["#1b1b1b", "#c8102e", "#f7f4ef"], harmony: "complementary", baseHue: 30, pageTint: 0.75, vivid: 0.9
  },
  "Kin Showa": {
    id: "Kin Showa", blurb: "A Showa with a metallic, coppery sheen",
    koiColors: ["#2a2420", "#d4572a", "#e8d9b0"], harmony: "complementary", baseHue: 50, pageTint: 0.9
  },
  Bekko: {
    id: "Bekko", blurb: "Plain white body with black stepping-stone spots",
    koiColors: ["#f4f1ea", "#f4f1ea", "#1f1f1f"], harmony: "monochromatic", baseHue: 85, vivid: 0.25
  },
  Benigoi: {
    id: "Benigoi", blurb: "Deep red from head to tail",
    koiColors: ["#b3261e", "#d4432e"], harmony: "monochromatic", baseHue: 27, vivid: 1.1
  },
  Kigoi: {
    id: "Kigoi", blurb: "Bright lemon yellow all over",
    koiColors: ["#f2d64b", "#e8c22a"], harmony: "analogous", baseHue: 100, pageHue: 1, accentHue: 0
  },
  Ogon: {
    id: "Ogon", blurb: "Single-colour metallic gold",
    koiColors: ["#d9a93b", "#f0cf6e"], harmony: "analogous", baseHue: 80, vivid: 0.85, pageHue: 1, accentHue: 0
  },
  "Platinum Ogon": {
    id: "Platinum Ogon", blurb: "Metallic silver-white with a cool shine",
    koiColors: ["#e6e8ea", "#c9ced4"], harmony: "monochromatic", baseHue: 250, vivid: 0.35
  },
  Midorigoi: {
    id: "Midorigoi", blurb: "A rare koi with see-through green scales",
    koiColors: ["#8fbf4a", "#c7d97a"], harmony: "analogous", baseHue: 140, pageHue: 1, accentHue: 2
  },
  Chagoi: {
    id: "Chagoi", blurb: "Calm, friendly koi the colour of tea",
    koiColors: ["#8b6a46", "#b08a5c"], harmony: "analogous", baseHue: 60, vivid: 0.55, pageHue: 1, accentHue: 0
  },
  Goshiki: {
    id: "Goshiki", blurb: "“Five colours”: indigo net scales over red and white",
    koiColors: ["#3a4a6b", "#c0392b", "#e9e4dc"], harmony: "tetradic", baseHue: 265, accentHue: 1
  },
  Kujaku: {
    id: "Kujaku", blurb: "Peacock koi: metallic white with orange and a dark net",
    koiColors: ["#eae6dc", "#e07a2a", "#3a3a3a"], harmony: "triadic", baseHue: 60, pageTint: 0.5
  },
  "Ai Goromo": {
    id: "Ai Goromo", blurb: "“Indigo robe”: red patches netted in blue-purple scales on a white body",
    koiColors: ["#f5f2ec", "#c4312f", "#4a3d8c"], harmony: "analogous", baseHue: 315, pageHue: 1, accentHue: 2
  },
  Shusui: {
    id: "Shusui", blurb: "Scaleless sky-blue back with a dark centre line and red-orange sides",
    koiColors: ["#93b8d4", "#d9542e", "#2c4862"], harmony: "split-complementary", baseHue: 205
  },
  Tancho: {
    id: "Tancho", blurb: "Pure white with a single round red crown, like Japan's flag",
    koiColors: ["#f8f6f1", "#f8f6f1", "#d0102a"], harmony: "monochromatic", baseHue: 22, vivid: 0.18, accentVivid: 1.15
  },
  "Sakura Ogon": {
    id: "Sakura Ogon", blurb: "Metallic cherry-blossom pink over a pearly body",
    koiColors: ["#f3d6d9", "#e48a9c"], harmony: "analogous", baseHue: 355, pageHue: 1
  },
  Soragoi: {
    id: "Soragoi", blurb: "Soft sky-grey with a fine net of darker scales",
    koiColors: ["#9fb4b8", "#6f8a90"], harmony: "analogous", baseHue: 190, vivid: 0.55, pageHue: 1
  },
  Karasugoi: {
    id: "Karasugoi", blurb: "“Crow koi”: jet black with an orange belly",
    koiColors: ["#1d1f22", "#1d1f22", "#e0762e"], harmony: "complementary", baseHue: 245, vivid: 0.2, accentVivid: 1.1, accentHue: 1
  },
  "Ochiba Shigure": {
    id: "Ochiba Shigure", blurb: "Autumn leaves on water: brown patches over blue-grey",
    koiColors: ["#8c9aa6", "#9a6a3c"], harmony: "split-complementary", baseHue: 45, vivid: 0.65, pageHue: 2
  },
  "Hi Utsuri": {
    id: "Hi Utsuri", blurb: "Black body wrapped in fiery orange-red",
    koiColors: ["#1c1b1a", "#e2552a"], harmony: "triadic", baseHue: 40, vivid: 1.15, pageTint: 0.4
  },
  "Aka Matsuba": {
    id: "Aka Matsuba", blurb: "Crimson with a dark pine-cone net on every scale",
    koiColors: ["#c42b2b", "#5a1d1d"], harmony: "tetradic", baseHue: 15, pageHue: 2, pageTint: 0.7
  },
  Shochikubai: {
    id: "Shochikubai", blurb: "An indigo-violet robe over a soft red and white body",
    koiColors: ["#efe9ee", "#c84a5c", "#4f3a8c"], harmony: "complementary", baseHue: 290, vivid: 1.25, pageTint: 1.3
  }
};
