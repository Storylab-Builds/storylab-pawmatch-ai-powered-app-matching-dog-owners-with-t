/**
 * Full-page loading fallback shown while lazy-loaded route chunks are fetched.
 * Displays a centered paw-print spinner with a pulsing animation.
 */
export default function LoadingFallback() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
        <p className="text-text-muted font-heading text-sm">Loading...</p>
      </div>
    </div>
  )
}
