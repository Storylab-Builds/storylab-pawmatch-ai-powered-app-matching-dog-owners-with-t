import { Star } from 'lucide-react'

interface RatingProps {
  value: number
  max?: number
  showNumeric?: boolean
  size?: number
  className?: string
}

export default function Rating({
  value,
  max = 5,
  showNumeric = true,
  size = 16,
  className = '',
}: RatingProps) {
  return (
    <div className={`inline-flex items-center gap-1 ${className}`} role="img" aria-label={`${value.toFixed(1)} out of ${max} stars`}>
      <div className="flex gap-0.5" aria-hidden="true">
        {Array.from({ length: max }, (_, i) => {
          const filled = i < Math.round(value)
          return (
            <Star
              key={i}
              size={size}
              className={
                filled
                  ? 'fill-amber-400 text-amber-400'
                  : 'fill-gray-200 text-gray-200'
              }
            />
          )
        })}
      </div>
      {showNumeric && (
        <span className="ml-1 text-sm font-medium text-text-muted">
          {value.toFixed(1)}
        </span>
      )}
    </div>
  )
}
