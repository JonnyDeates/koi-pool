import { describe, expect, it, vi } from 'vitest'
import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {
  FloatingLabel,
  FloatingLabelInput,
  FloatingLabelInputWithButton,
  Input,
  SpacedLabel,
  SpacedLabelInput,
} from '../lib/main'

describe('Input', () => {
  it('renders without an error message by default', () => {
    render(<Input placeholder="Name" />)
    const input = screen.getByPlaceholderText('Name')
    expect(input).toHaveClass('Input')
    expect(input).not.toHaveClass('InputError')
  })

  it('shows the error message and error styling', () => {
    render(<Input placeholder="Name" error="Required" />)
    expect(screen.getByText('Required')).toHaveClass('Error')
    expect(screen.getByPlaceholderText('Name')).toHaveClass('InputError')
  })

  it('applies width and height as inline styles', () => {
    render(<Input placeholder="Name" width="200px" height="40px" />)
    expect(screen.getByPlaceholderText('Name')).toHaveStyle({ width: '200px', height: '40px' })
  })
})

describe('SpacedLabel / SpacedLabelInput', () => {
  it('renders the label next to its children', () => {
    render(<SpacedLabel label="Email"><span>child</span></SpacedLabel>)
    expect(screen.getByText('Email').tagName).toBe('LABEL')
    expect(screen.getByText('child')).toBeInTheDocument()
  })

  it('renders an input with a 150px default width', () => {
    render(<SpacedLabelInput label="Email" placeholder="you@example.com" />)
    expect(screen.getByText('Email')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('you@example.com')).toHaveStyle({ width: '150px' })
  })
})

describe('FloatingLabel', () => {
  it('floats by default and can be grounded', () => {
    const { rerender } = render(<FloatingLabel>Name</FloatingLabel>)
    expect(screen.getByText('Name')).toHaveClass('FloatingLabelFloat')
    rerender(<FloatingLabel isFloating={false}>Name</FloatingLabel>)
    expect(screen.getByText('Name')).not.toHaveClass('FloatingLabelFloat')
  })
})

describe('FloatingLabelInput', () => {
  it('floats the label on focus and drops it on blur when empty', async () => {
    const onFocus = vi.fn()
    const onBlur = vi.fn()
    render(<FloatingLabelInput label="Name" onFocus={onFocus} onBlur={onBlur} />)
    const label = screen.getByText('Name')
    expect(label).not.toHaveClass('FloatingLabelFloat')

    await userEvent.click(screen.getByRole('textbox'))
    expect(label).toHaveClass('FloatingLabelFloat')
    expect(onFocus).toHaveBeenCalledOnce()

    await userEvent.tab()
    expect(label).not.toHaveClass('FloatingLabelFloat')
    expect(onBlur).toHaveBeenCalledOnce()
  })

  it('starts floating and stays floating when it has a value', async () => {
    render(<FloatingLabelInput label="Name" value="Koi" onChange={() => {}} />)
    const label = screen.getByText('Name')
    expect(label).toHaveClass('FloatingLabelFloat')
    await userEvent.click(screen.getByRole('textbox'))
    await userEvent.tab()
    expect(label).toHaveClass('FloatingLabelFloat')
  })
})

describe('FloatingLabelInputWithButton', () => {
  function Controlled({ onClick }: { onClick: () => void }) {
    const [value, setValue] = useState('')
    return <FloatingLabelInputWithButton label="Add item" value={value}
                                         onChange={(e) => setValue(e.target.value)} onClick={onClick} />
  }

  it('disables the button until there is a value', async () => {
    const onClick = vi.fn()
    render(<Controlled onClick={onClick} />)
    const button = screen.getByRole('button', { name: '+' })
    expect(button).toBeDisabled()
    expect(button).toHaveClass('disabled')

    await userEvent.type(screen.getByRole('textbox'), 'Fish')
    expect(button).toBeEnabled()
    expect(button).toHaveClass('accept')

    await userEvent.click(button)
    expect(onClick).toHaveBeenCalledOnce()
  })
})
