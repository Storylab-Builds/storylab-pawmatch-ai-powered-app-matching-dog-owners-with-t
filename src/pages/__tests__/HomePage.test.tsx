import React from 'react'
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import HomePage from '../HomePage'

// Helper to strip framer-motion props and render a plain HTML element
function createMotionProxy() {
  const motionProps = new Set([
    'initial', 'animate', 'exit', 'whileHover', 'whileTap', 'whileInView',
    'whileFocus', 'whileDrag', 'viewport', 'variants', 'custom', 'transition',
    'layout', 'layoutId', 'onAnimationStart', 'onAnimationComplete',
  ])
  return new Proxy({} as Record<string, React.ComponentType<Record<string, unknown>>>, {
    get(_target, tag: string) {
      const Component = React.forwardRef<HTMLElement, Record<string, unknown>>(
        ({ children, ...props }, ref) => {
          const filtered: Record<string, unknown> = {}
          for (const [key, val] of Object.entries(props)) {
            if (!motionProps.has(key)) filtered[key] = val
          }
          return React.createElement(tag, { ...filtered, ref }, children as React.ReactNode)
        }
      )
      Component.displayName = `motion.${tag}`
      return Component
    },
  })
}

// Mock framer-motion to avoid animation timing issues in tests
vi.mock('framer-motion', () => ({
  motion: createMotionProxy(),
  AnimatePresence: ({ children }: React.PropsWithChildren) => <>{children}</>,
}))

function renderWithRouter() {
  return render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>
  )
}

describe('HomePage', () => {
  it('renders the hero heading', () => {
    renderWithRouter()
    expect(
      screen.getByText(/your dog is not like every dog/i)
    ).toBeInTheDocument()
  })

  it('renders the "Find Your Match" CTA button', () => {
    renderWithRouter()
    const ctaButtons = screen.getAllByText(/find your match/i)
    expect(ctaButtons.length).toBeGreaterThanOrEqual(1)
  })

  it('renders the testimonials section heading', () => {
    renderWithRouter()
    expect(screen.getByText(/loved by dog owners/i)).toBeInTheDocument()
  })

  it('renders all three testimonials', () => {
    renderWithRouter()
    expect(screen.getByText(/Sarah M\./)).toBeInTheDocument()
    expect(screen.getByText(/James T\./)).toBeInTheDocument()
    expect(screen.getByText(/Priya K\./)).toBeInTheDocument()
  })

  it('renders the "How PawMatch Works" section', () => {
    renderWithRouter()
    expect(screen.getByText(/how pawmatch works/i)).toBeInTheDocument()
  })

  it('renders the stats section', () => {
    renderWithRouter()
    expect(screen.getByText('10,000+')).toBeInTheDocument()
    expect(screen.getByText('4.9')).toBeInTheDocument()
    expect(screen.getByText('500+')).toBeInTheDocument()
  })
})
