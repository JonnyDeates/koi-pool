import { useEffect, useMemo } from 'react'
import { KoiTheme } from './names'
import { Palette, paletteFor, paletteVars } from './generate'
import { THEME_SPECS } from './themes'

/**
 * Applies a koi theme to the page: writes the palette as --koi-* variables on <html> (so every
 * themed koi-pool component and your own CSS can use them), sets the page background and the
 * browser's light/dark colour scheme. Returns the palette.
 */
export const useKoiTheme = (theme: KoiTheme, dark: boolean): Palette => {
  const palette = useMemo(() => paletteFor(theme, dark), [theme, dark])
  useEffect(() => {
    const root = document.documentElement
    for (const [name, value] of Object.entries(paletteVars(palette))) root.style.setProperty(name, value)
    root.style.backgroundColor = palette.canvas
    root.style.colorScheme = dark ? 'dark' : 'light'
  }, [palette, dark])
  return palette
}

/** Classic varieties that join a theme's own koi in the pond. */
const COMPANIONS: KoiTheme[] = ['Kohaku', 'Ogon', 'Sanke', 'Kigoi', 'Showa', 'Platinum Ogon']

/**
 * Fish colours for a KoiPond stocked for a theme: the theme's variety twice (the biggest fish)
 * and the rest from the classics, in random order.
 */
export const koiFishForTheme = (theme: KoiTheme, count = 5): string[][] => {
  const others = COMPANIONS.filter(v => v !== theme).sort(() => Math.random() - 0.5)
  return [theme, theme, ...others].slice(0, count).map(variety => THEME_SPECS[variety].koiColors)
}
