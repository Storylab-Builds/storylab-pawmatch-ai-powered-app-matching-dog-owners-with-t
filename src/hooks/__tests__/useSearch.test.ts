import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useSearch } from '../useSearch'
import type { Dog, Sitter, SearchFilters } from '../../types'

// ── Helpers ──────────────────────────────────────────────────────────────

function makeSitter(overrides?: Partial<Sitter>): Sitter {
  return {
    id: 'sitter-1',
    name: 'Test Sitter',
    bio: 'Great with dogs',
    location: { lat: 40.758, lng: -73.9855, neighborhood: 'Midtown', city: 'NYC' },
    rating: 4.5,
    reviewCount: 20,
    pricePerNight: 50,
    breedExperience: ['Golden Retriever', 'Labrador Retriever'],
    temperamentExperience: ['high-energy', 'friendly'],
    availability: ['2026-04-10'],
    responseRate: 0.9,
    repeatBookingRate: 0.7,
    yearsExperience: 5,
    homeType: 'house',
    hasYard: true,
    otherPets: [],
    ...overrides,
  }
}

function makeDog(overrides?: Partial<Dog>): Dog {
  return {
    id: 'dog-1',
    name: 'Buddy',
    breed: 'Golden Retriever',
    age: 3,
    weight: 65,
    temperament: {
      energyLevel: 'high',
      sociability: 'friendly',
      anxietyLevel: 'none',
      specialNeeds: [],
    },
    preferences: {
      homeType: 'house',
      yardRequired: true,
      otherPetsOk: true,
    },
    ...overrides,
  }
}

const defaultFilters: SearchFilters = { sortBy: 'match' }

const sitters: Sitter[] = [
  makeSitter({ id: 's1', name: 'Alice', pricePerNight: 40, breedExperience: ['Poodle', 'Beagle'] }),
  makeSitter({ id: 's2', name: 'Bob', pricePerNight: 60, breedExperience: ['Golden Retriever', 'Labrador Retriever', 'Husky'] }),
  makeSitter({ id: 's3', name: 'Carol', pricePerNight: 30, breedExperience: ['Chihuahua'] }),
]

// ── Tests ────────────────────────────────────────────────────────────────

describe('useSearch', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('returns all sitters when no filters are applied', () => {
    const { result } = renderHook(() =>
      useSearch(sitters, defaultFilters, null, { debounceMs: 0 })
    )

    act(() => { vi.advanceTimersByTime(10) })

    expect(result.current.results).toHaveLength(3)
    expect(result.current.totalCount).toBe(3)
  })

  it('filters by breed correctly', () => {
    const filters: SearchFilters = { sortBy: 'match', breed: 'Poodle' }

    const { result } = renderHook(() =>
      useSearch(sitters, filters, null, { debounceMs: 0 })
    )

    act(() => { vi.advanceTimersByTime(10) })

    expect(result.current.results).toHaveLength(1)
    expect(result.current.results[0].id).toBe('s1')
  })

  it('sorts by match score (descending) by default', () => {
    const dog = makeDog()

    const { result } = renderHook(() =>
      useSearch(sitters, { sortBy: 'match' }, dog, { debounceMs: 0 })
    )

    act(() => { vi.advanceTimersByTime(10) })

    // Bob has Golden Retriever experience -> highest match score
    const scores = result.current.results.map((s) => s.matchScore ?? 0)
    for (let i = 1; i < scores.length; i++) {
      expect(scores[i - 1]).toBeGreaterThanOrEqual(scores[i])
    }
  })

  it('sorts by price (ascending) when sortBy is price', () => {
    const { result } = renderHook(() =>
      useSearch(sitters, { sortBy: 'price' }, null, { debounceMs: 0 })
    )

    act(() => { vi.advanceTimersByTime(10) })

    const prices = result.current.results.map((s) => s.pricePerNight)
    expect(prices).toEqual([30, 40, 60])
  })

  it('handles empty results when breed filter matches nothing', () => {
    const filters: SearchFilters = { sortBy: 'match', breed: 'Nonexistent Breed' }

    const { result } = renderHook(() =>
      useSearch(sitters, filters, null, { debounceMs: 0 })
    )

    act(() => { vi.advanceTimersByTime(10) })

    expect(result.current.results).toHaveLength(0)
    expect(result.current.totalCount).toBe(0)
  })

  it('handles empty sitter list gracefully', () => {
    const { result } = renderHook(() =>
      useSearch([], defaultFilters, null, { debounceMs: 0 })
    )

    act(() => { vi.advanceTimersByTime(10) })

    expect(result.current.results).toHaveLength(0)
    expect(result.current.totalCount).toBe(0)
  })
})
