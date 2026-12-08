import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { KoiFooter } from '../lib/main'

describe('KoiFooter', () => {
  it('shows the links and copyright, with decorative waves', () => {
    const { container } = render(<KoiFooter copyright="© 2026 Koi" links={[{ label: 'Terms', href: '/terms' }, { label: 'Privacy', href: '/privacy' }]} />)
    expect(screen.getByRole('navigation', { name: 'Footer' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Terms' })).toHaveAttribute('href', '/terms')
    expect(screen.getByText('© 2026 Koi')).toBeInTheDocument()
    expect(container.querySelectorAll('svg path')).toHaveLength(4)
    expect(container.querySelector('[aria-hidden="true"]')).toContainElement(container.querySelector('svg'))
  })

  it('lets the app draw its own links (e.g. router links)', () => {
    render(<KoiFooter copyright="©" links={[{ label: 'Home', href: '/' }]}
                      renderLink={(link, className) => <button className={className}>{link.label}</button>} />)
    expect(screen.getByRole('button', { name: 'Home' })).toBeInTheDocument()
  })
})
