// PawMatch - Match Score Hook
// Calculates compatibility between a dog and a sitter

import { useMemo } from 'react';
import type { Dog, Sitter, MatchBreakdown } from '../types';
import { calculateMatchScore } from '../lib/matchingEngine';
import { calculateDistance, DEFAULT_USER_LAT, DEFAULT_USER_LNG } from '../lib/utils';

interface UseMatchScoreOptions {
  userLat?: number;
  userLng?: number;
}

/**
 * Calculate the match score between a dog and a sitter.
 * Returns the total score (0-100) and a detailed breakdown of each factor.
 */
export function useMatchScore(
  dog: Dog | null,
  sitter: Sitter,
  options?: UseMatchScoreOptions
): MatchBreakdown | null {
  const userLat = options?.userLat ?? DEFAULT_USER_LAT;
  const userLng = options?.userLng ?? DEFAULT_USER_LNG;

  return useMemo(() => {
    if (!dog) return null;

    const distance = calculateDistance(
      userLat,
      userLng,
      sitter.location.lat,
      sitter.location.lng
    );

    return calculateMatchScore(dog, sitter, distance);
  }, [dog, sitter, userLat, userLng]);
}

/**
 * Batch calculate match scores for a list of sitters against a specific dog.
 * Returns sitters annotated with their matchScore, sorted by score descending.
 */
export function useMatchScores(
  dog: Dog | null,
  sitters: Sitter[],
  options?: UseMatchScoreOptions
): Sitter[] {
  const userLat = options?.userLat ?? DEFAULT_USER_LAT;
  const userLng = options?.userLng ?? DEFAULT_USER_LNG;

  return useMemo(() => {
    if (!dog) return sitters;

    return sitters
      .map((sitter) => {
        const distance = calculateDistance(
          userLat,
          userLng,
          sitter.location.lat,
          sitter.location.lng
        );
        const breakdown = calculateMatchScore(dog, sitter, distance);
        return { ...sitter, matchScore: breakdown.total };
      })
      .sort((a, b) => (b.matchScore ?? 0) - (a.matchScore ?? 0));
  }, [dog, sitters, userLat, userLng]);
}
