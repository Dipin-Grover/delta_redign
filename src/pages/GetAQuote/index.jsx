import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ArrowRight, ArrowLeft, Send } from 'lucide-react'
import { fadeUp, viewportConfig } from '../../utils/motionVariants'

const steps = [
  {
    id: 1,
    title: 'What do you need?',
    subtitle: 'Select all services that apply',
    type: 'multi',
    options: ['Web Development', 'Mobile App', 'Software Development', 'UI/UX Design', 'SEO & Marketing', 'Cloud & DevOps']
  },
  {
    id: 2,
    title: 'What\'s your timeline?',
    subtitle: 'When do you need this delivered?',
    type: 'single',
    options: ['ASAP (within 1 month)', '1–3 months', '3–6 months', '6+ months', 'Not sure yet']
  },
  {
    id: 3,
    title: 'What\'s your budget?',
    subtitle: 'Helps us scope the right solution for you',
    type: 'single',
    options: ['Under $10K', '$10K – $30K', '$30K – $75K', '$75K – $150K', '$150K+', 'Tell me what it takes']
  },
  {
    id: 4,
    title: 'About your project',
    subtitle: 'A few details to personalize your quote',
    type: 'form'
  }
]

export default function GetAQuotePage() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({ services: [], timeline: '', budget: '', name: '', email: '', details: '' })
  const [submitted, setSubmitted] = useState(false)

  const current = steps[step]

  const toggleService = (opt) => {
    setAnswers(a => ({
      ...a,
      services: a.services.includes(opt) ? a.services.filter(s => s !== opt) : [...a.services, opt]
    }))
  }

  const selectSingle = (field, val) => {
    setAnswers(a => ({ ...a, [field]: val }))
  }

  const canProceed = () => {
    if (step === 0) return answers.services.length > 0
    if (step === 1) return !!answers.timeline
    if (step === 2) return !!answers.budget
    if (step === 3) return !!answers.name && !!answers.email
    return false
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="min-h-screen pt-32 pb-20 relative overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
      <div className="mesh-bg" />
      <div className="container relative z-10 max-w-2xl mx-auto">
        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 rounded-full mx-auto flex items-center justify-center mb-6"
                 style={{ background: 'var(--brand-light)' }}>
              <Check size={40} style={{ color: 'var(--brand-primary)' }} />
            </div>
            <h1 className="text-3xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Quote request sent!</h1>
            <p className="text-lg mb-8" style={{ color: 'var(--text-muted)' }}>
              We'll review your requirements and send you a detailed proposal within 24 hours.
            </p>
            <div className="p-6 rounded-2xl surface text-left space-y-3 mb-8" style={{ boxShadow: 'var(--shadow-md)' }}>
              <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'var(--text-faint)' }}>Summary</p>
              {answers.services.length > 0 && <p className="text-sm"><span className="font-medium" style={{ color: 'var(--text-primary)' }}>Services:</span> <span style={{ color: 'var(--text-muted)' }}>{answers.services.join(', ')}</span></p>}
              {answers.timeline && <p className="text-sm"><span className="font-medium" style={{ color: 'var(--text-primary)' }}>Timeline:</span> <span style={{ color: 'var(--text-muted)' }}>{answers.timeline}</span></p>}
              {answers.budget && <p className="text-sm"><span className="font-medium" style={{ color: 'var(--text-primary)' }}>Budget:</span> <span style={{ color: 'var(--text-muted)' }}>{answers.budget}</span></p>}
            </div>
          </motion.div>
        ) : (
          <>
            {/* Header */}
            <div className="text-center mb-10">
              <span className="badge badge-brand mb-4 inline-flex">Get a Quote</span>
              <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Build your project brief</h1>
              <p className="text-base" style={{ color: 'var(--text-muted)' }}>4 quick steps to a personalized proposal</p>
            </div>

            {/* Progress */}
            <div className="flex items-center gap-2 mb-10">
              {steps.map((s, i) => (
                <React.Fragment key={s.id}>
                  <div
                    className="flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold transition-all"
                    style={{
                      background: i <= step ? 'var(--brand-primary)' : 'var(--surface-2)',
                      color: i <= step ? '#fff' : 'var(--text-faint)',
                      border: i <= step ? 'none' : '1px solid var(--surface-border)'
                    }}
                  >
                    {i < step ? <Check size={13} /> : i + 1}
                  </div>
                  {i < steps.length - 1 && (
                    <div className="flex-1 h-0.5 rounded-full transition-all"
                         style={{ background: i < step ? 'var(--brand-primary)' : 'var(--surface-border)' }} />
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Step content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.35 }}
                className="p-8 rounded-3xl surface"
                style={{ boxShadow: 'var(--shadow-xl)' }}
              >
                <p className="text-xs font-medium tracking-widest uppercase mb-1" style={{ color: 'var(--brand-primary)' }}>
                  Step {step + 1} of {steps.length}
                </p>
                <h2 className="text-2xl font-bold mb-1.5" style={{ color: 'var(--text-primary)' }}>{current.title}</h2>
                <p className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>{current.subtitle}</p>

                {current.type === 'multi' && (
                  <div className="grid grid-cols-2 gap-3">
                    {current.options.map(opt => {
                      const sel = answers.services.includes(opt)
                      return (
                        <button
                          key={opt}
                          onClick={() => toggleService(opt)}
                          className="flex items-center gap-3 p-4 rounded-xl text-left transition-all"
                          style={{
                            border: sel ? '2px solid var(--brand-primary)' : '1px solid var(--surface-border)',
                            background: sel ? 'var(--brand-light)' : 'var(--surface-2)',
                          }}
                        >
                          <div className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0"
                               style={{ background: sel ? 'var(--brand-primary)' : 'var(--surface-border)', border: sel ? 'none' : '1px solid var(--surface-border-strong)' }}>
                            {sel && <Check size={11} className="text-white" />}
                          </div>
                          <span className="text-sm font-medium" style={{ color: sel ? 'var(--brand-secondary)' : 'var(--text-secondary)' }}>{opt}</span>
                        </button>
                      )
                    })}
                  </div>
                )}

                {current.type === 'single' && (
                  <div className="space-y-2.5">
                    {current.options.map(opt => {
                      const field = step === 1 ? 'timeline' : 'budget'
                      const sel = answers[field] === opt
                      return (
                        <button
                          key={opt}
                          onClick={() => selectSingle(field, opt)}
                          className="w-full flex items-center gap-3 p-4 rounded-xl text-left transition-all"
                          style={{
                            border: sel ? '2px solid var(--brand-primary)' : '1px solid var(--surface-border)',
                            background: sel ? 'var(--brand-light)' : 'var(--surface-2)',
                          }}
                        >
                          <div className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                               style={{ border: `2px solid ${sel ? 'var(--brand-primary)' : 'var(--surface-border-strong)'}` }}>
                            {sel && <div className="w-2 h-2 rounded-full" style={{ background: 'var(--brand-primary)' }} />}
                          </div>
                          <span className="text-sm font-medium" style={{ color: sel ? 'var(--brand-secondary)' : 'var(--text-secondary)' }}>{opt}</span>
                        </button>
                      )
                    })}
                  </div>
                )}

                {current.type === 'form' && (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>Full Name *</label>
                        <input className="input" required placeholder="Alex Johnson" value={answers.name} onChange={e => setAnswers(a => ({...a, name: e.target.value}))} />
                      </div>
                      <div>
                        <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>Email *</label>
                        <input type="email" className="input" required placeholder="alex@company.com" value={answers.email} onChange={e => setAnswers(a => ({...a, email: e.target.value}))} />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>Project Details (optional)</label>
                      <textarea className="input" rows={4} placeholder="Tell us more about your vision, goals, or specific requirements..." value={answers.details} onChange={e => setAnswers(a => ({...a, details: e.target.value}))} />
                    </div>
                    <button type="submit" className="btn btn-primary w-full justify-center gap-2 btn-lg">
                      <Send size={17} /> Submit Quote Request
                    </button>
                  </form>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            {current.type !== 'form' && (
              <div className="flex items-center justify-between mt-6">
                <button
                  onClick={() => setStep(s => s - 1)}
                  disabled={step === 0}
                  className="btn btn-ghost flex items-center gap-2 disabled:opacity-40"
                >
                  <ArrowLeft size={15} /> Back
                </button>
                <button
                  onClick={() => setStep(s => s + 1)}
                  disabled={!canProceed()}
                  className="btn btn-primary flex items-center gap-2 disabled:opacity-50"
                >
                  Continue <ArrowRight size={15} />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}
