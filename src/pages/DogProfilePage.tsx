import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, ChevronLeft, PawPrint, Check } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import StepIndicator from '../components/StepIndicator'
import { breedNames } from '../data/breeds'
import type { EnergyLevel, Sociability, AnxietyLevel, HomeType } from '../types'

const BREEDS = [...breedNames, 'Mixed Breed / Other']

type Step = 0 | 1 | 2 | 3

interface DogProfile {
  name: string
  breed: string
  age: string
  weight: string
  energyLevel: number
  sociability: number
  anxietyLevel: number
  specialNeeds: string[]
  homeType: string
  yardRequired: boolean
  otherPetsOk: boolean
}

/** Validation errors for the dog profile form. */
interface ValidationErrors {
  name?: string
  breed?: string
  age?: string
}

const STEP_LABELS = ['Basic Info', 'Temperament', 'Preferences', 'Review']

const specialNeedsOptions = [
  'Medication required',
  'Separation anxiety',
  'Reactive to other dogs',
  'Reactive to strangers',
  'Dietary restrictions',
  'Mobility issues',
  'Deaf or hard of hearing',
  'Blind or low vision',
]

function SliderField({ label, value, onChange, labels }: {
  label: string
  value: number
  onChange: (v: number) => void
  labels: [string, string, string]
}) {
  const sliderId = `slider-${label.toLowerCase().replace(/\s+/g, '-')}`
  return (
    <div>
      <label htmlFor={sliderId} className="font-heading text-sm text-text block mb-2">{label}</label>
      <input
        id={sliderId}
        type="range"
        min={1}
        max={5}
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="w-full accent-primary"
        aria-valuemin={1}
        aria-valuemax={5}
        aria-valuenow={value}
        aria-valuetext={`${value} out of 5`}
      />
      <div className="flex justify-between text-xs text-text-light mt-1">
        <span>{labels[0]}</span>
        <span>{labels[1]}</span>
        <span>{labels[2]}</span>
      </div>
    </div>
  )
}

export default function DogProfilePage() {
  const navigate = useNavigate()
  const { addDog } = useApp()
  const [step, setStep] = useState<Step>(0)
  const [profile, setProfile] = useState<DogProfile>({
    name: '',
    breed: '',
    age: '',
    weight: '',
    energyLevel: 3,
    sociability: 3,
    anxietyLevel: 2,
    specialNeeds: [],
    homeType: '',
    yardRequired: false,
    otherPetsOk: true,
  })
  const [errors, setErrors] = useState<ValidationErrors>({})

  const update = (fields: Partial<DogProfile>) => {
    setProfile(prev => ({ ...prev, ...fields }))
    // Clear validation errors for changed fields
    const clearedErrors: ValidationErrors = { ...errors }
    for (const key of Object.keys(fields)) {
      delete clearedErrors[key as keyof ValidationErrors]
    }
    setErrors(clearedErrors)
  }

  const toggleSpecialNeed = (need: string) => {
    setProfile(prev => ({
      ...prev,
      specialNeeds: prev.specialNeeds.includes(need)
        ? prev.specialNeeds.filter(n => n !== need)
        : [...prev.specialNeeds, need],
    }))
  }

  /** Validate step 0 fields and return whether the form can advance. */
  const validateStep0 = (): boolean => {
    const stepErrors: ValidationErrors = {}
    if (!profile.name.trim()) stepErrors.name = 'Dog name is required.'
    if (!profile.breed) stepErrors.breed = 'Please select a breed.'
    if (!profile.age) stepErrors.age = 'Please select an age range.'
    setErrors(stepErrors)
    return Object.keys(stepErrors).length === 0
  }

  const canProceed = () => {
    if (step === 0) return profile.name.trim() && profile.breed && profile.age
    return true
  }

  const handleSubmit = () => {
    // Map slider values to type-safe enums
    const energyMap: Record<number, EnergyLevel> = { 1: 'low', 2: 'low', 3: 'medium', 4: 'high', 5: 'high' }
    const sociabilityMap: Record<number, Sociability> = { 1: 'shy', 2: 'selective', 3: 'selective', 4: 'friendly', 5: 'very-friendly' }
    const anxietyMap: Record<number, AnxietyLevel> = { 1: 'none', 2: 'mild', 3: 'moderate', 4: 'moderate', 5: 'severe' }
    const homeTypeMap: Record<string, HomeType> = { 'House': 'house', 'Apartment': 'apartment', 'No preference': 'house' }

    // Parse age string to number
    const ageMap: Record<string, number> = { puppy: 0, young: 2, adult: 5, senior: 9 }
    const weightMap: Record<string, number> = { tiny: 5, small: 18, medium: 38, large: 65, xlarge: 100 }

    addDog({
      name: profile.name,
      breed: profile.breed,
      age: ageMap[profile.age] ?? 3,
      weight: weightMap[profile.weight] ?? 30,
      temperament: {
        energyLevel: energyMap[profile.energyLevel] ?? 'medium',
        sociability: sociabilityMap[profile.sociability] ?? 'friendly',
        anxietyLevel: anxietyMap[profile.anxietyLevel] ?? 'none',
        specialNeeds: profile.specialNeeds,
      },
      preferences: {
        homeType: homeTypeMap[profile.homeType] ?? 'house',
        yardRequired: profile.yardRequired,
        otherPetsOk: profile.otherPetsOk,
      },
    })
    navigate('/search')
  }

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? 100 : -100, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -100 : 100, opacity: 0 }),
  }

  const [direction, setDirection] = useState(1)

  const goNext = () => {
    if (step === 0 && !validateStep0()) return
    if (step < 3) {
      setDirection(1)
      setStep((step + 1) as Step)
    }
  }
  const goBack = () => {
    if (step > 0) {
      setDirection(-1)
      setStep((step - 1) as Step)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-2xl px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-heading text-3xl text-text mb-2">
            {profile.name ? `${profile.name}'s Profile` : 'Add Your Dog'}
          </h1>
          <p className="text-text-muted mb-8">
            Help us find the perfect sitter match for your pup.
          </p>
        </motion.div>

        {/* Step indicator - using shared StepIndicator component */}
        <div className="mb-8">
          <StepIndicator
            steps={STEP_LABELS.map(label => ({ label }))}
            currentStep={step}
          />
        </div>

        {/* Step content */}
        <div className="bg-white rounded-3xl p-8 shadow-card border border-border/50 min-h-[400px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              {step === 0 && (
                <div className="space-y-5">
                  <h2 className="font-heading text-xl text-text mb-4">Basic Information</h2>
                  <div>
                    <label htmlFor="dog-name" className="font-heading text-sm text-text block mb-1.5">Dog's Name *</label>
                    <input
                      id="dog-name"
                      type="text"
                      value={profile.name}
                      onChange={e => update({ name: e.target.value })}
                      placeholder="e.g. Luna"
                      required
                      aria-required="true"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'dog-name-error' : undefined}
                      className={`w-full px-4 py-3 rounded-2xl border focus:ring-2 focus:ring-primary/20 outline-none text-text placeholder:text-text-light ${errors.name ? 'border-accent focus:border-accent' : 'border-border focus:border-primary'}`}
                    />
                    {errors.name && <p id="dog-name-error" className="text-accent text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="dog-breed" className="font-heading text-sm text-text block mb-1.5">Breed *</label>
                    <select
                      id="dog-breed"
                      value={profile.breed}
                      onChange={e => update({ breed: e.target.value })}
                      required
                      aria-required="true"
                      aria-invalid={!!errors.breed}
                      aria-describedby={errors.breed ? 'dog-breed-error' : undefined}
                      className={`w-full px-4 py-3 rounded-2xl border outline-none text-text appearance-none bg-white ${errors.breed ? 'border-accent focus:border-accent' : 'border-border focus:border-primary'}`}
                    >
                      <option value="">Select a breed...</option>
                      {BREEDS.map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                    {errors.breed && <p id="dog-breed-error" className="text-accent text-xs mt-1">{errors.breed}</p>}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="dog-age" className="font-heading text-sm text-text block mb-1.5">Age *</label>
                      <select
                        id="dog-age"
                        value={profile.age}
                        onChange={e => update({ age: e.target.value })}
                        required
                        aria-required="true"
                        aria-invalid={!!errors.age}
                        aria-describedby={errors.age ? 'dog-age-error' : undefined}
                        className={`w-full px-4 py-3 rounded-2xl border outline-none text-text appearance-none bg-white ${errors.age ? 'border-accent focus:border-accent' : 'border-border focus:border-primary'}`}
                      >
                        <option value="">Select...</option>
                        <option value="puppy">Puppy (0-1 yr)</option>
                        <option value="young">Young (1-3 yrs)</option>
                        <option value="adult">Adult (3-7 yrs)</option>
                        <option value="senior">Senior (7+ yrs)</option>
                      </select>
                      {errors.age && <p id="dog-age-error" className="text-accent text-xs mt-1">{errors.age}</p>}
                    </div>
                    <div>
                      <label htmlFor="dog-weight" className="font-heading text-sm text-text block mb-1.5">Weight</label>
                      <select
                        id="dog-weight"
                        value={profile.weight}
                        onChange={e => update({ weight: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl border border-border focus:border-primary outline-none text-text appearance-none bg-white"
                      >
                        <option value="">Select...</option>
                        <option value="tiny">Tiny (0-10 lbs)</option>
                        <option value="small">Small (10-25 lbs)</option>
                        <option value="medium">Medium (25-50 lbs)</option>
                        <option value="large">Large (50-80 lbs)</option>
                        <option value="xlarge">X-Large (80+ lbs)</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="dog-photo" className="font-heading text-sm text-text block mb-1.5">Photo</label>
                    <label htmlFor="dog-photo" className="block w-full border-2 border-dashed border-border rounded-2xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer" role="button" tabIndex={0} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); document.getElementById('dog-photo')?.click() } }}>
                      <input id="dog-photo" type="file" accept="image/jpeg,image/png" className="sr-only" aria-label="Upload dog photo" />
                      <PawPrint className="w-8 h-8 mx-auto text-text-light mb-2" aria-hidden="true" />
                      <p className="text-sm text-text-muted">Click or drag to upload a photo</p>
                      <p className="text-xs text-text-light mt-1">JPG, PNG up to 5MB</p>
                    </label>
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-6">
                  <h2 className="font-heading text-xl text-text mb-4">Temperament</h2>
                  <SliderField
                    label="Energy Level"
                    value={profile.energyLevel}
                    onChange={v => update({ energyLevel: v })}
                    labels={['Couch potato', 'Moderate', 'Energizer bunny']}
                  />
                  <SliderField
                    label="Sociability"
                    value={profile.sociability}
                    onChange={v => update({ sociability: v })}
                    labels={['Prefers solo', 'Selective', 'Social butterfly']}
                  />
                  <SliderField
                    label="Anxiety Level"
                    value={profile.anxietyLevel}
                    onChange={v => update({ anxietyLevel: v })}
                    labels={['Very calm', 'Sometimes anxious', 'Highly anxious']}
                  />
                  <div>
                    <label className="font-heading text-sm text-text block mb-3">Special Needs</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {specialNeedsOptions.map(need => (
                        <button
                          key={need}
                          type="button"
                          onClick={() => toggleSpecialNeed(need)}
                          aria-pressed={profile.specialNeeds.includes(need)}
                          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm text-left transition-all ${
                            profile.specialNeeds.includes(need)
                              ? 'bg-primary-50 text-primary border-primary/30'
                              : 'bg-surface text-text-muted border-border hover:border-primary/30'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded-md border flex items-center justify-center flex-shrink-0 ${
                            profile.specialNeeds.includes(need) ? 'bg-primary border-primary' : 'border-border'
                          }`}>
                            {profile.specialNeeds.includes(need) && <Check className="w-3 h-3 text-white" aria-hidden="true" />}
                          </div>
                          {need}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <h2 className="font-heading text-xl text-text mb-4">Sitter Preferences</h2>
                  <div>
                    <label className="font-heading text-sm text-text block mb-2">Preferred Home Type</label>
                    <div className="grid grid-cols-3 gap-3">
                      {['House', 'Apartment', 'No preference'].map(type => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => update({ homeType: type })}
                          className={`py-3 rounded-2xl border text-sm font-heading transition-all ${
                            profile.homeType === type
                              ? 'bg-primary text-white border-primary'
                              : 'bg-white text-text-muted border-border hover:border-primary/50'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="font-heading text-sm text-text block mb-2">Yard Required?</label>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { label: 'Yes, must have a yard', value: true },
                        { label: 'Not necessary', value: false },
                      ].map(opt => (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => update({ yardRequired: opt.value })}
                          className={`py-3 rounded-2xl border text-sm font-heading transition-all ${
                            profile.yardRequired === opt.value
                              ? 'bg-primary text-white border-primary'
                              : 'bg-white text-text-muted border-border hover:border-primary/50'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="font-heading text-sm text-text block mb-2">OK with other pets in the home?</label>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { label: 'Yes, that\'s fine', value: true },
                        { label: 'No, prefer solo', value: false },
                      ].map(opt => (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => update({ otherPetsOk: opt.value })}
                          className={`py-3 rounded-2xl border text-sm font-heading transition-all ${
                            profile.otherPetsOk === opt.value
                              ? 'bg-primary text-white border-primary'
                              : 'bg-white text-text-muted border-border hover:border-primary/50'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-5">
                  <h2 className="font-heading text-xl text-text mb-4">Review Profile</h2>
                  <div className="bg-surface rounded-2xl p-6 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-text-light font-heading uppercase tracking-wider">Name</p>
                        <p className="text-text font-heading mt-0.5">{profile.name || '—'}</p>
                      </div>
                      <div>
                        <p className="text-xs text-text-light font-heading uppercase tracking-wider">Breed</p>
                        <p className="text-text font-heading mt-0.5">{profile.breed || '—'}</p>
                      </div>
                      <div>
                        <p className="text-xs text-text-light font-heading uppercase tracking-wider">Age</p>
                        <p className="text-text font-heading mt-0.5 capitalize">{profile.age || '—'}</p>
                      </div>
                      <div>
                        <p className="text-xs text-text-light font-heading uppercase tracking-wider">Weight</p>
                        <p className="text-text font-heading mt-0.5 capitalize">{profile.weight || '—'}</p>
                      </div>
                    </div>
                    <hr className="border-border" />
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <p className="text-xs text-text-light font-heading uppercase tracking-wider">Energy</p>
                        <p className="text-text font-heading mt-0.5">{profile.energyLevel}/5</p>
                      </div>
                      <div>
                        <p className="text-xs text-text-light font-heading uppercase tracking-wider">Social</p>
                        <p className="text-text font-heading mt-0.5">{profile.sociability}/5</p>
                      </div>
                      <div>
                        <p className="text-xs text-text-light font-heading uppercase tracking-wider">Anxiety</p>
                        <p className="text-text font-heading mt-0.5">{profile.anxietyLevel}/5</p>
                      </div>
                    </div>
                    {profile.specialNeeds.length > 0 && (
                      <>
                        <hr className="border-border" />
                        <div>
                          <p className="text-xs text-text-light font-heading uppercase tracking-wider mb-2">Special Needs</p>
                          <div className="flex flex-wrap gap-1.5">
                            {profile.specialNeeds.map(need => (
                              <span key={need} className="text-xs bg-accent-50 text-accent-600 px-2.5 py-1 rounded-xl">
                                {need}
                              </span>
                            ))}
                          </div>
                        </div>
                      </>
                    )}
                    <hr className="border-border" />
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <p className="text-xs text-text-light font-heading uppercase tracking-wider">Home</p>
                        <p className="text-text font-heading mt-0.5">{profile.homeType || 'Any'}</p>
                      </div>
                      <div>
                        <p className="text-xs text-text-light font-heading uppercase tracking-wider">Yard</p>
                        <p className="text-text font-heading mt-0.5">{profile.yardRequired ? 'Required' : 'Optional'}</p>
                      </div>
                      <div>
                        <p className="text-xs text-text-light font-heading uppercase tracking-wider">Other Pets</p>
                        <p className="text-text font-heading mt-0.5">{profile.otherPetsOk ? 'OK' : 'No'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation buttons */}
        <div className="flex justify-between mt-6">
          <button
            onClick={goBack}
            disabled={step === 0}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-heading transition-all ${
              step === 0
                ? 'text-text-light cursor-not-allowed'
                : 'text-text-muted hover:text-text bg-white border border-border hover:border-primary/30'
            }`}
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            Back
          </button>
          {step < 3 ? (
            <button
              onClick={goNext}
              disabled={!canProceed()}
              className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-heading transition-all ${
                canProceed()
                  ? 'bg-primary text-white hover:bg-primary-600 shadow-card'
                  : 'bg-border text-text-light cursor-not-allowed'
              }`}
            >
              Next
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex items-center gap-2 px-8 py-3 bg-primary text-white font-heading rounded-2xl hover:bg-primary-600 shadow-card transition-all"
            >
              Save Profile
              <Check className="w-5 h-5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
