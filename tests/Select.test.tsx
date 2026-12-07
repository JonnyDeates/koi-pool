import { describe, expect, it, vi } from 'vitest'
import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Option, Select } from '../lib/main'

describe('Option', () => {
  it('reports its value on click and on Enter', async () => {
    const onClick = vi.fn()
    render(<Option key="a" value={42} onClick={onClick} isActive={false}>Answer</Option>)
    const option = screen.getByRole('option', { name: 'Answer' })
    expect(option).toHaveAttribute('aria-selected', 'false')

    await userEvent.click(option)
    fireEvent.keyDown(option, { key: 'Enter' })
    expect(onClick).toHaveBeenCalledTimes(2)
    expect(onClick).toHaveBeenCalledWith(42)
  })

  it('marks itself selected and supports a style function', () => {
    render(<Option key="a" value="red" onClick={() => {}} isActive style={(value) => ({ color: value })}>Red</Option>)
    const option = screen.getByRole('option')
    expect(option).toHaveAttribute('aria-selected', 'true')
    expect(option).toHaveClass('active')
    expect(option).toHaveStyle({ color: 'rgb(255, 0, 0)' })
  })
})

describe('Select', () => {
  it('shows the selected option and opens the list on click', async () => {
    render(<Select options={['koi', 'carp', 'goldfish']} selectedOption="carp" onClick={() => {}} />)
    const trigger = screen.getByRole('button', { name: 'carp' })
    expect(screen.queryByRole('option')).not.toBeInTheDocument()

    await userEvent.click(trigger)
    const options = screen.getAllByRole('option')
    expect(options.map((o) => o.textContent)).toEqual(['koi', 'carp', 'goldfish'])
    expect(screen.getByRole('option', { name: 'carp' })).toHaveAttribute('aria-selected', 'true')
    // the open list is a listbox, and the chosen option is styled as active
    expect(screen.getByRole('listbox')).toContainElement(screen.getByRole('option', { name: 'carp' }))
    expect(screen.getByRole('option', { name: 'carp' })).toHaveClass('active')
  })

  it('opens with the Enter key', () => {
    render(<Select options={['a', 'b']} selectedOption="a" onClick={() => {}} />)
    fireEvent.keyDown(screen.getByRole('button'), { key: 'Enter' })
    expect(screen.getAllByRole('option')).toHaveLength(2)
  })

  it('passes the chosen value to onClick', async () => {
    const onClick = vi.fn()
    render(<Select options={['a', 'b']} selectedOption="a" onClick={onClick} />)
    await userEvent.click(screen.getByRole('button'))
    await userEvent.click(screen.getByRole('option', { name: 'b' }))
    expect(onClick).toHaveBeenCalledWith('b')
  })

  it('maps record keys to labels and values', async () => {
    const onClick = vi.fn()
    render(<Select options={{ Small: 1, Large: 2 }} selectedOption={1} onClick={onClick} />)
    await userEvent.click(screen.getByRole('button', { name: '1' }))
    await userEvent.click(screen.getByRole('option', { name: 'Large' }))
    expect(onClick).toHaveBeenCalledWith(2)
  })

  function openWithTriggerAt(rect: { left: number, top: number, bottom: number }) {
    render(<Select options={['a', 'b']} selectedOption="a" onClick={() => {}} />)
    const trigger = screen.getByRole('button')
    vi.spyOn(trigger, 'getBoundingClientRect').mockReturnValue(rect as DOMRect)
    fireEvent.click(trigger)
    return screen.getAllByRole('option')[0].parentElement
  }

  it('opens below the trigger, capped to the space below', () => {
    window.innerHeight = 768
    const dropdown = openWithTriggerAt({ left: 40, top: 100, bottom: 130 })
    expect(dropdown).toHaveStyle({ left: '40px', top: '130px', maxHeight: `${768 - 130 - 8}px` })
  })

  it('opens above the trigger when there is not enough room below', () => {
    window.innerHeight = 768
    const dropdown = openWithTriggerAt({ left: 40, top: 700, bottom: 730 })
    expect(dropdown).toHaveStyle({ bottom: `${768 - 700}px`, maxHeight: `${700 - 8}px` })
  })

  it('closes when the page scrolls, but not when the list itself scrolls', () => {
    const dropdown = openWithTriggerAt({ left: 0, top: 0, bottom: 30 })!
    fireEvent.scroll(dropdown)
    expect(screen.getAllByRole('option')).toHaveLength(2)

    fireEvent.scroll(window)
    expect(screen.queryByRole('option')).not.toBeInTheDocument()
  })

  it('closes after the animation when the backdrop is clicked', async () => {
    vi.useFakeTimers()
    try {
      render(<Select options={['a', 'b']} selectedOption="a" onClick={() => {}} />)
      fireEvent.click(screen.getByRole('button'))
      expect(screen.getAllByRole('option')).toHaveLength(2)

      fireEvent.click(screen.getByRole('presentation'))
      expect(screen.getAllByRole('option')).toHaveLength(2)
      act(() => {
        vi.advanceTimersByTime(300)
      })
      expect(screen.queryByRole('option')).not.toBeInTheDocument()
    } finally {
      vi.useRealTimers()
    }
  })
})
