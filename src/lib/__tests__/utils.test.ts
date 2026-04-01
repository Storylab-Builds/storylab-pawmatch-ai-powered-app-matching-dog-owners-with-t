import { describe, it, expect } from 'vitest'
import {
  formatPrice,
  formatPricePerNight,
  formatDate,
  formatDateRange,
  getInitials,
  calculateDistance,
  pluralize,
  calculateNights,
  clamp,
  truncate,
  formatRating,
} from '../utils'

describe('utils', () => {
  // ─── formatPrice ──────────────────────────────────────────────────────

  describe('formatPrice', () => {
    it('formats dollars with two decimals', () => {
      expect(formatPrice(35)).toBe('$35.00')
    })

    it('formats zero', () => {
      expect(formatPrice(0)).toBe('$0.00')
    })

    it('formats fractional dollar amounts', () => {
      expect(formatPrice(9.99)).toBe('$9.99')
    })

    it('formats large amounts correctly', () => {
      expect(formatPrice(1000)).toBe('$1000.00')
    })
  })

  // ─── formatPricePerNight ──────────────────────────────────────────────

  describe('formatPricePerNight', () => {
    it('formats whole dollar amount', () => {
      expect(formatPricePerNight(35)).toBe('$35')
    })

    it('formats zero', () => {
      expect(formatPricePerNight(0)).toBe('$0')
    })
  })

  // ─── getInitials ──────────────────────────────────────────────────────

  describe('getInitials', () => {
    it('returns two-letter initials for a full name', () => {
      expect(getInitials('Sarah Johnson')).toBe('SJ')
    })

    it('returns a single initial for a single name', () => {
      expect(getInitials('Madonna')).toBe('M')
    })

    it('returns only the first two initials for three-word names', () => {
      expect(getInitials('Mary Jane Watson')).toBe('MJ')
    })

    it('uppercases lowercase input', () => {
      expect(getInitials('john doe')).toBe('JD')
    })
  })

  // ─── calculateDistance ────────────────────────────────────────────────

  describe('calculateDistance', () => {
    it('returns 0 for the same coordinates', () => {
      expect(calculateDistance(40.7128, -74.006, 40.7128, -74.006)).toBe(0)
    })

    it('returns a reasonable distance for NYC to LA (~2450 miles)', () => {
      const distance = calculateDistance(40.7128, -74.006, 34.0522, -118.2437)
      expect(distance).toBeGreaterThan(2400)
      expect(distance).toBeLessThan(2500)
    })

    it('returns a short distance for nearby coordinates', () => {
      // Approximately 1 degree latitude ~ 69 miles
      const distance = calculateDistance(40.0, -74.0, 40.01, -74.0)
      expect(distance).toBeGreaterThan(0.5)
      expect(distance).toBeLessThan(1.5)
    })

    it('produces the same result regardless of direction', () => {
      const d1 = calculateDistance(40.0, -74.0, 41.0, -74.0)
      const d2 = calculateDistance(41.0, -74.0, 40.0, -74.0)
      expect(d1).toBeCloseTo(d2, 5)
    })
  })

  // ─── pluralize ────────────────────────────────────────────────────────

  describe('pluralize', () => {
    it('uses plural form for 0 items', () => {
      expect(pluralize(0, 'review')).toBe('0 reviews')
    })

    it('uses singular form for 1 item', () => {
      expect(pluralize(1, 'review')).toBe('1 review')
    })

    it('uses plural form for multiple items', () => {
      expect(pluralize(5, 'review')).toBe('5 reviews')
    })

    it('uses plural form for negative counts', () => {
      expect(pluralize(-1, 'review')).toBe('-1 reviews')
    })
  })

  // ─── calculateNights ─────────────────────────────────────────────────

  describe('calculateNights', () => {
    it('returns 1 for the same date', () => {
      expect(calculateNights('2026-04-15', '2026-04-15')).toBe(1)
    })

    it('returns correct number of nights', () => {
      expect(calculateNights('2026-04-15', '2026-04-18')).toBe(3)
    })
  })

  // ─── clamp ────────────────────────────────────────────────────────────

  describe('clamp', () => {
    it('returns value when within range', () => {
      expect(clamp(5, 0, 10)).toBe(5)
    })

    it('returns min when value is below', () => {
      expect(clamp(-5, 0, 10)).toBe(0)
    })

    it('returns max when value is above', () => {
      expect(clamp(15, 0, 10)).toBe(10)
    })
  })

  // ─── truncate ─────────────────────────────────────────────────────────

  describe('truncate', () => {
    it('returns unchanged text when shorter than max', () => {
      expect(truncate('hello', 10)).toBe('hello')
    })

    it('truncates with ellipsis when text exceeds max', () => {
      expect(truncate('hello world this is long', 10)).toBe('hello w...')
    })

    it('returns unchanged text at exact max length', () => {
      expect(truncate('12345', 5)).toBe('12345')
    })
  })

  // ─── formatRating ─────────────────────────────────────────────────────

  describe('formatRating', () => {
    it('formats to one decimal place', () => {
      expect(formatRating(4.5)).toBe('4.5')
    })

    it('adds trailing zero for whole numbers', () => {
      expect(formatRating(5)).toBe('5.0')
    })
  })
})
