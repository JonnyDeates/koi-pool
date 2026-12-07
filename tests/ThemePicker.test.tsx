import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, renderHook, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { DarkModeSwitch, KoiTheme, SettingsIcon, koiFishForTheme, paletteFor, randomTheme, THEME_SPECS, ThemePicker, THEMES, toTheme, useKoiTheme } from '../lib/main'

describe('theme names', () => {
  it('maps stored values to current themes', () => {
    expect(toTheme('Kohaku')).toBe('Kohaku')
    expect(toTheme('Lucki')).toBe('Midorigoi')
    expect(toTheme('nonsense')).toBe('Asagi')
    expect(THEMES).toHaveLength(24)
  })

  it('picks a random theme that is never the current one', () => {
    const seen = new Set(Array.from({ length: 23 }, (_, i) => randomTheme('Asagi', () => (i + 0.5) / 23)))
    expect(seen.has('Asagi')).toBe(false)
    expect(seen.size).toBe(23)
  })
})

describe('useKoiTheme', () => {
  it('writes the palette as --koi-* variables, the background and the colour scheme', () => {
    const { result, rerender } = renderHook(({ dark }) => useKoiTheme('Kohaku', dark), { initialProps: { dark: false } })
    const root = document.documentElement
    expect(root.style.getPropertyValue('--koi-accent')).toBe(paletteFor('Kohaku', false).accent)
    expect(root.style.colorScheme).toBe('light')
    expect(result.current.text).toBe(paletteFor('Kohaku', false).text)
    rerender({ dark: true })
    expect(root.style.getPropertyValue('--koi-surface')).toBe(paletteFor('Kohaku', true).surface)
    expect(root.style.colorScheme).toBe('dark')
  })

  it('stocks a pond with the theme\'s koi first', () => {
    const fish = koiFishForTheme('Shusui', 5)
    expect(fish).toHaveLength(5)
    expect(fish[0]).toEqual(THEME_SPECS.Shusui.koiColors)
    expect(fish[1]).toEqual(THEME_SPECS.Shusui.koiColors)
  })
})

describe('ThemePicker', () => {
  function Demo({ onPreview }: { onPreview?: (theme: KoiTheme | null) => void }) {
    const [theme, setTheme] = useState<KoiTheme>('Asagi')
    return <ThemePicker value={theme} onChange={setTheme} onPreview={onPreview} />
  }

  it('shows every theme as a card, previews on hover and chooses on click or arrow keys', async () => {
    const onPreview = vi.fn()
    render(<Demo onPreview={onPreview} />)
    expect(screen.getAllByRole('radio')).toHaveLength(24)
    expect(screen.getByRole('radio', { name: /^Asagi/ })).toHaveAttribute('aria-checked', 'true')

    fireEvent.mouseEnter(screen.getByRole('radio', { name: /^Kohaku/ }))
    expect(onPreview).toHaveBeenLastCalledWith('Kohaku')
    await userEvent.click(screen.getByRole('radio', { name: /^Kohaku/ }))
    expect(screen.getByRole('radio', { name: /^Kohaku/ })).toHaveAttribute('aria-checked', 'true')
    expect(onPreview).toHaveBeenLastCalledWith(null)

    fireEvent.keyDown(screen.getByRole('radio', { name: /^Kohaku/ }), { key: 'ArrowRight' })
    expect(screen.getByRole('radio', { name: /^Sanke/ })).toHaveAttribute('aria-checked', 'true')
  })
})

describe('DarkModeSwitch', () => {
  it('is a named switch that flips dark mode', async () => {
    const onChange = vi.fn()
    const { rerender } = render(<DarkModeSwitch dark={false} onChange={onChange} />)
    const toggle = screen.getByRole('switch', { name: 'Dark mode' })
    expect(toggle).toHaveAttribute('aria-checked', 'false')
    await userEvent.click(toggle)
    expect(onChange).toHaveBeenCalledWith(true)
    rerender(<DarkModeSwitch dark onChange={onChange} label="Night" />)
    expect(screen.getByRole('switch', { name: 'Night' })).toHaveAttribute('aria-checked', 'true')
  })
})

describe('SettingsIcon', () => {
  it('is decorative unless given a title, and draws in the text colour', () => {
    const { container, rerender } = render(<SettingsIcon size={24} />)
    const svg = container.querySelector('svg')!
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg).toHaveAttribute('stroke', 'currentColor')
    expect(svg).toHaveAttribute('width', '24')
    rerender(<SettingsIcon title="Settings" />)
    expect(screen.getByRole('img', { name: 'Settings' })).toBeInTheDocument()
  })
})
