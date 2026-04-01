import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { Search, PlusCircle, MessageSquare, Calendar, ChevronRight, PawPrint, Clock } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { formatDateRange } from '../lib/utils'
import BookingCard from '../components/BookingCard'
import DogCard from '../components/DogCard'
import EmptyState from '../components/EmptyState'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
}

/** Map internal booking status to BookingCard display status */
function toDisplayStatus(status: string): 'Upcoming' | 'Completed' | 'Cancelled' {
  switch (status) {
    case 'upcoming':
    case 'active':
      return 'Upcoming'
    case 'completed':
      return 'Completed'
    case 'cancelled':
      return 'Cancelled'
    default:
      return 'Upcoming'
  }
}

/** Map energy level to display format */
function toEnergyDisplay(level: string): 'Low' | 'Medium' | 'High' {
  switch (level) {
    case 'low': return 'Low'
    case 'medium': return 'Medium'
    case 'high': return 'High'
    default: return 'Medium'
  }
}

/** Format age for display */
function formatAge(age: number): string {
  if (age < 1) return 'Puppy'
  if (age === 1) return '1 year old'
  return `${age} years old`
}

/** Format weight for display */
function formatWeight(weight: number): string {
  return `${weight} lbs`
}

export default function DashboardPage() {
  const { dogs, bookings, cancelBooking } = useApp()
  const navigate = useNavigate()

  const upcomingBookings = useMemo(() =>
    bookings.filter(b => b.status === 'upcoming' || b.status === 'active'),
    [bookings]
  )

  const pastBookings = useMemo(() =>
    bookings.filter(b => b.status === 'completed' || b.status === 'cancelled'),
    [bookings]
  )

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-5xl px-4 py-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="font-heading text-3xl text-text">Welcome back!</h1>
          <p className="text-text-muted mt-1">Here's what's happening with your pups.</p>
        </motion.div>

        {/* Quick actions */}
        <motion.div
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8"
        >
          {[
            { icon: Search, label: 'Find Sitter', to: '/search', color: 'bg-primary-50 text-primary' },
            { icon: PlusCircle, label: 'Add Dog', to: '/dog-profile', color: 'bg-accent-50 text-accent' },
            { icon: MessageSquare, label: 'Messages', to: '/dashboard', color: 'bg-primary-50 text-primary' },
            { icon: Calendar, label: 'Calendar', to: '/dashboard', color: 'bg-accent-50 text-accent' },
          ].map((action, i) => (
            <motion.div key={action.label} custom={i} variants={fadeUp}>
              <Link
                to={action.to}
                className="flex flex-col items-center gap-2 p-5 bg-white rounded-2xl border border-border hover:border-primary/30 hover:shadow-card transition-all"
              >
                <div className={`w-10 h-10 rounded-xl ${action.color} flex items-center justify-center`}>
                  <action.icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="text-sm font-heading text-text">{action.label}</span>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Upcoming bookings - using shared BookingCard component */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <h2 className="font-heading text-lg text-text flex items-center gap-2 mb-4">
                <Calendar className="w-5 h-5 text-primary" aria-hidden="true" /> Upcoming Bookings
              </h2>
              {upcomingBookings.length > 0 ? (
                <div className="space-y-4">
                  {upcomingBookings.map(booking => (
                    <BookingCard
                      key={booking.id}
                      sitterName={booking.sitterName}
                      sitterInitials={booking.sitterName.split(' ').map(n => n[0]).join('')}
                      dateRange={formatDateRange(booking.startDate, booking.endDate)}
                      serviceType={booking.serviceType}
                      status={toDisplayStatus(booking.status)}
                      price={booking.totalPrice}
                      onCancel={() => cancelBooking(booking.id)}
                      onContact={() => {}}
                    />
                  ))}
                </div>
              ) : (
                <EmptyState
                  icon={Clock}
                  title="No upcoming bookings"
                  description="Find a trusted sitter for your next trip."
                  actionLabel="Find a Sitter"
                  onAction={() => navigate('/search')}
                />
              )}
            </motion.div>

            {/* Past bookings - using shared BookingCard component */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="font-heading text-lg text-text mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-text-muted" aria-hidden="true" /> Past Bookings
              </h2>
              {pastBookings.length > 0 ? (
                <div className="space-y-4">
                  {pastBookings.map(booking => (
                    <BookingCard
                      key={booking.id}
                      sitterName={booking.sitterName}
                      sitterInitials={booking.sitterName.split(' ').map(n => n[0]).join('')}
                      dateRange={formatDateRange(booking.startDate, booking.endDate)}
                      serviceType={booking.serviceType}
                      status={toDisplayStatus(booking.status)}
                      price={booking.totalPrice}
                      onRebook={() => navigate(`/booking/${booking.sitterId}`)}
                    />
                  ))}
                </div>
              ) : (
                <EmptyState
                  emoji="📋"
                  title="No past bookings yet"
                  description="Your booking history will appear here once you complete a stay."
                />
              )}
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Dog profiles - using shared DogCard component */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-heading text-lg text-text flex items-center gap-2">
                  <PawPrint className="w-5 h-5 text-accent" aria-hidden="true" /> My Dogs
                </h2>
                <Link to="/dog-profile" className="text-primary hover:text-primary-600 transition-colors" aria-label="Add a new dog">
                  <PlusCircle className="w-5 h-5" aria-hidden="true" />
                </Link>
              </div>
              {dogs.length > 0 ? (
                <div className="space-y-4">
                  {dogs.map(dog => (
                    <DogCard
                      key={dog.id}
                      name={dog.name}
                      breed={dog.breed}
                      age={formatAge(dog.age)}
                      weight={formatWeight(dog.weight)}
                      energyLevel={toEnergyDisplay(dog.temperament.energyLevel)}
                      temperaments={[
                        dog.temperament.energyLevel + ' energy',
                        dog.temperament.sociability,
                        ...dog.temperament.specialNeeds.slice(0, 1),
                      ]}
                      onEdit={() => navigate(`/dog-profile/${dog.id}`)}
                    />
                  ))}
                </div>
              ) : (
                <EmptyState
                  icon={PawPrint}
                  title="No dogs added yet"
                  description="Add your first dog to get personalized sitter matches."
                  actionLabel="Add Your Dog"
                  onAction={() => navigate('/dog-profile')}
                />
              )}
            </motion.div>

            {/* Match tip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-primary to-primary-600 rounded-3xl p-6 text-white"
            >
              <h3 className="font-heading text-lg mb-2">Improve Your Matches</h3>
              <p className="text-primary-100 text-sm leading-relaxed mb-4">
                Complete your dog profiles with temperament details to get even better sitter matches.
              </p>
              <Link
                to="/dog-profile"
                className="inline-flex items-center gap-1 text-sm font-heading text-white bg-white/20 px-4 py-2 rounded-xl hover:bg-white/30 transition-colors"
              >
                Update Profiles <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
