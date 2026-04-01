import { ReactNode } from 'react'
import { LucideIcon } from 'lucide-react'

interface EmptyStateProps {
  icon?: LucideIcon
  emoji?: string
  title: string
  description?: string
  actionLabel?: string
  onAction?: () => void
  children?: ReactNode
}

/**
 * EmptyState displays a friendly placeholder when a list or section has no content.
 * Accepts either a Lucide icon component or an emoji string for the visual.
 */
export default function EmptyState({
  icon: Icon,
  emoji,
  title,
  description,
  actionLabel,
  onAction,
  children,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      {Icon && (
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-5">
          <Icon className="w-8 h-8 text-primary" strokeWidth={1.5} />
        </div>
      )}
      {!Icon && emoji && (
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-5">
          <span className="text-3xl" role="img" aria-hidden="true">
            {emoji}
          </span>
        </div>
      )}
      <h3 className="font-heading text-xl font-semibold text-text mb-2">
        {title}
      </h3>
      {description && (
        <p className="text-text-muted max-w-sm leading-relaxed mb-6">
          {description}
        </p>
      )}
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="px-6 py-3 bg-primary text-white font-medium rounded-3xl hover:bg-primary-600 transition-colors shadow-card hover:shadow-card-hover"
        >
          {actionLabel}
        </button>
      )}
      {children}
    </div>
  )
}
