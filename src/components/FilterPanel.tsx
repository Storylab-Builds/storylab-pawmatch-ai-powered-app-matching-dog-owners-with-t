import { ChevronDown, ChevronUp, SlidersHorizontal } from 'lucide-react'
import { useState } from 'react'
import Button from './ui/Button'
import Select from './ui/Select'

interface FilterPanelProps {
  breeds?: string[]
  onApply?: (filters: FilterValues) => void
  className?: string
}

interface FilterValues {
  breed: string
  distance: number
  priceMin: number
  priceMax: number
  availableDate: string
}

const breedOptions = (breeds: string[]) =>
  breeds.map((b) => ({ value: b, label: b }))

const distanceMarks = [5, 10, 25, 50, 100]

export default function FilterPanel({
  breeds = [
    'Any Breed',
    'Labrador',
    'Golden Retriever',
    'German Shepherd',
    'Bulldog',
    'Poodle',
    'Beagle',
    'Husky',
  ],
  onApply,
  className = '',
}: FilterPanelProps) {
  const [open, setOpen] = useState(false)
  const [breed, setBreed] = useState('')
  const [distance, setDistance] = useState(25)
  const [priceMin, setPriceMin] = useState(0)
  const [priceMax, setPriceMax] = useState(150)
  const [availableDate, setAvailableDate] = useState('')

  const handleApply = () => {
    onApply?.({ breed, distance, priceMin, priceMax, availableDate })
  }

  const handleReset = () => {
    setBreed('')
    setDistance(25)
    setPriceMin(0)
    setPriceMax(150)
    setAvailableDate('')
  }

  return (
    <div
      className={`rounded-3xl bg-white shadow-card ${className}`}
    >
      {/* Toggle header (mobile) */}
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center justify-between p-4 md:hidden"
      >
        <div className="flex items-center gap-2 font-heading font-semibold text-text">
          <SlidersHorizontal size={18} className="text-primary" aria-hidden="true" />
          Filters
        </div>
        {open ? (
          <ChevronUp size={18} className="text-text-muted" aria-hidden="true" />
        ) : (
          <ChevronDown size={18} className="text-text-muted" aria-hidden="true" />
        )}
      </button>

      {/* Filter content */}
      <div
        className={[
          'flex flex-col gap-5 p-5 pt-0 md:p-6',
          open ? 'block' : 'hidden md:flex',
        ].join(' ')}
      >
        {/* Breed */}
        <Select
          label="Breed"
          options={breedOptions(breeds)}
          placeholder="Select breed..."
          value={breed}
          onChange={(e) => setBreed(e.target.value)}
        />

        {/* Distance slider */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-text">
            Distance: <span className="text-primary">{distance} mi</span>
          </label>
          <input
            type="range"
            min={1}
            max={100}
            value={distance}
            onChange={(e) => setDistance(Number(e.target.value))}
            className="h-2 w-full cursor-pointer appearance-none rounded-full bg-primary-100 accent-primary"
          />
          <div className="flex justify-between text-xs text-text-light">
            {distanceMarks.map((d) => (
              <span key={d}>{d}mi</span>
            ))}
          </div>
        </div>

        {/* Price range */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-text">Price Range</label>
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <input
                type="number"
                min={0}
                value={priceMin}
                onChange={(e) => setPriceMin(Number(e.target.value))}
                placeholder="Min"
                className="w-full rounded-2xl border border-border bg-white px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <span className="text-text-light">&ndash;</span>
            <div className="flex-1">
              <input
                type="number"
                min={0}
                value={priceMax}
                onChange={(e) => setPriceMax(Number(e.target.value))}
                placeholder="Max"
                className="w-full rounded-2xl border border-border bg-white px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>
        </div>

        {/* Availability */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-text">Availability</label>
          <input
            type="date"
            value={availableDate}
            onChange={(e) => setAvailableDate(e.target.value)}
            className="w-full rounded-2xl border border-border bg-white px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <Button fullWidth onClick={handleApply}>
            Apply Filters
          </Button>
          <Button variant="secondary" onClick={handleReset}>
            Reset
          </Button>
        </div>
      </div>
    </div>
  )
}
