import { describe, expect, it, vi } from 'vitest'
import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Dialog, KoiFish, KoiPond } from '../lib/main'

describe('Dialog', () => {
  it('opens focused, closes with Escape, the ✕ or the backdrop', async () => {
    const onClose = vi.fn()
    const { container } = render(<Dialog open onClose={onClose} title="Terms" footer={<button>I agree</button>}><p>Body</p></Dialog>)
    const dialog = screen.getByRole('dialog', { name: 'Terms' })
    expect(dialog).toHaveFocus()
    expect(screen.getByRole('button', { name: 'I agree' })).toBeInTheDocument()
    fireEvent.keyDown(dialog, { key: 'Escape' })
    await userEvent.click(screen.getByRole('button', { name: 'Close' }))
    await userEvent.click(container.querySelector('.Backdrop')!)
    expect(onClose).toHaveBeenCalledTimes(3)
  })

  it('renders nothing when closed', () => {
    render(<Dialog open={false} onClose={() => {}} title="Terms"><p>Body</p></Dialog>)
    expect(screen.queryByRole('dialog')).toBeNull()
  })
})

describe('Koi', () => {
  it('draws a koi in the given colours, named only when titled', () => {
    const { rerender, container } = render(<KoiFish colors={['#f7f4ef', '#c8102e']} />)
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
    rerender(<KoiFish colors={['#f7f4ef', '#c8102e']} title="Kohaku" />)
    expect(screen.getByRole('img', { name: 'Kohaku' })).toBeInTheDocument()
  })

  it('puts one fish per colour set in the pond and swims them each frame', () => {
    const frames: FrameRequestCallback[] = []
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation(cb => { frames.push(cb); return frames.length })
    const cancel = vi.spyOn(window, 'cancelAnimationFrame')
    const { container, unmount } = render(<KoiPond fish={[['#fff', '#c00'], ['#fc0', '#fc0'], ['#222', '#e70']]} />)
    expect(container.querySelector('[aria-hidden]')!.querySelectorAll('svg')).toHaveLength(3)
    act(() => frames.shift()!(performance.now() + 16))
    expect((container.querySelector('.Fish') as HTMLElement).style.transform).toMatch(/^translate\(.+px, .+px\) rotate\(.+rad\)$/)
    unmount()
    expect(cancel).toHaveBeenCalled()
  })
})
