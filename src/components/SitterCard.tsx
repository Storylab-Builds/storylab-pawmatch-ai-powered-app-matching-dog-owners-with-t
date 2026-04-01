import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import Badge from './ui/Badge'
import Button from './ui/Button'
import Card from './ui/Card'
import MatchScore from './MatchScore'
import Rating from './ui/Rating'

interface SitterCardProps {
  name: string
  initials: string
  avatarColor?: string
  rating: number
  reviewCount?: number
  location: string
  distance: string
  breedExperience: string[]
  matchScore: number
  pricePerNight: number
  onViewProfile?: () => void
}

export default function SitterCard({
  name,
  initials,
  avatarColor = '#14B8A6',
  rating,
  reviewCount,
  location,
  distance,
  breedExperience,
  matchScore,
  pricePerNight,
  onViewProfile,
}: SitterCardProps) {
  return (
    <motion.div whileHover={{ scale: 1.02 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }} style={{ willChange: 'transform' }}>
      <Card className="flex flex-col gap-4">
        {/* Header row */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            {/* Avatar */}
            <div
              className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full text-white font-heading font-semibold text-lg"
              style={{ backgroundColor: avatarColor }}
            >
              {initials}
            </div>
            <div>
              <h3 className="font-heading text-lg font-semibold text-text">
                {name}
              </h3>
              <Rating value={rating} size={14} />
              {reviewCount !== undefined && (
                <span className="ml-1 text-xs text-text-muted">
                  ({reviewCount})
                </span>
              )}
            </div>
          </div>
          <MatchScore score={matchScore} size={56} strokeWidth={4} />
        </div>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-sm text-text-muted">
          <MapPin size={14} className="text-primary" aria-hidden="true" />
          <span>{location}</span>
          <span className="text-text-light">&middot;</span>
          <span>{distance}</span>
        </div>

        {/* Breed experience tags */}
        <div className="flex flex-wrap gap-1.5">
          {breedExperience.map((breed) => (
            <Badge key={breed} variant="primary">
              {breed}
            </Badge>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-border pt-4">
          <div>
            <span className="font-heading text-xl font-semibold text-text">
              ${pricePerNight}
            </span>
            <span className="text-sm text-text-muted"> / night</span>
          </div>
          <Button size="sm" onClick={onViewProfile}>
            View Profile
          </Button>
        </div>
      </Card>
    </motion.div>
  )
}
