// PawMatch - Search Hook
// Filters and sorts sitters based on search criteria

import { useMemo, useState, useEffect } from 'react';
import type { Dog, Sitter, SearchFilters } from '../types';
import { calculateDistance, DEFAULT_USER_LAT, DEFAULT_USER_LNG } from '../lib/utils';
import { calculateMatchScore } from '../lib/matchingEngine';

interface UseSearchOptions {
  userLat?: number;
  userLng?: number;
  debounceMs?: number;
}

interface UseSearchResult {
  results: Sitter[];
  totalCount: number;
  isSearching: boolean;
}

/**
 * Debounced search hook that filters and sorts sitters based on criteria.
 */
export function useSearch(
  sitters: Sitter[],
  filters: SearchFilters,
  selectedDog: Dog | null,
  options?: UseSearchOptions
): UseSearchResult {
  const userLat = options?.userLat ?? DEFAULT_USER_LAT;
  const userLng = options?.userLng ?? DEFAULT_USER_LNG;
  const debounceMs = options?.debounceMs ?? 200;

  const [debouncedFilters, setDebouncedFilters] = useState(filters);
  const [isSearching, setIsSearching] = useState(false);

  // Debounce filter changes
  useEffect(() => {
    setIsSearching(true);
    const timer = setTimeout(() => {
      setDebouncedFilters(filters);
      setIsSearching(false);
    }, debounceMs);
    return () => clearTimeout(timer);
  }, [filters, debounceMs]);

  const results = useMemo(() => {
    let filtered = [...sitters];

    // Filter by breed experience
    if (debouncedFilters.breed) {
      const breed = debouncedFilters.breed.toLowerCase();
      filtered = filtered.filter((sitter) =>
        sitter.breedExperience.some((b) => b.toLowerCase().includes(breed))
      );
    }

    // Filter by distance
    if (debouncedFilters.maxDistance !== undefined) {
      filtered = filtered.filter((sitter) => {
        const distance = calculateDistance(
          userLat,
          userLng,
          sitter.location.lat,
          sitter.location.lng
        );
        return distance <= debouncedFilters.maxDistance!;
      });
    }

    // Filter by minimum rating
    if (debouncedFilters.minRating !== undefined) {
      filtered = filtered.filter(
        (sitter) => sitter.rating >= debouncedFilters.minRating!
      );
    }

    // Filter by price range
    if (debouncedFilters.priceRange) {
      const [minPrice, maxPrice] = debouncedFilters.priceRange;
      filtered = filtered.filter(
        (sitter) =>
          sitter.pricePerNight >= minPrice && sitter.pricePerNight <= maxPrice
      );
    }

    // Filter by availability
    if (debouncedFilters.availability) {
      filtered = filtered.filter((sitter) =>
        sitter.availability.includes(debouncedFilters.availability!)
      );
    }

    // Annotate with match scores and distances
    const annotated = filtered.map((sitter) => {
      const distance = calculateDistance(
        userLat,
        userLng,
        sitter.location.lat,
        sitter.location.lng
      );

      let matchScore = 0;
      if (selectedDog) {
        const breakdown = calculateMatchScore(selectedDog, sitter, distance);
        matchScore = breakdown.total;
      }

      return {
        ...sitter,
        matchScore,
        _distance: distance,
      };
    });

    // Sort results
    switch (debouncedFilters.sortBy) {
      case 'match':
        annotated.sort((a, b) => (b.matchScore ?? 0) - (a.matchScore ?? 0));
        break;
      case 'distance':
        annotated.sort((a, b) => a._distance - b._distance);
        break;
      case 'rating':
        annotated.sort((a, b) => b.rating - a.rating);
        break;
      case 'price':
        annotated.sort((a, b) => a.pricePerNight - b.pricePerNight);
        break;
    }

    // Strip internal fields
    return annotated.map(({ _distance, ...sitter }) => sitter);
  }, [sitters, debouncedFilters, selectedDog, userLat, userLng]);

  return {
    results,
    totalCount: results.length,
    isSearching,
  };
}
