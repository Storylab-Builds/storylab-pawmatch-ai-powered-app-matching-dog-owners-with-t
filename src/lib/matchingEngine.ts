// PawMatch - Core Matching Engine
// Calculates compatibility scores between dogs and sitters

import type { Dog, Sitter, MatchBreakdown } from '../types';

/**
 * Calculate the breed-match sub-score between a dog and a sitter.
 *
 * Scoring tiers (0 -- 40):
 * - **40** -- Exact breed match (case-insensitive).
 * - **25** -- Partial word overlap (e.g. "Golden Retriever" vs "Labrador Retriever").
 * - **15** -- Sitter has 5+ breeds of experience but none match.
 * - **8**  -- Sitter has 2-4 breeds, none match.
 * - **0**  -- No relevant experience.
 *
 * @param dogBreed - The dog's breed name.
 * @param sitterBreedExperience - Array of breed names the sitter has worked with.
 * @returns A score from 0 to 40.
 */
export function breedMatch(dogBreed: string, sitterBreedExperience: string[]): number {
  const normalizedDogBreed = dogBreed.toLowerCase().trim();
  const normalizedExperience = sitterBreedExperience.map((b) => b.toLowerCase().trim());

  // Direct breed match - full points
  if (normalizedExperience.includes(normalizedDogBreed)) {
    return 40;
  }

  // Partial match: check if any word in the breed appears in experience
  const dogBreedWords = normalizedDogBreed.split(/\s+/);
  for (const exp of normalizedExperience) {
    const expWords = exp.split(/\s+/);
    // Check for partial word overlap (e.g., "Golden Retriever" matches "Labrador Retriever")
    const commonWords = dogBreedWords.filter((w) => expWords.includes(w));
    if (commonWords.length > 0) {
      return 25;
    }
  }

  // No breed match but has varied experience (5+ breeds)
  if (sitterBreedExperience.length >= 5) {
    return 15;
  }

  // Some experience, but not related
  if (sitterBreedExperience.length >= 2) {
    return 8;
  }

  return 0;
}

/**
 * Calculate the temperament-match sub-score between a dog and a sitter.
 *
 * Evaluates energy-level compatibility (0-12), sociability handling (0-8),
 * anxiety experience (0-6), and special-needs experience (0-4). The result
 * is capped at 30.
 *
 * @param dogTemperament - The dog's temperament profile.
 * @param sitterTemperamentExperience - Keywords describing the sitter's experience.
 * @returns A score from 0 to 30.
 */
export function temperamentMatch(
  dogTemperament: Dog['temperament'],
  sitterTemperamentExperience: string[]
): number {
  const normalizedExp = sitterTemperamentExperience.map((t) => t.toLowerCase().trim());
  let score = 0;

  // Energy level compatibility (0-12)
  const energyTerms: Record<string, string[]> = {
    high: ['high-energy', 'active', 'energetic', 'athletic'],
    medium: ['moderate', 'balanced', 'medium-energy'],
    low: ['calm', 'low-energy', 'relaxed', 'senior'],
  };
  const energyKeywords = energyTerms[dogTemperament.energyLevel] || [];
  if (energyKeywords.some((k) => normalizedExp.includes(k))) {
    score += 12;
  } else if (normalizedExp.length >= 3) {
    // General experience bonus
    score += 5;
  }

  // Sociability handling (0-8)
  const sociabilityTerms: Record<string, string[]> = {
    shy: ['shy', 'anxious', 'timid', 'fearful'],
    selective: ['selective', 'cautious', 'reserved'],
    friendly: ['friendly', 'social', 'outgoing'],
    'very-friendly': ['very-friendly', 'social', 'playful', 'pack-friendly'],
  };
  const socialKeywords = sociabilityTerms[dogTemperament.sociability] || [];
  if (socialKeywords.some((k) => normalizedExp.includes(k))) {
    score += 8;
  } else if (normalizedExp.length >= 4) {
    score += 3;
  }

  // Anxiety handling (0-6)
  if (dogTemperament.anxietyLevel !== 'none') {
    const anxietyTerms = ['anxious', 'anxiety', 'separation-anxiety', 'nervous', 'shy'];
    if (anxietyTerms.some((k) => normalizedExp.includes(k))) {
      score += 6;
    }
  } else {
    // Dog has no anxiety, any sitter is fine
    score += 4;
  }

  // Special needs bonus (0-4)
  if (dogTemperament.specialNeeds.length > 0) {
    const hasSpecialExp = normalizedExp.some(
      (e) => e.includes('special') || e.includes('medical') || e.includes('medication')
    );
    if (hasSpecialExp) {
      score += 4;
    }
  } else {
    score += 2;
  }

  return Math.min(30, score);
}

/**
 * Calculate the location proximity sub-score based on distance.
 *
 * Closer sitters receive higher scores on a tiered scale:
 * <=1 mi = 20, <=3 = 17, <=5 = 14, <=10 = 10, <=15 = 7, <=25 = 4, >25 = 1.
 *
 * @param distanceMiles - Distance between the user and the sitter in miles.
 * @returns A score from 1 to 20.
 */
export function locationScore(distanceMiles: number): number {
  if (distanceMiles <= 1) return 20;
  if (distanceMiles <= 3) return 17;
  if (distanceMiles <= 5) return 14;
  if (distanceMiles <= 10) return 10;
  if (distanceMiles <= 15) return 7;
  if (distanceMiles <= 25) return 4;
  return 1;
}

/**
 * Calculate the home-environment sub-score.
 *
 * Evaluates home-type match (0-5), yard availability (0-3), and
 * other-pets compatibility (0-2). The result is capped at 10.
 *
 * @param dogPreferences - The owner's preferences for the sitter's home.
 * @param sitterHomeType - The sitter's home type (apartment, house, farm).
 * @param sitterHasYard - Whether the sitter has a yard.
 * @param sitterOtherPets - List of other pets at the sitter's home.
 * @returns A score from 0 to 10.
 */
export function homeMatch(
  dogPreferences: Dog['preferences'],
  sitterHomeType: Sitter['homeType'],
  sitterHasYard: boolean,
  sitterOtherPets: string[]
): number {
  let score = 0;

  // Home type match (0-5)
  if (dogPreferences.homeType === sitterHomeType) {
    score += 5;
  } else if (
    (dogPreferences.homeType === 'apartment' && sitterHomeType === 'house') ||
    (dogPreferences.homeType === 'house' && sitterHomeType === 'farm')
  ) {
    // Upgrading is fine
    score += 4;
  } else {
    score += 1;
  }

  // Yard requirement (0-3)
  if (dogPreferences.yardRequired) {
    score += sitterHasYard ? 3 : 0;
  } else {
    score += 2; // No yard required, any setup is fine
  }

  // Other pets compatibility (0-2)
  if (!dogPreferences.otherPetsOk && sitterOtherPets.length > 0) {
    score += 0; // Dog doesn't like other pets and sitter has them
  } else {
    score += 2;
  }

  return Math.min(10, score);
}

/**
 * Calculate the overall compatibility score between a dog and a sitter.
 *
 * Combines four weighted sub-scores:
 * - Breed match (0-40)
 * - Temperament match (0-30)
 * - Location proximity (0-20)
 * - Home environment (0-10)
 *
 * @param dog - The dog to match.
 * @param sitter - The candidate sitter.
 * @param distanceMiles - Distance between the user and the sitter.
 * @returns A {@link MatchBreakdown} with individual sub-scores and total (0-100).
 */
export function calculateMatchScore(
  dog: Dog,
  sitter: Sitter,
  distanceMiles: number
): MatchBreakdown {
  const breedScore = breedMatch(dog.breed, sitter.breedExperience);
  const temperamentScore = temperamentMatch(dog.temperament, sitter.temperamentExperience);
  const locScore = locationScore(distanceMiles);
  const homeScore = homeMatch(dog.preferences, sitter.homeType, sitter.hasYard, sitter.otherPets);

  return {
    breedScore,
    temperamentScore,
    locationScore: locScore,
    homeScore,
    total: breedScore + temperamentScore + locScore + homeScore,
  };
}
