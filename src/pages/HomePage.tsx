import { motion } from 'framer-motion'
import { Heart, Shield, Star, Search, CalendarCheck, ArrowRight, PawPrint } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import HeroSection from '../components/HeroSection'
import TestimonialCard from '../components/TestimonialCard'
import Button from '../components/ui/Button'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: 'easeOut' },
  }),
}

const stats = [
  { label: 'Happy Dogs', value: '10,000+', icon: Heart },
  { label: 'Average Rating', value: '4.9', icon: Star },
  { label: 'Verified Sitters', value: '500+', icon: Shield },
]

const steps = [
  {
    icon: PawPrint,
    title: 'Tell Us About Your Dog',
    description: 'Share your pup\'s breed, temperament, and special needs so we can find the perfect match.',
  },
  {
    icon: Search,
    title: 'Get Matched',
    description: 'Our AI analyzes breed experience, location, and compatibility to find ideal sitters.',
  },
  {
    icon: CalendarCheck,
    title: 'Book With Confidence',
    description: 'Read reviews, chat with sitters, and book knowing your dog is in expert hands.',
  },
]

const testimonials = [
  {
    name: 'Sarah M.',
    dog: 'Luna (Border Collie)',
    dogBreed: 'Border Collie',
    avatar: '🐕',
    text: 'PawMatch found a sitter who actually understands high-energy herding breeds. Luna came home tired and happy!',
    rating: 5,
  },
  {
    name: 'James T.',
    dog: 'Bruno (French Bulldog)',
    dogBreed: 'French Bulldog',
    avatar: '🐶',
    text: 'Bruno has breathing issues and needs special care. Our matched sitter had experience with brachycephalic breeds. Incredible.',
    rating: 5,
  },
  {
    name: 'Priya K.',
    dog: 'Koda (Rescue Mix)',
    dogBreed: 'Rescue Mix',
    avatar: '🐾',
    text: 'Koda is anxious around strangers, but the sitter PawMatch recommended was so patient. He warmed up within an hour!',
    rating: 5,
  },
]

export default function HomePage() {
  const navigate = useNavigate()

  return (
    <div className="overflow-hidden">
      {/* Hero - using shared HeroSection component */}
      <HeroSection
        heading="Your dog is not like every dog. Your sitter shouldn't be either."
        subheading="AI-powered matching connects your dog with sitters who truly understand their breed, temperament, and unique needs."
        ctaText="Find Your Match"
        onCtaClick={() => navigate('/search')}
      />

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-5xl px-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="flex flex-col items-center text-center p-6"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center mb-4">
                  <stat.icon className="w-7 h-7 text-primary" aria-hidden="true" />
                </div>
                <span className="font-heading text-3xl text-text">{stat.value}</span>
                <span className="mt-1 text-text-muted">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-background">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-3xl sm:text-4xl text-text">How PawMatch Works</h2>
            <p className="mt-3 text-text-muted text-lg max-w-xl mx-auto">
              Three simple steps to the perfect sitter for your furry friend.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                custom={i + 1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="relative bg-white rounded-3xl p-8 shadow-card hover:shadow-card-hover transition-shadow duration-300"
              >
                <div className="absolute -top-4 -left-2 w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-white font-heading text-lg shadow-accent">
                  {i + 1}
                </div>
                <div className="w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center mb-5">
                  <step.icon className="w-7 h-7 text-primary" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-xl text-text mb-2">{step.title}</h3>
                <p className="text-text-muted leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials - using shared TestimonialCard component */}
      <section className="py-20 px-4 bg-white">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-3xl sm:text-4xl text-text">Loved by Dog Owners</h2>
            <p className="mt-3 text-text-muted text-lg">Real stories from our happy pack.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                custom={i + 1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <TestimonialCard
                  quote={t.text}
                  ownerName={t.name}
                  dogBreed={t.dogBreed}
                  rating={t.rating}
                  dogEmoji={t.avatar}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA - using shared Button component */}
      <section className="py-20 px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={0}
          className="mx-auto max-w-3xl bg-gradient-to-br from-primary to-primary-600 rounded-3xl p-12 text-center text-white shadow-card"
        >
          <h2 className="font-heading text-3xl sm:text-4xl mb-4">
            Ready to find the perfect sitter?
          </h2>
          <p className="text-primary-100 text-lg mb-8 max-w-lg mx-auto">
            Join thousands of dog owners who trust PawMatch to find breed-specific, vetted sitters.
          </p>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => navigate('/search')}
            className="bg-white text-primary border-white hover:bg-primary-50"
          >
            Get Started Free
            <ArrowRight className="w-5 h-5 ml-2" aria-hidden="true" />
          </Button>
        </motion.div>
      </section>
    </div>
  )
}
