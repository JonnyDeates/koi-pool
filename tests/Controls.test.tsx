import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Chip, InlineEdit, SearchInput, SegmentedControl, SortButton, Switch, tabId, tabPanelId, Tabs } from '../lib/main'

describe('Switch', () => {
  it('is a switch that reports the new state', async () => {
    const onChange = vi.fn()
    render(<Switch checked={false} onChange={onChange} ariaLabel="Swimming koi" />)
    const toggle = screen.getByRole('switch', { name: 'Swimming koi' })
    expect(toggle).toHaveAttribute('aria-checked', 'false')
    expect(toggle).toHaveTextContent('Off')
    await userEvent.click(toggle)
    expect(onChange).toHaveBeenCalledWith(true)
  })

  it('can carry its own visible label', () => {
    render(<Switch checked onChange={() => {}} label="Dark mode" />)
    expect(screen.getByRole('switch', { name: /Dark mode/ })).toHaveTextContent('On')
  })
})

describe('InlineEdit', () => {
  it('edits and saves with Enter or the button', async () => {
    const onChange = vi.fn(), onSave = vi.fn()
    render(<InlineEdit label="Goal name" value="Run" onChange={onChange} onSave={onSave} />)
    const field = screen.getByRole('textbox', { name: 'Goal name' })
    fireEvent.change(field, { target: { value: 'Run a 5k' } })
    expect(onChange).toHaveBeenCalledWith('Run a 5k')
    fireEvent.keyDown(field, { key: 'Enter' })
    await userEvent.click(screen.getByRole('button', { name: 'Save goal name' }))
    expect(onSave).toHaveBeenCalledTimes(2)
  })
})

describe('SegmentedControl', () => {
  function Demo() {
    const [value, setValue] = useState<'bars' | 'donut' | 'table'>('bars')
    return <SegmentedControl label="View" value={value} onChange={setValue}
                             options={[{ value: 'bars', label: 'Bars' }, { value: 'donut', label: 'Donut' }, { value: 'table', label: 'Table' }]} />
  }
  it('picks one option, by click or arrow keys', async () => {
    render(<Demo />)
    expect(screen.getByRole('radio', { name: 'Bars' })).toHaveAttribute('aria-checked', 'true')
    await userEvent.click(screen.getByRole('radio', { name: 'Donut' }))
    expect(screen.getByRole('radio', { name: 'Donut' })).toHaveAttribute('aria-checked', 'true')
    fireEvent.keyDown(screen.getByRole('radio', { name: 'Donut' }), { key: 'ArrowRight' })
    expect(screen.getByRole('radio', { name: 'Table' })).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByRole('radio', { name: 'Table' })).toHaveFocus()
    fireEvent.keyDown(screen.getByRole('radio', { name: 'Table' }), { key: 'ArrowRight' })
    expect(screen.getByRole('radio', { name: 'Bars' })).toHaveAttribute('aria-checked', 'true') // wraps
  })
})

describe('Tabs', () => {
  function Demo() {
    const [tab, setTab] = useState<'terms' | 'privacy'>('terms')
    return <>
      <Tabs label="Documents" idPrefix="legal" value={tab} onChange={setTab}
            tabs={[{ id: 'terms', label: 'Terms' }, { id: 'privacy', label: 'Privacy' }]} />
      <div role="tabpanel" id={tabPanelId('legal')} aria-labelledby={tabId('legal', tab)}>{tab} text</div>
    </>
  }
  it('switches panels and labels the panel with the selected tab', async () => {
    render(<Demo />)
    expect(screen.getByRole('tabpanel', { name: 'Terms' })).toHaveTextContent('terms text')
    await userEvent.click(screen.getByRole('tab', { name: 'Privacy' }))
    expect(screen.getByRole('tab', { name: 'Privacy' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel', { name: 'Privacy' })).toHaveTextContent('privacy text')
    fireEvent.keyDown(screen.getByRole('tab', { name: 'Privacy' }), { key: 'ArrowLeft' })
    expect(screen.getByRole('tab', { name: 'Terms' })).toHaveFocus()
  })
})

describe('Chip, SearchInput and SortButton', () => {
  it('chip is a pressable pill', async () => {
    const onClick = vi.fn()
    render(<Chip selected onClick={onClick}>Nov 2 · $1,200</Chip>)
    const chip = screen.getByRole('button', { name: 'Nov 2 · $1,200' })
    expect(chip).toHaveAttribute('aria-pressed', 'true')
    expect(chip).toHaveClass('Chip', 'Selected')
    await userEvent.click(chip)
    expect(onClick).toHaveBeenCalled()
  })

  it('search box is labelled and reports text', () => {
    const onChange = vi.fn()
    render(<SearchInput label="Search goals" value="" onChange={onChange} />)
    fireEvent.change(screen.getByRole('searchbox', { name: 'Search goals' }), { target: { value: 'tax' } })
    expect(onChange).toHaveBeenCalledWith('tax')
  })

  it('sort button shows its direction when active', () => {
    const { rerender } = render(<SortButton>Date</SortButton>)
    expect(screen.getByRole('button')).toHaveTextContent('Date↕')
    rerender(<SortButton active direction="desc">Date</SortButton>)
    expect(screen.getByRole('button')).toHaveTextContent('Date▼')
    expect(screen.getByRole('button')).toHaveClass('Active')
  })
})
