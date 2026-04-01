interface MatchScoreProps {
  score: number
  size?: number
  strokeWidth?: number
  className?: string
}

export default function MatchScore({
  score,
  size = 64,
  strokeWidth = 5,
  className = '',
}: MatchScoreProps) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference

  const colorClass =
    score >= 80
      ? 'text-primary'
      : score >= 60
        ? 'text-accent'
        : 'text-text-light'

  const trackClass =
    score >= 80
      ? 'text-primary-100'
      : score >= 60
        ? 'text-accent-100'
        : 'text-gray-100'

  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label={`${score}% match score`}
    >
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        {/* Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          className={`stroke-current ${trackClass}`}
        />
        {/* Progress */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className={`stroke-current ${colorClass} transition-[stroke-dashoffset] duration-500`}
        />
      </svg>
      <span
        className={`absolute font-heading text-sm font-semibold ${colorClass}`}
      >
        {score}%
      </span>
    </div>
  )
}
