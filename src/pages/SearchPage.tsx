import { useCallback, useMemo } from 'react'
import { Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { mockSitters, commonBreeds } from '../data/mockData'
import { useSearch } from '../hooks/useSearch'
import SitterCard from '../components/SitterCard'
import FilterPanel from '../components/FilterPanel'
import EmptyState from '../components/EmptyState'
import { calculateDistance } from '../lib/utils'

/** Default user location (Manhattan, NYC) */
const DEFAULT_USER_LAT = 40.7580
const DEFAULT_USER_LNG = -73.9855

/** Skeleton card shown during search loading state. */
function SitterCardSkeleton() {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-card border border-border/50 animate-pulse">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-full bg-border" />
          <div>
            <div className="h-5 w-32 bg-border rounded-xl mb-2" />
            <div className="h-3 w-20 bg-border/60 rounded-xl" />
          </div>
        </div>
        <div className="h-14 w-14 rounded-full bg-border" />
      </div>
      <div className="h-4 w-40 bg-border/60 rounded-xl mb-3" />
      <div className="flex gap-1.5 mb-4">
        <div className="h-6 w-24 bg-border/40 rounded-xl" />
        <div className="h-6 w-20 bg-border/40 rounded-xl" />
        <div className="h-6 w-28 bg-border/40 rounded-xl" />
      </div>
      <div className="flex items-center justify-between border-t border-border pt-4">
        <div className="h-6 w-16 bg-border rounded-xl" />
        <div className="h-9 w-28 bg-border rounded-2xl" />
      </div>
    </div>
  )
}

export default function SearchPage() {
  const { selectedDog, filters, setFilters } = useApp()
  const navigate = useNavigate()

  // Use the shared useSearch hook for debounced filtering/sorting
  const { results, totalCount, isSearching } = useSearch(
    mockSitters,
    filters,
    selectedDog
  )

  // Handle filter apply from FilterPanel component
  const handleFilterApply = useCallback((filterValues: {
    breed: string
    distance: number
    priceMin: number
    priceMax: number
    availableDate: string
  }) => {
    setFilters({
      breed: filterValues.breed || undefined,
      maxDistance: filterValues.distance,
      priceRange: [filterValues.priceMin, filterValues.priceMax],
      availability: filterValues.availableDate || undefined,
    })
  }, [setFilters])

  // Memoize the sitter card list to avoid unnecessary re-renders
  const sitterCards = useMemo(() => {
    return results.map(sitter => {
      const distance = calculateDistance(
        DEFAULT_USER_LAT,
        DEFAULT_USER_LNG,
        sitter.location.lat,
        sitter.location.lng
      )
      return (
        <SitterCard
          key={sitter.id}
          name={sitter.name}
          initials={sitter.name.split(' ').map(n => n[0]).join('')}
          rating={sitter.rating}
          reviewCount={sitter.reviewCount}
          location={`${sitter.location.neighborhood}, ${sitter.location.city}`}
          distance={`${distance.toFixed(1)} mi`}
          breedExperience={sitter.breedExperience.slice(0, 4)}
          matchScore={sitter.matchScore ?? 0}
          pricePerNight={sitter.pricePerNight}
          onViewProfile={() => navigate(`/sitter/${sitter.id}`)}
        />
      )
    })
  }, [results, navigate])

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-6xl px-4 py-8">
        {/* Search header */}
        <div className="mb-8">
          <h1 className="font-heading text-3xl text-text mb-2">Find a Sitter</h1>
          <p className="text-text-muted">
            {selectedDog
              ? `Showing matches for ${selectedDog.name} the ${selectedDog.breed}.`
              : 'Browse sitters matched to your dog\'s needs. Add a dog profile for personalized match scores.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar filters - using shared FilterPanel component */}
          <div className="lg:col-span-1">
            <FilterPanel
              breeds={['Any Breed', ...commonBreeds.slice(0, 15)]}
              onApply={handleFilterApply}
            />
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            {/* Sort controls */}
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-text-muted">
                {isSearching ? 'Searching...' : `${totalCount} sitter${totalCount !== 1 ? 's' : ''} found`}
              </p>
              <div className="relative">
                <label htmlFor="sort-select" className="sr-only">Sort results by</label>
                <select
                  id="sort-select"
                  value={filters.sortBy}
                  onChange={e => setFilters({ sortBy: e.target.value as 'match' | 'distance' | 'rating' | 'price' })}
                  className="appearance-none px-4 py-2 pr-8 bg-white rounded-2xl border border-border text-text-muted font-heading text-sm focus:border-primary outline-none cursor-pointer"
                >
                  <option value="match">Best Match</option>
                  <option value="distance">Distance</option>
                  <option value="rating">Rating</option>
                  <option value="price">Price</option>
                </select>
              </div>
            </div>

            {/* Loading skeleton */}
            {isSearching && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SitterCardSkeleton />
                <SitterCardSkeleton />
                <SitterCardSkeleton />
                <SitterCardSkeleton />
              </div>
            )}

            {/* Sitter grid - using shared SitterCard component */}
            {!isSearching && results.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sitterCards}
              </div>
            )}

            {/* Empty state - using shared EmptyState component */}
            {!isSearching && results.length === 0 && (
              <EmptyState
                icon={Search}
                title="No sitters found"
                description="Try adjusting your filters or expanding your search radius to see more results."
                actionLabel="Reset Filters"
                onAction={() => setFilters({ sortBy: 'match' })}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
