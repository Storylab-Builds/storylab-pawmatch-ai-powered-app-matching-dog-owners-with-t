import { Calendar, Clock } from 'lucide-react'
import Badge from './ui/Badge'
import Button from './ui/Button'
import Card from './ui/Card'

type BookingStatus = 'Upcoming' | 'Completed' | 'Cancelled'

interface BookingCardProps {
  sitterName: string
  sitterInitials: string
  sitterAvatarColor?: string
  dateRange: string
  serviceType: string
  status: BookingStatus
  price: number
  onContact?: () => void
  onCancel?: () => void
  onRebook?: () => void
}

const statusVariant: Record<BookingStatus, 'primary' | 'accent' | 'neutral'> = {
  Upcoming: 'primary',
  Completed: 'neutral',
  Cancelled: 'accent',
}

export default function BookingCard({
  sitterName,
  sitterInitials,
  sitterAvatarColor = '#14B8A6',
  dateRange,
  serviceType,
  status,
  price,
  onContact,
  onCancel,
  onRebook,
}: BookingCardProps) {
  return (
    <Card className="flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-white font-heading font-semibold"
            style={{ backgroundColor: sitterAvatarColor }}
          >
            {sitterInitials}
          </div>
          <div>
            <h3 className="font-heading font-semibold text-text">
              {sitterName}
            </h3>
            <p className="text-sm text-text-muted">{serviceType}</p>
          </div>
        </div>
        <Badge variant={statusVariant[status]}>{status}</Badge>
      </div>

      {/* Details */}
      <div className="flex flex-col gap-2 rounded-2xl bg-surface p-3">
        <div className="flex items-center gap-2 text-sm text-text-muted">
          <Calendar size={14} className="text-primary" aria-hidden="true" />
          <span>{dateRange}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-text-muted">
          <Clock size={14} className="text-primary" aria-hidden="true" />
          <span>{serviceType}</span>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-border pt-4">
        <span className="font-heading text-xl font-semibold text-text">
          ${price}
        </span>
        <div className="flex gap-2">
          {status === 'Upcoming' && onCancel && (
            <Button size="sm" variant="secondary" onClick={onCancel}>
              Cancel
            </Button>
          )}
          {status === 'Upcoming' && onContact && (
            <Button size="sm" onClick={onContact}>
              Contact
            </Button>
          )}
          {status === 'Completed' && onRebook && (
            <Button size="sm" onClick={onRebook}>
              Rebook
            </Button>
          )}
          {status === 'Cancelled' && onRebook && (
            <Button size="sm" variant="accent" onClick={onRebook}>
              Rebook
            </Button>
          )}
        </div>
      </div>
    </Card>
  )
}
