import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button, CheckedButton, CloseButton, IconButton, LabeledIconButton } from '../lib/main'

describe('Button', () => {
  it('renders children and applies the standard variant by default', () => {
    render(<Button>Save</Button>)
    const button = screen.getByRole('button', { name: 'Save' })
    expect(button).toHaveClass('Button', 'standard')
    expect(button).not.toHaveClass('active')
  })

  it('applies the given variant, active state and custom className', () => {
    render(<Button variant="accept" isActive className="extra">Go</Button>)
    expect(screen.getByRole('button')).toHaveClass('accept', 'active', 'extra')
  })

  it('uses the disabled variant and blocks clicks when disabled', async () => {
    const onClick = vi.fn()
    render(<Button variant="accept" disabled onClick={onClick}>Go</Button>)
    const button = screen.getByRole('button')
    expect(button).toBeDisabled()
    expect(button).toHaveClass('disabled')
    expect(button).not.toHaveClass('accept')
    await userEvent.click(button)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('calls onClick when clicked', async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Go</Button>)
    await userEvent.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledOnce()
  })
})

describe('CheckedButton', () => {
  it('shows the unchecked icon when inactive', () => {
    render(<CheckedButton>Option</CheckedButton>)
    expect(screen.getByRole('img', { name: 'Unchecked' })).toBeInTheDocument()
    expect(screen.getByRole('button')).not.toHaveClass('Checked')
  })

  it('shows the checked icon when active', () => {
    render(<CheckedButton isActive>Option</CheckedButton>)
    expect(screen.getByRole('img', { name: 'Checked' })).toBeInTheDocument()
    expect(screen.getByRole('button')).toHaveClass('active', 'Checked')
  })

  it('draws the icon inline in the text colour, so it follows the theme', () => {
    render(<CheckedButton isActive />)
    const icon = screen.getByRole('img', { name: 'Checked' })
    expect(icon.tagName.toLowerCase()).toBe('svg')
    expect(icon.querySelector('path')).toHaveAttribute('fill', 'currentColor')
    expect(icon.parentElement).toHaveClass('Checkbox', 'CheckboxChecked')
  })

  it('uses the icon-only layout when there is no label', () => {
    const { rerender } = render(<CheckedButton />)
    expect(screen.getByRole('button')).toHaveClass('IconOnly')
    rerender(<CheckedButton>Label</CheckedButton>)
    expect(screen.getByRole('button')).not.toHaveClass('IconOnly')
  })
})

describe('CloseButton', () => {
  it('renders an X and forwards clicks', async () => {
    const onClick = vi.fn()
    render(<CloseButton onClick={onClick} className="mine" />)
    const button = screen.getByRole('button', { name: 'X' })
    expect(button).toHaveClass('CloseButton', 'mine')
    await userEvent.click(button)
    expect(onClick).toHaveBeenCalledOnce()
  })
})

describe('IconButton', () => {
  it('renders the image with its alt text', () => {
    render(<IconButton src="/icon.svg" alt="Settings" variant="caution" />)
    expect(screen.getByAltText('Settings')).toHaveAttribute('src', '/icon.svg')
    expect(screen.getByRole('button')).toHaveClass('caution')
  })

  it('switches to the disabled variant when disabled', () => {
    render(<IconButton src="/icon.svg" alt="Settings" variant="caution" disabled />)
    expect(screen.getByRole('button')).toHaveClass('disabled')
  })
})

describe('LabeledIconButton', () => {
  it('renders the label and falls back to it for alt text', () => {
    render(<LabeledIconButton src="/icon.svg" label="Delete" />)
    expect(screen.getByText('Delete')).toBeInTheDocument()
    expect(screen.getByAltText('Delete')).toBeInTheDocument()
  })

  it('prefers an explicit alt', () => {
    render(<LabeledIconButton src="/icon.svg" label="Delete" alt="Trash can" />)
    expect(screen.getByAltText('Trash can')).toBeInTheDocument()
  })
})
