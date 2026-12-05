import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { GenericAcceptanceModal, GenericModal, GenericModalBase, GenericModalWithTabs } from '../lib/main'

describe('GenericModalBase', () => {
  it('renders nothing when closed', () => {
    render(<GenericModalBase isOpen={false} handleClose={() => {}}>Body</GenericModalBase>)
    expect(screen.queryByText('Body')).not.toBeInTheDocument()
  })

  it('portals into document.body and locks scrolling while open', () => {
    const { container, unmount } = render(
      <GenericModalBase isOpen handleClose={() => {}}>Body</GenericModalBase>,
    )
    const body = screen.getByText('Body')
    expect(container).not.toContainElement(body)
    expect(document.body).toContainElement(body)
    expect(document.documentElement.style.overflow).toBe('hidden')

    unmount()
    expect(document.documentElement.style.overflow).toBe('')
  })

  it('restores the page overflow it found when it closes', () => {
    document.documentElement.style.overflow = 'scroll'
    const { rerender } = render(<GenericModalBase isOpen handleClose={() => {}}>Body</GenericModalBase>)
    expect(document.documentElement.style.overflow).toBe('hidden')

    rerender(<GenericModalBase isOpen={false} handleClose={() => {}}>Body</GenericModalBase>)
    expect(document.documentElement.style.overflow).toBe('scroll')
    document.documentElement.style.overflow = ''
  })

  it('closes from the close button and the backdrop', async () => {
    const handleClose = vi.fn()
    render(<GenericModalBase isOpen handleClose={handleClose}>Body</GenericModalBase>)
    await userEvent.click(screen.getByRole('button', { name: 'X' }))
    await userEvent.click(screen.getByRole('presentation'))
    expect(handleClose).toHaveBeenCalledTimes(2)
  })
})

describe('GenericModal', () => {
  it('wraps a string title in a heading', () => {
    render(<GenericModal isOpen handleClose={() => {}} title="Hello">Body</GenericModal>)
    expect(screen.getByRole('heading', { name: 'Hello' })).toBeInTheDocument()
  })

  it('renders a custom title node as-is', () => {
    render(<GenericModal isOpen handleClose={() => {}} title={<em>Custom</em>}>Body</GenericModal>)
    expect(screen.queryByRole('heading')).not.toBeInTheDocument()
    expect(screen.getByText('Custom').tagName).toBe('EM')
  })

  it('renders action buttons only when provided', () => {
    const { rerender } = render(<GenericModal isOpen handleClose={() => {}}>Body</GenericModal>)
    expect(document.querySelector('.ModalActionGroup')).toBeNull()
    rerender(
      <GenericModal isOpen handleClose={() => {}} actionButtons={[<button key="a">A</button>]}>Body</GenericModal>,
    )
    expect(document.querySelector('.ModalActionGroup')).toContainElement(screen.getByRole('button', { name: 'A' }))
  })
})

describe('GenericAcceptanceModal', () => {
  it('wires submit and cancel with default labels', async () => {
    const handleClose = vi.fn()
    const handleSubmit = vi.fn()
    render(<GenericAcceptanceModal isOpen handleClose={handleClose} handleSubmit={handleSubmit}>Sure?</GenericAcceptanceModal>)

    const submit = screen.getByRole('button', { name: 'Submit' })
    const cancel = screen.getByRole('button', { name: 'Cancel' })
    expect(submit).toHaveClass('accept')
    expect(cancel).toHaveClass('cancel')

    await userEvent.click(submit)
    expect(handleSubmit).toHaveBeenCalledOnce()
    await userEvent.click(cancel)
    expect(handleClose).toHaveBeenCalledOnce()
  })

  it('swaps button styling when isNegative', () => {
    render(
      <GenericAcceptanceModal isOpen isNegative handleClose={() => {}} handleSubmit={() => {}}
                              submitButtonText="Delete" cancelButtonText="Keep">Sure?</GenericAcceptanceModal>,
    )
    expect(screen.getByRole('button', { name: 'Delete' })).toHaveClass('cancel')
    expect(screen.getByRole('button', { name: 'Keep' })).toHaveClass('accept')
  })
})

describe('GenericModalWithTabs', () => {
  const tabs = [
    { title: 'First', body: 'First body', actionButtons: [<button key="1">One</button>] },
    { title: 'Second', body: 'Second body' },
  ]

  it('shows the first tab and switches on click', async () => {
    render(<GenericModalWithTabs isOpen handleClose={() => {}} tabs={tabs} />)
    expect(screen.getByText('First body')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'One' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'First' })).toHaveClass('TabActive')

    await userEvent.click(screen.getByRole('heading', { name: 'Second' }))
    expect(screen.getByText('Second body')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'One' })).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Second' })).toHaveClass('TabActive')
  })

  it('throws when given no tabs', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<GenericModalWithTabs isOpen handleClose={() => {}} tabs={[]} />)).toThrow(/Not enough tabs/)
    vi.mocked(console.error).mockRestore()
  })
})
