/**
 * Small colour toolkit: hex ⇄ OKLab/OKLCH, gamut mapping, WCAG contrast, colour-blind simulation.
 * OKLCH is used because equal lightness steps look equal across hues, which is what lets one
 * set of rules produce readable palettes for every theme.
 */

export type Oklch = { l: number, c: number, h: number };
type Rgb = [number, number, number]; // linear sRGB, 0..1

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const toLinear = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const toGamma = (v: number) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);

export const hexToLinear = (hex: string): Rgb => {
  const n = hex.replace("#", "");
  const full = n.length === 3 ? n.split("").map(c => c + c).join("") : n.slice(0, 6);
  return [0, 2, 4].map(i => toLinear(parseInt(full.slice(i, i + 2), 16) / 255)) as Rgb;
};
export const linearToHex = (rgb: Rgb) =>
  "#" + rgb.map(v => Math.round(clamp01(toGamma(clamp01(v))) * 255).toString(16).padStart(2, "0")).join("");

const linearToOklab = ([r, g, b]: Rgb): Rgb => {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  ];
};
const oklabToLinear = ([L, a, b]: Rgb): Rgb => {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s
  ];
};

const lchToLab = ({ l, c, h }: Oklch): Rgb => {
  const rad = (h * Math.PI) / 180;
  return [l, c * Math.cos(rad), c * Math.sin(rad)];
};
const inGamut = (rgb: Rgb) => rgb.every(v => v >= -1e-4 && v <= 1 + 1e-4);

/** OKLCH → hex, reducing chroma (never lightness or hue) until the colour fits in sRGB. */
export const oklch = (l: number, c: number, h: number): string => {
  let lo = 0, hi = Math.max(c, 0);
  if (inGamut(oklabToLinear(lchToLab({ l, c: hi, h })))) return linearToHex(oklabToLinear(lchToLab({ l, c: hi, h })));
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (inGamut(oklabToLinear(lchToLab({ l, c: mid, h })))) lo = mid; else hi = mid;
  }
  return linearToHex(oklabToLinear(lchToLab({ l, c: lo, h })));
};

export const hexToOklch = (hex: string): Oklch => {
  const [l, a, b] = linearToOklab(hexToLinear(hex));
  const h = (Math.atan2(b, a) * 180) / Math.PI;
  return { l, c: Math.hypot(a, b), h: (h + 360) % 360 };
};

/** WCAG 2 relative luminance and contrast ratio. */
export const luminance = (hex: string) => {
  const [r, g, b] = hexToLinear(hex);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

/** Viénot/Brettel-style simulation matrices (linear sRGB) for the three dichromacies. */
const CVD: Record<"protan" | "deutan" | "tritan", number[]> = {
  protan: [0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882, -0.048116, 1.051998],
  deutan: [0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.01182, 0.04294, 0.968881],
  tritan: [1.255528, -0.076749, -0.178779, -0.078411, 0.930809, 0.147602, 0.004733, 0.691367, 0.3039]
};
export type Vision = "normal" | keyof typeof CVD;
export const simulate = (hex: string, vision: Vision): string => {
  if (vision === "normal") return hex;
  const [r, g, b] = hexToLinear(hex);
  const m = CVD[vision];
  return linearToHex([m[0] * r + m[1] * g + m[2] * b, m[3] * r + m[4] * g + m[5] * b, m[6] * r + m[7] * g + m[8] * b]);
};

/** Perceptual distance (OKLab ΔE × 100), optionally as seen with a colour-vision deficiency. */
export const deltaE = (a: string, b: string, vision: Vision = "normal") => {
  const [l1, a1, b1] = linearToOklab(hexToLinear(simulate(a, vision)));
  const [l2, a2, b2] = linearToOklab(hexToLinear(simulate(b, vision)));
  return Math.hypot(l1 - l2, a1 - a2, b1 - b2) * 100;
};

/** `#rrggbb` + alpha 0..1 → `#rrggbbaa`. */
export const withAlpha = (hex: string, alpha: number) =>
  hex.slice(0, 7) + Math.round(clamp01(alpha) * 255).toString(16).padStart(2, "0");
