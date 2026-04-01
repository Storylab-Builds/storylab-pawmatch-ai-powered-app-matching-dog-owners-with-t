import { Pencil } from 'lucide-react'
import Badge from './ui/Badge'
import Card from './ui/Card'

interface DogCardProps {
  name: string
  breed: string
  age: string
  avatarColor?: string
  temperaments: string[]
  weight: string
  energyLevel: 'Low' | 'Medium' | 'High'
  onEdit?: () => void
}

const energyColors: Record<string, string> = {
  Low: 'text-primary',
  Medium: 'text-amber-500',
  High: 'text-accent',
}

export default function DogCard({
  name,
  breed,
  age,
  avatarColor = '#FB7185',
  temperaments,
  weight,
  energyLevel,
  onEdit,
}: DogCardProps) {
  return (
    <Card className="flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          {/* Dog avatar placeholder */}
          <div
            className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full text-2xl"
            style={{ backgroundColor: `${avatarColor}20` }}
          >
            🐕
          </div>
          <div>
            <h3 className="font-heading text-lg font-semibold text-text">
              {name}
            </h3>
            <p className="text-sm text-text-muted">
              {breed} &middot; {age}
            </p>
          </div>
        </div>
        {onEdit && (
          <button
            onClick={onEdit}
            aria-label={`Edit ${name}'s profile`}
            className="rounded-xl p-2 text-text-muted transition-colors hover:bg-primary-50 hover:text-primary"
          >
            <Pencil size={16} aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Temperament tags */}
      <div className="flex flex-wrap gap-1.5">
        {temperaments.map((t) => (
          <Badge key={t} variant="accent">
            {t}
          </Badge>
        ))}
      </div>

      {/* Quick stats */}
      <div className="flex gap-6 border-t border-border pt-4">
        <div>
          <p className="text-xs text-text-muted">Weight</p>
          <p className="font-heading font-semibold text-text">{weight}</p>
        </div>
        <div>
          <p className="text-xs text-text-muted">Energy</p>
          <p className={`font-heading font-semibold ${energyColors[energyLevel]}`}>
            {energyLevel}
          </p>
        </div>
      </div>
    </Card>
  )
}
