import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Button from '../ui/Button'

describe('Button', () => {
  it('renders with the correct text', () => {
    render(<Button>Click Me</Button>)
    expect(screen.getByText('Click Me')).toBeInTheDocument()
  })

  it('applies primary variant classes by default', () => {
    render(<Button>Primary</Button>)
    const button = screen.getByText('Primary')
    expect(button.className).toContain('bg-primary')
    expect(button.className).toContain('text-white')
  })

  it('applies secondary variant classes', () => {
    render(<Button variant="secondary">Secondary</Button>)
    const button = screen.getByText('Secondary')
    expect(button.className).toContain('border')
    expect(button.className).toContain('text-primary')
  })

  it('applies accent variant classes', () => {
    render(<Button variant="accent">Accent</Button>)
    const button = screen.getByText('Accent')
    expect(button.className).toContain('bg-accent')
  })

  it('applies small size classes', () => {
    render(<Button size="sm">Small</Button>)
    const button = screen.getByText('Small')
    expect(button.className).toContain('px-4')
    expect(button.className).toContain('text-sm')
  })

  it('applies large size classes', () => {
    render(<Button size="lg">Large</Button>)
    const button = screen.getByText('Large')
    expect(button.className).toContain('px-8')
    expect(button.className).toContain('text-lg')
  })

  it('handles click events', () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Click</Button>)
    fireEvent.click(screen.getByText('Click'))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('shows disabled state with opacity and cursor classes', () => {
    render(<Button disabled>Disabled</Button>)
    const button = screen.getByText('Disabled')
    expect(button.className).toContain('opacity-50')
    expect(button.className).toContain('cursor-not-allowed')
    expect(button).toBeDisabled()
  })

  it('applies fullWidth class when specified', () => {
    render(<Button fullWidth>Wide</Button>)
    const button = screen.getByText('Wide')
    expect(button.className).toContain('w-full')
  })

  it('applies custom className', () => {
    render(<Button className="my-custom-class">Custom</Button>)
    const button = screen.getByText('Custom')
    expect(button.className).toContain('my-custom-class')
  })
})
