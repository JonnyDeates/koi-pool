import { describe, expect, it } from "vitest";
import { contrast, deltaE, generatePalette, HARMONIES, harmonyHues, hexToOklch, Mode, oklch, paletteFor, paletteVars, THEME_SPECS, THEMES, Vision } from "../lib/main";

const MODES: Mode[] = ["light", "dark"];
const VISIONS: Vision[] = ["normal", "protan", "deutan", "tritan"];
const cases = THEMES.flatMap(theme => MODES.map(mode => [theme, mode] as const));
const hueDistance = (a: number, b: number) => Math.min(Math.abs(a - b), 360 - Math.abs(a - b));

describe("colour toolkit", () => {
  it("round-trips through OKLCH and computes WCAG contrast", () => {
    const { l, c, h } = hexToOklch("#3a7bd5");
    expect(oklch(l, c, h)).toBe("#3a7bd5");
    expect(contrast("#000000", "#ffffff")).toBeCloseTo(21);
    expect(deltaE("#ff0000", "#ff0000")).toBe(0);
  });
});

describe.each(cases)("%s (%s)", (theme, mode) => {
  const p = generatePalette(THEME_SPECS[theme], mode);

  it("text is readable on every fill it sits on (≥ 4.5:1)", () => {
    for (const fill of [p.page, p.surface, p.surfaceAlt, p.needs, p.wants, p.savings, p.canvas, ...p.gradient])
      expect(contrast(p.text, fill), `text on ${fill}`).toBeGreaterThanOrEqual(4.5);
    expect(contrast(p.onAccent, p.accent)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(p.onAccent, p.accentHover)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(p.textMuted, p.surface)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(p.textMuted, p.page)).toBeGreaterThanOrEqual(4.5);
  });

  it("status colours read as text on cards (≥ 4.5:1)", () => {
    for (const status of [p.good, p.bad, p.warning]) expect(contrast(status, p.surface)).toBeGreaterThanOrEqual(4.5);
    for (const fill of [p.add, p.danger]) expect(contrast(p.text, fill)).toBeGreaterThanOrEqual(4.5);
  });

  it("needs, wants and savings are clearly different, including with colour-blindness (ΔE ≥ 8)", () => {
    const pairs = [[p.needs, p.wants], [p.needs, p.savings], [p.wants, p.savings]];
    for (const vision of VISIONS)
      for (const [a, b] of pairs) expect(deltaE(a, b, vision), `${a}/${b} ${vision}`).toBeGreaterThanOrEqual(8);
  });

  it("chart category colours are distinct and carry readable text", () => {
    const all = [...p.categories, p.categoryOther];
    for (const fill of all) expect(contrast(p.text, fill), `text on ${fill}`).toBeGreaterThanOrEqual(4.5);
    all.forEach((a, i) => all.slice(i + 1).forEach(b => expect(deltaE(a, b), `${a}/${b}`).toBeGreaterThanOrEqual(12)));
  });

  it("the accent stands apart from the page and cards", () => {
    expect(deltaE(p.accent, p.page)).toBeGreaterThanOrEqual(8);
    expect(deltaE(p.accent, p.surface)).toBeGreaterThanOrEqual(8);
  });
});

describe("harmonies", () => {
  it.each(THEMES)("%s uses the hues of its declared harmony", theme => {
    const spec = THEME_SPECS[theme];
    const hues = harmonyHues(spec);
    expect(hues).toHaveLength(HARMONIES[spec.harmony].length);
    hues.forEach((h, i) => expect(hueDistance(h, spec.baseHue)).toBeCloseTo(Math.abs(HARMONIES[spec.harmony][i]) > 180
      ? 360 - Math.abs(HARMONIES[spec.harmony][i]) : Math.abs(HARMONIES[spec.harmony][i])));

    // The accent really is drawn from the harmony (when it is colourful enough to have a hue)
    const accent = hexToOklch(generatePalette(spec, "light").accent);
    if (accent.c > 0.04) expect(Math.min(...hues.map(h => hueDistance(h, accent.h)))).toBeLessThan(12);
  });

  it("every theme has a spec and maps legacy names", () => {
    expect(Object.keys(THEME_SPECS).sort()).toEqual([...THEMES].sort());
    expect(paletteFor("Lucki", false)).toEqual(generatePalette(THEME_SPECS.Midorigoi, "light"));
    expect(paletteFor("Default", true)).toEqual(generatePalette(THEME_SPECS.Asagi, "dark"));
    expect(paletteFor("Nonsense", false)).toEqual(generatePalette(THEME_SPECS.Asagi, "light"));
  });

  it("exposes CSS variables", () => {
    const vars = paletteVars(paletteFor("Kohaku", false));
    expect(vars["--koi-surface-alt"]).toMatch(/^#[0-9a-f]{6}$/);
    expect(vars["--koi-gradient-4"]).toMatch(/^#/);
    expect(vars["--koi-on-accent"]).toBeDefined();
  });
});
