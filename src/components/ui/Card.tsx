import { HTMLAttributes, forwardRef } from 'react'

type PaddingSize = 'none' | 'sm' | 'md' | 'lg'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: PaddingSize
  hoverable?: boolean
}

const paddingClasses: Record<PaddingSize, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ padding = 'md', hoverable = true, className = '', children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={[
          'bg-white rounded-3xl shadow-card',
          hoverable ? 'hover:shadow-card-hover transition-shadow duration-300' : '',
          paddingClasses[padding],
          className,
        ].join(' ')}
        {...props}
      >
        {children}
      </div>
    )
  },
)

Card.displayName = 'Card'

export default Card
