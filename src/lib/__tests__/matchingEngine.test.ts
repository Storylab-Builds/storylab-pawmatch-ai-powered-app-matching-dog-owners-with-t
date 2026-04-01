import { describe, it, expect } from 'vitest'
import {
  breedMatch,
  temperamentMatch,
  locationScore,
  homeMatch,
  calculateMatchScore,
} from '../matchingEngine'
import type { Dog, Sitter } from '../../types'

describe('matchingEngine', () => {
  // ─── breedMatch ───────────────────────────────────────────────────────

  describe('breedMatch', () => {
    it('returns 40 for an exact breed match', () => {
      expect(breedMatch('Golden Retriever', ['Golden Retriever', 'Poodle'])).toBe(40)
    })

    it('returns 40 for case-insensitive exact match', () => {
      expect(breedMatch('golden retriever', ['Golden Retriever'])).toBe(40)
    })

    it('returns 25 for a partial word match (shared breed word)', () => {
      // "Labrador Retriever" shares "Retriever" with "Golden Retriever"
      expect(breedMatch('Golden Retriever', ['Labrador Retriever'])).toBe(25)
    })

    it('returns 15 when sitter has 5+ breeds but no match', () => {
      expect(
        breedMatch('Shiba Inu', ['Poodle', 'Beagle', 'Bulldog', 'Boxer', 'Dalmatian']),
      ).toBe(15)
    })

    it('returns 8 when sitter has 2-4 breeds but no match', () => {
      expect(breedMatch('Shiba Inu', ['Poodle', 'Beagle'])).toBe(8)
    })

    it('returns 0 when sitter has no relevant experience', () => {
      expect(breedMatch('Shiba Inu', [])).toBe(0)
    })

    it('returns 0 for a single unrelated breed', () => {
      expect(breedMatch('Shiba Inu', ['Poodle'])).toBe(0)
    })
  })

  // ─── temperamentMatch ─────────────────────────────────────────────────

  describe('temperamentMatch', () => {
    it('scores higher when sitter has matching high-energy experience', () => {
      const dogTemp: Dog['temperament'] = {
        energyLevel: 'high',
        sociability: 'friendly',
        anxietyLevel: 'none',
        specialNeeds: [],
      }
      const highEnergyScore = temperamentMatch(dogTemp, ['high-energy', 'social'])
      const noMatchScore = temperamentMatch(dogTemp, [])
      expect(highEnergyScore).toBeGreaterThan(noMatchScore)
    })

    it('returns a value capped at 30', () => {
      const dogTemp: Dog['temperament'] = {
        energyLevel: 'high',
        sociability: 'very-friendly',
        anxietyLevel: 'moderate',
        specialNeeds: ['medication'],
      }
      const score = temperamentMatch(dogTemp, [
        'high-energy',
        'social',
        'playful',
        'anxious',
        'special',
      ])
      expect(score).toBeLessThanOrEqual(30)
    })

    it('gives anxiety bonus when sitter handles anxious dogs', () => {
      const anxiousDog: Dog['temperament'] = {
        energyLevel: 'low',
        sociability: 'shy',
        anxietyLevel: 'moderate',
        specialNeeds: [],
      }
      const withAnxietyExp = temperamentMatch(anxiousDog, ['anxious', 'shy'])
      const withoutAnxietyExp = temperamentMatch(anxiousDog, [])
      expect(withAnxietyExp).toBeGreaterThan(withoutAnxietyExp)
    })

    it('gives base anxiety points when dog has no anxiety', () => {
      const calmDog: Dog['temperament'] = {
        energyLevel: 'low',
        sociability: 'friendly',
        anxietyLevel: 'none',
        specialNeeds: [],
      }
      // Even with empty experience, dog with no anxiety gets 4 base points
      const score = temperamentMatch(calmDog, [])
      expect(score).toBeGreaterThanOrEqual(4)
    })

    it('rewards special needs experience when dog has special needs', () => {
      const specialDog: Dog['temperament'] = {
        energyLevel: 'medium',
        sociability: 'friendly',
        anxietyLevel: 'none',
        specialNeeds: ['medication'],
      }
      const withSpecialExp = temperamentMatch(specialDog, ['special'])
      const withoutSpecialExp = temperamentMatch(specialDog, [])
      expect(withSpecialExp).toBeGreaterThan(withoutSpecialExp)
    })
  })

  // ─── locationScore ────────────────────────────────────────────────────

  describe('locationScore', () => {
    it('returns 20 for distances within 1 mile', () => {
      expect(locationScore(0.5)).toBe(20)
      expect(locationScore(1)).toBe(20)
    })

    it('returns 17 for distances 1-3 miles', () => {
      expect(locationScore(2)).toBe(17)
    })

    it('returns 14 for distances 3-5 miles', () => {
      expect(locationScore(4)).toBe(14)
    })

    it('returns 10 for distances 5-10 miles', () => {
      expect(locationScore(7)).toBe(10)
    })

    it('returns 7 for distances 10-15 miles', () => {
      expect(locationScore(12)).toBe(7)
    })

    it('returns 4 for distances 15-25 miles', () => {
      expect(locationScore(20)).toBe(4)
    })

    it('returns 1 for distances over 25 miles', () => {
      expect(locationScore(50)).toBe(1)
      expect(locationScore(100)).toBe(1)
    })

    it('returns 20 for zero distance (same location)', () => {
      expect(locationScore(0)).toBe(20)
    })
  })

  // ─── homeMatch ────────────────────────────────────────────────────────

  describe('homeMatch', () => {
    it('returns 10 for a perfect match (same type, yard, no other pets issue)', () => {
      const prefs: Dog['preferences'] = {
        homeType: 'house',
        yardRequired: true,
        otherPetsOk: true,
      }
      expect(homeMatch(prefs, 'house', true, ['cat'])).toBe(10)
    })

    it('gives 5 for exact home type match', () => {
      const prefs: Dog['preferences'] = {
        homeType: 'apartment',
        yardRequired: false,
        otherPetsOk: true,
      }
      // apartment match = 5, no yard required = 2, other pets ok = 2 => 9
      expect(homeMatch(prefs, 'apartment', false, [])).toBe(9)
    })

    it('gives 4 for an upgrade (apartment dog in a house)', () => {
      const prefs: Dog['preferences'] = {
        homeType: 'apartment',
        yardRequired: false,
        otherPetsOk: true,
      }
      // upgrade = 4, no yard required = 2, other pets ok = 2 => 8
      expect(homeMatch(prefs, 'house', false, [])).toBe(8)
    })

    it('returns 0 for yard score when yard is required but sitter has none', () => {
      const prefs: Dog['preferences'] = {
        homeType: 'house',
        yardRequired: true,
        otherPetsOk: true,
      }
      // exact home = 5, no yard = 0, pets ok = 2 => 7
      expect(homeMatch(prefs, 'house', false, [])).toBe(7)
    })

    it('penalizes when dog dislikes other pets and sitter has them', () => {
      const prefs: Dog['preferences'] = {
        homeType: 'house',
        yardRequired: false,
        otherPetsOk: false,
      }
      // exact home = 5, no yard req = 2, no other pets ok + sitter has pets = 0 => 7
      const withPets = homeMatch(prefs, 'house', false, ['cat'])
      const withoutPets = homeMatch(prefs, 'house', false, [])
      expect(withPets).toBeLessThan(withoutPets)
    })

    it('is capped at 10', () => {
      const prefs: Dog['preferences'] = {
        homeType: 'house',
        yardRequired: true,
        otherPetsOk: true,
      }
      expect(homeMatch(prefs, 'house', true, [])).toBeLessThanOrEqual(10)
    })
  })

  // ─── calculateMatchScore ──────────────────────────────────────────────

  describe('calculateMatchScore', () => {
    const makeDog = (overrides?: Partial<Dog>): Dog => ({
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
    })

    const makeSitter = (overrides?: Partial<Sitter>): Sitter => ({
      id: 'sitter-1',
      name: 'Sarah',
      bio: 'Dog lover',
      location: { lat: 40.7, lng: -74.0, neighborhood: 'Downtown', city: 'NYC' },
      rating: 4.8,
      reviewCount: 50,
      pricePerNight: 45,
      breedExperience: ['Golden Retriever', 'Labrador'],
      temperamentExperience: ['high-energy', 'social'],
      availability: ['2026-04-15'],
      responseRate: 0.95,
      repeatBookingRate: 0.8,
      yearsExperience: 5,
      homeType: 'house',
      hasYard: true,
      otherPets: [],
      ...overrides,
    })

    it('returns a total between 0 and 100', () => {
      const result = calculateMatchScore(makeDog(), makeSitter(), 2)
      expect(result.total).toBeGreaterThanOrEqual(0)
      expect(result.total).toBeLessThanOrEqual(100)
    })

    it('returns a breakdown with all four sub-scores', () => {
      const result = calculateMatchScore(makeDog(), makeSitter(), 5)
      expect(result).toHaveProperty('breedScore')
      expect(result).toHaveProperty('temperamentScore')
      expect(result).toHaveProperty('locationScore')
      expect(result).toHaveProperty('homeScore')
    })

    it('total equals the sum of all sub-scores', () => {
      const result = calculateMatchScore(makeDog(), makeSitter(), 3)
      expect(result.total).toBe(
        result.breedScore + result.temperamentScore + result.locationScore + result.homeScore,
      )
    })

    it('produces a high score for a well-matched dog-sitter pair', () => {
      const result = calculateMatchScore(makeDog(), makeSitter(), 1)
      // Exact breed (40) + good temperament + close distance (20) + good home
      expect(result.total).toBeGreaterThan(60)
    })

    it('produces a low score for a poorly-matched pair', () => {
      const poorSitter = makeSitter({
        breedExperience: [],
        temperamentExperience: [],
        homeType: 'apartment',
        hasYard: false,
        otherPets: ['cat', 'bird'],
      })
      const result = calculateMatchScore(makeDog(), poorSitter, 30)
      expect(result.total).toBeLessThan(30)
    })
  })
})
