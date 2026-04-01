import { motion } from 'framer-motion'
import Button from './ui/Button'

interface HeroSectionProps {
  heading?: string
  subheading?: string
  ctaText?: string
  onCtaClick?: () => void
  className?: string
}

function PawPrint({ className, ...rest }: { className?: string; 'aria-hidden'?: boolean | 'true' | 'false' }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="currentColor"
      width="100"
      height="100"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <ellipse cx="50" cy="65" rx="20" ry="24" />
      <ellipse cx="26" cy="35" rx="10" ry="14" transform="rotate(-15 26 35)" />
      <ellipse cx="74" cy="35" rx="10" ry="14" transform="rotate(15 74 35)" />
      <ellipse cx="38" cy="22" rx="9" ry="12" transform="rotate(-5 38 22)" />
      <ellipse cx="62" cy="22" rx="9" ry="12" transform="rotate(5 62 22)" />
    </svg>
  )
}

export default function HeroSection({
  heading = 'Find the Perfect Sitter for Your Pup',
  subheading = 'AI-powered matching connects your dog with trusted, experienced pet sitters based on breed, temperament, and location.',
  ctaText = 'Find Your Match',
  onCtaClick,
  className = '',
}: HeroSectionProps) {
  return (
    <section
      className={`relative overflow-hidden bg-gradient-to-br from-primary-50 via-background to-accent-50 ${className}`}
    >
      {/* Decorative paw prints */}
      <PawPrint className="absolute -top-6 -right-6 h-40 w-40 rotate-12 text-primary/5" aria-hidden="true" />
      <PawPrint className="absolute bottom-10 -left-8 h-32 w-32 -rotate-12 text-accent/5" aria-hidden="true" />
      <PawPrint className="absolute top-1/3 right-1/4 h-20 w-20 rotate-45 text-primary/5" aria-hidden="true" />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-8 px-6 py-20 text-center sm:py-28 lg:py-36">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-heading text-4xl font-bold tracking-heading text-text sm:text-5xl lg:text-6xl"
        >
          {heading}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="max-w-2xl text-lg text-text-muted sm:text-xl"
        >
          {subheading}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Button size="lg" onClick={onCtaClick}>
            {ctaText} 🐾
          </Button>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-6 pt-4 text-sm text-text-muted"
        >
          <span className="flex items-center gap-1.5">
            <span className="text-lg">⭐</span> 4.9 average rating
          </span>
          <span className="flex items-center gap-1.5">
            <span className="text-lg">🐕</span> 10,000+ happy dogs
          </span>
          <span className="flex items-center gap-1.5">
            <span className="text-lg">✅</span> Verified sitters
          </span>
        </motion.div>
      </div>
    </section>
  )
}
