import Card from './ui/Card'
import Rating from './ui/Rating'

interface TestimonialCardProps {
  quote: string
  ownerName: string
  dogBreed: string
  rating: number
  dogEmoji?: string
  className?: string
}

export default function TestimonialCard({
  quote,
  ownerName,
  dogBreed,
  rating,
  dogEmoji = '🐾',
  className = '',
}: TestimonialCardProps) {
  return (
    <Card className={`flex flex-col gap-4 ${className}`}>
      {/* Quote */}
      <div className="relative">
        <span className="absolute -top-2 -left-1 font-heading text-4xl text-primary-200 select-none">
          &ldquo;
        </span>
        <p className="pl-5 text-text leading-relaxed">{quote}</p>
      </div>

      {/* Rating */}
      <Rating value={rating} size={14} showNumeric={false} />

      {/* Author */}
      <div className="flex items-center gap-3 border-t border-border pt-4">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50 text-lg">
          {dogEmoji}
        </span>
        <div>
          <p className="font-heading font-semibold text-text text-sm">
            {ownerName}
          </p>
          <p className="text-xs text-text-muted">{dogBreed} owner</p>
        </div>
      </div>
    </Card>
  )
}
