import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import MatchScore from '../MatchScore'

describe('MatchScore', () => {
  it('renders the percentage text correctly', () => {
    render(<MatchScore score={85} />)
    expect(screen.getByText('85%')).toBeInTheDocument()
  })

  it('renders 0% score', () => {
    render(<MatchScore score={0} />)
    expect(screen.getByText('0%')).toBeInTheDocument()
  })

  it('renders 100% score', () => {
    render(<MatchScore score={100} />)
    expect(screen.getByText('100%')).toBeInTheDocument()
  })

  it('uses text-primary class for scores >= 80', () => {
    const { container } = render(<MatchScore score={85} />)
    const span = container.querySelector('span')
    expect(span?.className).toContain('text-primary')
    expect(span?.className).not.toContain('text-accent')
  })

  it('uses text-accent class for scores 60-79', () => {
    const { container } = render(<MatchScore score={70} />)
    const span = container.querySelector('span')
    expect(span?.className).toContain('text-accent')
    expect(span?.className).not.toContain('text-primary')
  })

  it('uses text-text-light class for scores below 60', () => {
    const { container } = render(<MatchScore score={45} />)
    const span = container.querySelector('span')
    expect(span?.className).toContain('text-text-light')
  })

  it('renders two SVG circles (track and progress)', () => {
    const { container } = render(<MatchScore score={50} />)
    const circles = container.querySelectorAll('circle')
    expect(circles.length).toBe(2)
  })

  it('applies custom className', () => {
    const { container } = render(<MatchScore score={50} className="my-custom" />)
    const wrapper = container.firstChild as HTMLElement
    expect(wrapper.className).toContain('my-custom')
  })

  it('uses custom size', () => {
    const { container } = render(<MatchScore score={50} size={100} />)
    const svg = container.querySelector('svg')
    expect(svg?.getAttribute('width')).toBe('100')
    expect(svg?.getAttribute('height')).toBe('100')
  })
})
