import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CalendarHeatmap, ColumnChart, DonutChart, niceTicks, ProgressBar, ProgressRing, SegmentedBar } from '../lib/main'

// jsdom has no layout: give elements a width so the charts draw
vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ width: 800, height: 300, top: 0, left: 0, right: 800, bottom: 300, x: 0, y: 0, toJSON: () => ({}) } as DOMRect)
const money = (v: number) => `$${v.toLocaleString()}`

describe('DonutChart', () => {
  it('summarises the slices for screen readers and selects one', async () => {
    const onSelect = vi.fn()
    render(<DonutChart label="Spending" centerValue="$2,000" centerLabel="spent" formatValue={money} slices={[
      { key: 'housing', label: 'Housing', value: 1500, color: 'red', onSelect },
      { key: 'food', label: 'Food', value: 500, color: 'blue', note: 'Groceries, dining' },
      { key: 'none', label: 'Nothing', value: 0, color: 'green' }
    ]} />)
    expect(screen.getByRole('group', { name: 'Spending: Housing $1,500, 75%; Food $500, 25%' })).toBeInTheDocument()
    expect(screen.getByText('Groceries, dining')).toBeInTheDocument()
    expect(screen.queryByText('Nothing')).toBeNull()
    await userEvent.click(screen.getByRole('button', { name: /^Housing: \$1,500, 75%/ }))
    expect(onSelect).toHaveBeenCalled()
  })
})

describe('ColumnChart', () => {
  it('draws a group per category with its series, dims the rest and selects', async () => {
    const onSelect = vi.fn()
    render(<ColumnChart label="By month" formatValue={money} onSelect={onSelect} highlighted={key => key === 'feb'}
                        groups={[{ key: 'jan', label: 'January' }, { key: 'feb', label: 'February' }, { key: 'mar', label: 'March', empty: true }]}
                        series={[{ key: 'spent', label: 'Spent', color: 'orange', values: [100, 250, 0] },
                          { key: 'in', label: 'Money in', color: 'grey', values: [300, 300, 0] }]} />)
    expect(screen.getByText('Money in')).toBeInTheDocument() // legend
    const feb = screen.getByRole('button', { name: 'February: Spent $250, Money in $300' })
    expect(feb).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: /January/ })).toHaveClass('Dimmed')
    expect(screen.getByRole('button', { name: 'March: no data' })).toBeInTheDocument()
    await userEvent.click(feb)
    expect(onSelect).toHaveBeenCalledWith('feb')
  })

  it('picks clean axis steps', () => {
    expect(niceTicks(2050)).toEqual({ top: 3000, ticks: [0, 1000, 2000, 3000] })
  })
})

describe('CalendarHeatmap', () => {
  it('lists the biggest days as buttons that select a day', async () => {
    const onSelect = vi.fn()
    const days = Array.from({ length: 14 }, (_, i) => ({ date: `2026-11-${String(i + 1).padStart(2, '0')}`, value: i === 3 ? 900 : i % 2 ? 20 : 0 }))
    render(<CalendarHeatmap label="Daily spending" days={days} onSelect={onSelect} selected="2026-11-04" formatValue={money} locale="en-US" />)
    expect(screen.getByRole('img', { name: 'Daily spending' })).toBeInTheDocument()
    const biggest = screen.getByRole('button', { name: 'Nov 4 · $900' })
    expect(biggest).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(biggest)
    expect(onSelect).toHaveBeenCalledWith('2026-11-04')
  })
})

describe('ProgressRing, SegmentedBar and ProgressBar', () => {
  it('ring reports progress and shows its content', () => {
    render(<ProgressRing value={18} max={25} label="Time left"><b>18:04</b></ProgressRing>)
    expect(screen.getByRole('progressbar', { name: 'Time left' })).toHaveAttribute('aria-valuenow', '18')
    expect(screen.getByText('18:04')).toBeInTheDocument()
  })

  it('bar segments are buttons when clickable, with the current one marked', async () => {
    const onSegmentClick = vi.fn()
    render(<SegmentedBar label="Steps" current={1} onSegmentClick={onSegmentClick}
                         segments={[{ value: 25, color: 'orange', label: 'Focus' }, { value: 5, color: 'teal', label: 'Break' }]} />)
    const step = screen.getByRole('button', { name: 'Go to 2: Break' })
    expect(step).toHaveAttribute('aria-current', 'step')
    await userEvent.click(step)
    expect(onSegmentClick).toHaveBeenCalledWith(1)
  })

  it('progress bar clamps to 100%', () => {
    render(<ProgressBar label="Needs" value={1600} max={1500} tone="over" />)
    expect(screen.getByRole('progressbar', { name: 'Needs' })).toHaveAttribute('aria-valuenow', '100')
  })
})
