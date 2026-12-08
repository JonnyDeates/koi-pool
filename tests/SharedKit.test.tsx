import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { act, fireEvent, render, screen } from '@testing-library/react'
import {
  DeleteAccountSection, FilterMenu, FolderCard, FolderTabs, Icon, KOI_ICONS, KOI_LOGOS, KoiBrand,
  LegalDialog, LegalDocument, LegalPage, PasswordToggle
} from '../lib/main'

const DOC: LegalDocument = { title: 'Terms & Conditions', intro: 'Intro text.', sections: [{ title: 'Your account', body: ['One.', ['a', 'b']] }] }
const PRIV: LegalDocument = { title: 'Privacy Policy', intro: 'Privacy intro.', sections: [{ title: 'What we store', body: ['Two.'] }] }

describe('Icon', () => {
  it('draws a named icon in the text colour, decorative unless labelled', () => {
    const { container, rerender } = render(<Icon name="pencil" />)
    const svg = container.querySelector('svg')!
    expect(svg).toHaveAttribute('stroke', 'currentColor')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg.querySelector('path')).toHaveAttribute('d', KOI_ICONS.pencil.match(/d="([^"]+)"/)![1])
    rerender(<Icon name="logout" label="Log out" />)
    expect(screen.getByRole('img', { name: 'Log out' })).toBeInTheDocument()
  })

  it('has the shared icons', () => {
    for (const name of ['today', 'logout', 'trash', 'checkAll', 'copy', 'archive', 'star', 'starFilled', 'gear', 'play', 'pause'] as const)
      expect(KOI_ICONS[name]).toContain('<')
  })
})

describe('KoiBrand', () => {
  it('shows a koi logo and the name, optionally as a link', () => {
    const { container, rerender } = render(<KoiBrand logo="koiTimer" name="Koi Timer" as="h1" />)
    expect(screen.getByRole('heading', { name: 'Koi Timer' })).toBeInTheDocument()
    expect(container.querySelector('img')).toHaveAttribute('src', KOI_LOGOS.koiTimer)
    rerender(<KoiBrand logo="koiCoin" name="Koi Coin" href="/" />)
    expect(screen.getByRole('link', { name: 'Koi Coin' })).toHaveAttribute('href', '/')
  })
})

describe('FolderTabs', () => {
  it('switches tabs with clicks and arrow keys', () => {
    function Demo() {
      const [tab, setTab] = useState('loop')
      return <FolderCard label="Timer mode" current={tab} onSelect={setTab}
                         tabs={[{ key: 'loop', label: 'Loop' }, { key: 'pomodoro', label: 'Pomodoro' }]}>Body</FolderCard>
    }
    render(<Demo />)
    expect(screen.getByRole('tab', { name: 'Loop' })).toHaveAttribute('aria-selected', 'true')
    fireEvent.click(screen.getByRole('tab', { name: 'Pomodoro' }))
    expect(screen.getByRole('tab', { name: 'Pomodoro' })).toHaveAttribute('aria-selected', 'true')
    fireEvent.keyDown(screen.getByRole('tab', { name: 'Pomodoro' }), { key: 'ArrowRight' })
    expect(screen.getByRole('tab', { name: 'Loop' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByText('Body')).toBeInTheDocument()
  })

  it('shows link tabs as navigation, the open one marked current', () => {
    render(<FolderTabs label="Plan pages" current="plan"
                       tabs={[{ key: 'plan', label: 'Plan', href: '/plan' }, { key: 'budget', label: 'Budget', href: '/budget' }]} />)
    expect(screen.getByRole('navigation', { name: 'Plan pages' })).toBeInTheDocument()
    expect(screen.getByText('Plan')).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Budget' })).toHaveAttribute('href', '/budget')
  })
})

describe('Legal', () => {
  it('the dialog shows both documents as tabs; I agree and Decline report back', () => {
    const accept = vi.fn(), decline = vi.fn()
    render(<LegalDialog open terms={DOC} privacy={PRIV} updated="December 7, 2026" onAccept={accept} onDecline={decline} />)
    expect(screen.getByText('Last updated December 7, 2026')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('tab', { name: 'Privacy Policy' }))
    expect(screen.getByText('Privacy intro.')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'I agree' }))
    expect(accept).toHaveBeenCalledOnce()
    fireEvent.click(screen.getByRole('button', { name: 'Decline' }))
    expect(decline).toHaveBeenCalled()
  })

  it('the page shows the document with its brand and footer', () => {
    render(<LegalPage document={DOC} brand={<span>Brand</span>} footer="See also" pageTitle="Terms | Koi" />)
    expect(screen.getByRole('heading', { level: 1, name: 'Terms & Conditions' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Your account' })).toBeInTheDocument()
    expect(document.title).toBe('Terms | Koi')
  })
})

describe('PasswordToggle', () => {
  it('is a named button that reports its state', () => {
    const onToggle = vi.fn()
    const { rerender } = render(<PasswordToggle shown={false} onToggle={onToggle} />)
    fireEvent.click(screen.getByRole('button', { name: 'Show password' }))
    expect(onToggle).toHaveBeenCalled()
    rerender(<PasswordToggle shown onToggle={onToggle} />)
    expect(screen.getByRole('button', { name: 'Hide password' })).toHaveAttribute('aria-pressed', 'true')
  })
})

describe('DeleteAccountSection', () => {
  it('deletes only after the right email is typed', async () => {
    const onDelete = vi.fn()
    render(<DeleteAccountSection email="me@koi.dev" onDelete={onDelete} description="your goals" />)
    expect(screen.getByText(/everything in it: your goals/)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Delete account…' }))
    const input = screen.getByLabelText('Email')
    fireEvent.change(input, { target: { value: 'wrong@koi.dev' } })
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Delete my account' })) })
    expect(screen.getByRole('alert')).toHaveTextContent("doesn't match")
    expect(onDelete).not.toHaveBeenCalled()
    fireEvent.change(input, { target: { value: 'ME@koi.dev' } })
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Delete my account' })) })
    expect(onDelete).toHaveBeenCalledOnce()
  })
})

describe('FilterMenu', () => {
  it('opens a list of checkboxes and names what is filtered', () => {
    const onToggle = vi.fn()
    render(<FilterMenu summary={['Hiding completed']} onToggle={onToggle}
                       options={[{ key: 'completed', label: 'Show Completed', checked: false }]} />)
    const button = screen.getByRole('button', { name: /Filters: Hiding completed/ })
    fireEvent.click(button)
    fireEvent.click(screen.getByRole('checkbox', { name: 'Show Completed' }))
    expect(onToggle).toHaveBeenCalledWith('completed')
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('checkbox')).toBeNull()
  })
})

describe('FolderTabs as a label', () => {
  it('a lone title tab is not a navigation landmark and can hold a heading', () => {
    render(<FolderTabs label="To-do list" current="todo" tabs={[{ key: 'todo', label: <h2>To-do list</h2> }]} />)
    expect(screen.queryByRole('navigation')).toBeNull()
    expect(screen.getByRole('heading', { level: 2, name: 'To-do list' }).parentElement?.tagName).toBe('DIV')
  })
})
