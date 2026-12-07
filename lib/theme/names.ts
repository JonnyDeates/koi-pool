/** The koi themes: each is a real koi variety, coloured from the fish (see themes.ts). */
export const THEMES = [
  "Asagi", "Kohaku", "Sanke", "Showa", "Kin Showa", "Bekko", "Benigoi",
  "Kigoi", "Ogon", "Platinum Ogon", "Midorigoi", "Chagoi", "Goshiki", "Kujaku", "Ai Goromo", "Shusui",
  "Tancho", "Sakura Ogon", "Soragoi", "Karasugoi", "Ochiba Shigure", "Hi Utsuri", "Aka Matsuba", "Shochikubai"
] as const;
export type KoiTheme = typeof THEMES[number];
export const DEFAULT_THEME: KoiTheme = "Asagi";

/** Older theme names some koi apps stored; they map onto current themes. */
export const LEGACY_THEMES: Record<string, KoiTheme> = {
  Default: "Asagi", Lucki: "Midorigoi", Platinum: "Platinum Ogon"
};

export const isTheme = (value: unknown): value is KoiTheme => (THEMES as readonly unknown[]).includes(value);

/** Any stored value → a current theme (legacy names mapped, anything unknown → the default). */
export const toTheme = (value: unknown): KoiTheme =>
  isTheme(value) ? value : (typeof value === "string" && LEGACY_THEMES[value]) || DEFAULT_THEME;

/** A random theme, never the current one. */
export const randomTheme = (current: unknown, random: () => number = Math.random): KoiTheme => {
  const choices = THEMES.filter(theme => theme !== current);
  return choices[Math.floor(random() * choices.length) % choices.length];
};
