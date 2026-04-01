import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { useParams, Link } from 'react-router-dom'
import { Star, MapPin, Shield, Clock, Heart, ChevronLeft, Calendar, CheckCircle } from 'lucide-react'
import { mockSitters, mockReviews } from '../data/mockData'
import { useApp } from '../context/AppContext'
import { calculateMatchScore } from '../lib/matchingEngine'
import { calculateDistance, DEFAULT_USER_LAT, DEFAULT_USER_LNG } from '../lib/utils'

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default function SitterProfilePage() {
  const { id } = useParams<{ id: string }>()
  const { selectedDog } = useApp()

  const sitter = mockSitters.find(s => s.id === id) || mockSitters[0]

  const sitterReviews = mockReviews.filter(r => r.sitterId === sitter.id)

  const { matchScore, distance } = useMemo(() => {
    const dist = calculateDistance(
      DEFAULT_USER_LAT,
      DEFAULT_USER_LNG,
      sitter.location.lat,
      sitter.location.lng
    )
    let score = 0
    if (selectedDog) {
      const breakdown = calculateMatchScore(selectedDog, sitter, dist)
      score = breakdown.total
    }
    return { matchScore: score, distance: dist }
  }, [sitter, selectedDog])

  // Determine which days of the week the sitter has availability
  const availableDays = useMemo(() => {
    const daySet = new Set<string>()
    sitter.availability.forEach(dateStr => {
      const date = new Date(dateStr + 'T12:00:00')
      const dayName = DAY_NAMES[date.getDay()]
      daySet.add(dayName)
    })
    return daySet
  }, [sitter.availability])

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-8">
        {/* Back link */}
        <Link to="/search" className="inline-flex items-center gap-1 text-text-muted hover:text-primary transition-colors mb-6">
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          <span className="text-sm font-heading">Back to Search</span>
        </Link>

        {/* Profile header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-8 shadow-card border border-border/50 mb-6"
        >
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-primary-50 flex items-center justify-center text-primary font-heading text-3xl flex-shrink-0">
              {sitter.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h1 className="font-heading text-2xl sm:text-3xl text-text">{sitter.name}</h1>
                  <div className="flex items-center gap-3 mt-1 text-sm text-text-muted">
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-accent text-accent" aria-hidden="true" /> {sitter.rating} ({sitter.reviewCount} reviews)
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" aria-hidden="true" /> {distance.toFixed(1)} mi away
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {selectedDog && (
                    <div className="bg-primary-50 text-primary px-4 py-2 rounded-2xl font-heading text-lg">
                      {matchScore}% Match
                    </div>
                  )}
                </div>
              </div>
              <p className="mt-4 text-text-muted leading-relaxed">{sitter.bio}</p>
            </div>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-border">
            <div className="text-center">
              <p className="font-heading text-xl text-primary">${sitter.pricePerNight}</p>
              <p className="text-xs text-text-muted mt-0.5">per night</p>
            </div>
            <div className="text-center">
              <p className="font-heading text-xl text-text">{sitter.reviewCount}</p>
              <p className="text-xs text-text-muted mt-0.5">reviews</p>
            </div>
            <div className="text-center">
              <p className="font-heading text-xl text-text">{Math.round(sitter.responseRate * 100)}%</p>
              <p className="text-xs text-text-muted mt-0.5">response rate</p>
            </div>
            <div className="text-center">
              <p className="font-heading text-xl text-text">{sitter.yearsExperience} yrs</p>
              <p className="text-xs text-text-muted mt-0.5">experience</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Breed experience */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-3xl p-6 shadow-card border border-border/50"
            >
              <h2 className="font-heading text-lg text-text mb-4 flex items-center gap-2">
                <Heart className="w-5 h-5 text-accent" aria-hidden="true" /> Breed Experience
              </h2>
              <div className="flex flex-wrap gap-2">
                {sitter.breedExperience.map(breed => (
                  <span key={breed} className="px-3 py-1.5 bg-primary-50 text-primary text-sm rounded-xl font-heading">
                    {breed}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Availability */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-white rounded-3xl p-6 shadow-card border border-border/50"
            >
              <h2 className="font-heading text-lg text-text mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" aria-hidden="true" /> Availability
              </h2>
              <div className="grid grid-cols-7 gap-2">
                {DAY_NAMES.map(day => {
                  const available = availableDays.has(day)
                  return (
                    <div
                      key={day}
                      role="status"
                      aria-label={`${day}: ${available ? 'available' : 'unavailable'}`}
                      className={`text-center py-3 rounded-xl text-sm font-heading ${
                        available
                          ? 'bg-primary-50 text-primary border border-primary/20'
                          : 'bg-surface text-text-light border border-border'
                      }`}
                    >
                      {day}
                    </div>
                  )
                })}
              </div>
              <p className="text-xs text-text-muted mt-3">
                {sitter.availability.length} dates available this month. Confirm specific dates when booking.
              </p>
            </motion.div>

            {/* Home details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.17 }}
              className="bg-white rounded-3xl p-6 shadow-card border border-border/50"
            >
              <h2 className="font-heading text-lg text-text mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" aria-hidden="true" /> Home Details
              </h2>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-text-muted">Home type</p>
                  <p className="font-heading text-text capitalize">{sitter.homeType}</p>
                </div>
                <div>
                  <p className="text-text-muted">Yard</p>
                  <p className="font-heading text-text">{sitter.hasYard ? 'Yes, fenced yard' : 'No yard'}</p>
                </div>
                <div>
                  <p className="text-text-muted">Other pets</p>
                  <p className="font-heading text-text">{sitter.otherPets.length > 0 ? sitter.otherPets.join(', ') : 'None'}</p>
                </div>
                <div>
                  <p className="text-text-muted">Location</p>
                  <p className="font-heading text-text">{sitter.location.neighborhood}, {sitter.location.city}</p>
                </div>
              </div>
            </motion.div>

            {/* Reviews */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-3xl p-6 shadow-card border border-border/50"
            >
              <h2 className="font-heading text-lg text-text mb-4 flex items-center gap-2">
                <Star className="w-5 h-5 fill-accent text-accent" aria-hidden="true" /> Reviews ({sitterReviews.length})
              </h2>
              {sitterReviews.length > 0 ? (
                <div className="space-y-5">
                  {sitterReviews.map((review, i) => (
                    <div key={review.id} className={i > 0 ? 'pt-5 border-t border-border' : ''}>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-heading text-text">{review.ownerName}</p>
                          <p className="text-xs text-text-muted">{review.dogBreed}</p>
                        </div>
                        <div className="flex items-center gap-1" role="img" aria-label={`${review.rating} out of 5 stars`}>
                          {Array.from({ length: review.rating }).map((_, j) => (
                            <Star key={j} className="w-3.5 h-3.5 fill-accent text-accent" aria-hidden="true" />
                          ))}
                          <span className="text-xs text-text-light ml-2">{review.date}</span>
                        </div>
                      </div>
                      <p className="mt-2 text-sm text-text-muted leading-relaxed">{review.text}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-text-muted text-sm">No reviews yet for this sitter.</p>
              )}
            </motion.div>
          </div>

          {/* Right column - Booking CTA */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="bg-white rounded-3xl p-6 shadow-card border border-border/50 sticky top-24"
            >
              <div className="text-center mb-4">
                <p className="font-heading text-3xl text-primary">${sitter.pricePerNight}</p>
                <p className="text-sm text-text-muted">per night</p>
              </div>
              <Link
                to={`/booking/${sitter.id}`}
                className="block w-full text-center py-3.5 bg-primary text-white font-heading text-lg rounded-2xl hover:bg-primary-600 transition-colors shadow-card"
              >
                Book This Sitter
              </Link>
              <div className="mt-5 space-y-3">
                <div className="flex items-center gap-2.5 text-sm text-text-muted">
                  <Shield className="w-4 h-4 text-primary flex-shrink-0" aria-hidden="true" />
                  <span>Verified identity & background check</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-text-muted">
                  <Clock className="w-4 h-4 text-primary flex-shrink-0" aria-hidden="true" />
                  <span>Response rate: {Math.round(sitter.responseRate * 100)}%</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-text-muted">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" aria-hidden="true" />
                  <span className="capitalize">{sitter.homeType}{sitter.hasYard ? ' with fenced yard' : ''}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
