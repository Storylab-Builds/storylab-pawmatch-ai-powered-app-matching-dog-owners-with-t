import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ChevronLeft, Star, MapPin, Calendar, Clock, FileText, CheckCircle, Shield } from 'lucide-react'
import { mockSitters } from '../data/mockData'
import { useApp } from '../context/AppContext'
import { calculateDistance, DEFAULT_USER_LAT, DEFAULT_USER_LNG } from '../lib/utils'

type ServiceType = 'dropin' | 'overnight' | 'daycare'

const SERVICES: { key: ServiceType; label: string; description: string; priceMultiplier: number }[] = [
  { key: 'dropin', label: 'Drop-In Visit', description: '30-min visit at your home', priceMultiplier: 0.5 },
  { key: 'overnight', label: 'Overnight Stay', description: 'Your dog stays at the sitter\'s home', priceMultiplier: 1 },
  { key: 'daycare', label: 'Doggy Daycare', description: 'Daytime care while you\'re at work', priceMultiplier: 0.75 },
]

export default function BookingPage() {
  const { sitterId } = useParams<{ sitterId: string }>()
  const navigate = useNavigate()
  const { selectedDog, addBooking } = useApp()

  // Look up sitter from real data
  const sitter = mockSitters.find(s => s.id === sitterId) || mockSitters[0]

  const distance = useMemo(() => {
    return calculateDistance(
      DEFAULT_USER_LAT,
      DEFAULT_USER_LNG,
      sitter.location.lat,
      sitter.location.lng
    )
  }, [sitter])

  const initials = sitter.name.split(' ').map(n => n[0]).join('')

  const [serviceType, setServiceType] = useState<ServiceType>('overnight')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [specialInstructions, setSpecialInstructions] = useState('')
  const [confirmed, setConfirmed] = useState(false)

  const selectedService = SERVICES.find(s => s.key === serviceType)!
  const nightlyRate = Math.round(sitter.pricePerNight * selectedService.priceMultiplier)

  // Calculate number of nights/days
  let totalDays = 1
  if (startDate && endDate) {
    const diff = new Date(endDate).getTime() - new Date(startDate).getTime()
    totalDays = Math.max(1, Math.ceil(diff / (1000 * 60 * 60 * 24)))
  }

  const subtotal = nightlyRate * totalDays
  const serviceFee = Math.round(subtotal * 0.1)
  const total = subtotal + serviceFee

  const handleConfirm = () => {
    // Save booking to context
    const serviceTypeMap: Record<ServiceType, 'drop-in' | 'overnight' | 'daycare'> = {
      dropin: 'drop-in',
      overnight: 'overnight',
      daycare: 'daycare',
    }
    addBooking({
      sitterId: sitter.id,
      sitterName: sitter.name,
      dogId: selectedDog?.id || '',
      dogName: selectedDog?.name || 'Your Dog',
      startDate: startDate,
      endDate: endDate,
      serviceType: serviceTypeMap[serviceType],
      status: 'upcoming',
      totalPrice: total,
      specialInstructions: specialInstructions || undefined,
    })
    setConfirmed(true)
  }

  if (confirmed) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', duration: 0.6 }}
          className="bg-white rounded-3xl p-10 shadow-card text-center max-w-md w-full"
        >
          <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-primary" aria-hidden="true" />
          </div>
          <h2 className="font-heading text-2xl text-text mb-2">Booking Confirmed!</h2>
          <p className="text-text-muted mb-6">
            {sitter.name} has been notified and will confirm shortly. You'll receive an email with all the details.
          </p>
          <div className="bg-surface rounded-2xl p-4 mb-6 text-left">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-text-muted">Service</span>
              <span className="text-text font-heading">{selectedService.label}</span>
            </div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-text-muted">Dates</span>
              <span className="text-text font-heading">{startDate || 'TBD'} - {endDate || 'TBD'}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-muted">Total</span>
              <span className="text-primary font-heading">${total}</span>
            </div>
          </div>
          <div className="flex gap-3">
            <Link
              to="/dashboard"
              className="flex-1 py-3 bg-primary text-white font-heading rounded-2xl hover:bg-primary-600 transition-colors text-center"
            >
              View Dashboard
            </Link>
            <Link
              to="/search"
              className="flex-1 py-3 bg-white text-text-muted font-heading rounded-2xl border border-border hover:border-primary/50 transition-colors text-center"
            >
              Search More
            </Link>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-3xl px-4 py-8">
        <Link to={`/sitter/${sitter.id}`} className="inline-flex items-center gap-1 text-text-muted hover:text-primary transition-colors mb-6">
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          <span className="text-sm font-heading">Back to Profile</span>
        </Link>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-heading text-3xl text-text mb-8"
        >
          Book a Stay
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Form */}
          <div className="lg:col-span-3 space-y-6">
            {/* Sitter summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl p-5 shadow-card border border-border/50 flex items-center gap-4"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center text-primary font-heading text-lg flex-shrink-0">
                {initials}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-heading text-lg text-text">{sitter.name}</h3>
                <div className="flex items-center gap-3 text-sm text-text-muted">
                  <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 fill-accent text-accent" aria-hidden="true" /> {sitter.rating}</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" aria-hidden="true" /> {distance.toFixed(1)} mi</span>
                </div>
              </div>
            </motion.div>

            {/* Service type */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="bg-white rounded-3xl p-6 shadow-card border border-border/50"
            >
              <h2 className="font-heading text-lg text-text mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" aria-hidden="true" /> Service Type
              </h2>
              <div className="space-y-3">
                {SERVICES.map(service => (
                  <button
                    key={service.key}
                    type="button"
                    onClick={() => setServiceType(service.key)}
                    aria-pressed={serviceType === service.key}
                    className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all text-left ${
                      serviceType === service.key
                        ? 'bg-primary-50 border-primary/30'
                        : 'bg-white border-border hover:border-primary/20'
                    }`}
                  >
                    <div>
                      <p className={`font-heading ${serviceType === service.key ? 'text-primary' : 'text-text'}`}>
                        {service.label}
                      </p>
                      <p className="text-xs text-text-muted mt-0.5">{service.description}</p>
                    </div>
                    <p className="font-heading text-primary">
                      ${Math.round(sitter.pricePerNight * service.priceMultiplier)}/day
                    </p>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Dates */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-3xl p-6 shadow-card border border-border/50"
            >
              <h2 className="font-heading text-lg text-text mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" aria-hidden="true" /> Dates
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="booking-start-date" className="text-xs font-heading text-text-muted block mb-1.5">Start Date</label>
                  <input
                    id="booking-start-date"
                    type="date"
                    value={startDate}
                    onChange={e => setStartDate(e.target.value)}
                    required
                    aria-required="true"
                    className="w-full px-4 py-3 rounded-2xl border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-text"
                  />
                </div>
                <div>
                  <label htmlFor="booking-end-date" className="text-xs font-heading text-text-muted block mb-1.5">End Date</label>
                  <input
                    id="booking-end-date"
                    type="date"
                    value={endDate}
                    onChange={e => setEndDate(e.target.value)}
                    min={startDate}
                    required
                    aria-required="true"
                    className="w-full px-4 py-3 rounded-2xl border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-text"
                  />
                </div>
              </div>
            </motion.div>

            {/* Special instructions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-white rounded-3xl p-6 shadow-card border border-border/50"
            >
              <h2 className="font-heading text-lg text-text mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" aria-hidden="true" /> Special Instructions
              </h2>
              <label htmlFor="special-instructions" className="sr-only">Special instructions for the sitter</label>
              <textarea
                id="special-instructions"
                value={specialInstructions}
                onChange={e => setSpecialInstructions(e.target.value)}
                placeholder="Anything the sitter should know? Feeding schedule, medications, favorite toys..."
                rows={4}
                className="w-full px-4 py-3 rounded-2xl border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-text placeholder:text-text-light resize-none"
              />
            </motion.div>
          </div>

          {/* Price summary sidebar */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-3xl p-6 shadow-card border border-border/50 sticky top-24"
            >
              <h2 className="font-heading text-lg text-text mb-4">Price Summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-muted">
                    ${nightlyRate} x {totalDays} {serviceType === 'dropin' ? 'visit' : 'night'}{totalDays > 1 ? 's' : ''}
                  </span>
                  <span className="text-text font-heading">${subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Service fee</span>
                  <span className="text-text font-heading">${serviceFee}</span>
                </div>
                <hr className="border-border" />
                <div className="flex justify-between text-base">
                  <span className="font-heading text-text">Total</span>
                  <span className="font-heading text-primary text-xl">${total}</span>
                </div>
              </div>

              <button
                onClick={handleConfirm}
                disabled={!startDate || !endDate}
                className={`w-full mt-6 py-3.5 font-heading text-lg rounded-2xl transition-all ${
                  startDate && endDate
                    ? 'bg-primary text-white hover:bg-primary-600 shadow-card'
                    : 'bg-border text-text-light cursor-not-allowed'
                }`}
              >
                Confirm Booking
              </button>

              <div className="mt-4 flex items-start gap-2 text-xs text-text-muted">
                <Shield className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>You won't be charged until the sitter confirms. Free cancellation up to 48 hours before.</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
