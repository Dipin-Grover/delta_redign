import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Heart, Coffee, Zap, Globe, BookOpen, Award, ChevronDown,
  ArrowRight, MapPin, Clock, Briefcase
} from 'lucide-react'
import SectionHeader from '../../components/ui/SectionHeader'
import CTASection from '../Home/CTASection'
import { openPositions } from '../../data/index'
import { fadeUp, staggerContainer, viewportConfig } from '../../utils/motionVariants'

const benefits = [
  { icon: Heart, title: 'Health & Wellness', desc: 'Full medical, dental, and mental health coverage for you and your family.' },
  { icon: Coffee, title: 'Remote Flexible', desc: 'Work where you do your best thinking — remote-first with optional hybrid.' },
  { icon: Zap, title: 'Fast Growth', desc: 'Structured career ladders, mentorship, and clear promotion paths.' },
  { icon: Globe, title: 'Work Globally', desc: 'International projects across 12+ countries and diverse industries.' },
  { icon: BookOpen, title: 'Learning Budget', desc: '$2,000/year for courses, conferences, books, and certifications.' },
  { icon: Award, title: 'Equity & Bonuses', desc: 'Competitive salaries with performance bonuses and equity options.' },
]

function ApplicationForm({ position, onClose }) {
  const [form, setForm] = useState({ name: '', email: '', portfolio: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="w-full max-w-lg rounded-2xl p-8"
        style={{ background: 'var(--surface-1)', border: '1px solid var(--surface-border)' }}
        onClick={e => e.stopPropagation()}
      >
        {sent ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-4"
                 style={{ background: 'var(--brand-light)' }}>
              <Award size={28} style={{ color: 'var(--brand-primary)' }} />
            </div>
            <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Application Sent!</h3>
            <p className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>We'll review your application and get back within 5 business days.</p>
            <button onClick={onClose} className="btn btn-primary">Close</button>
          </div>
        ) : (
          <>
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>Apply for {position}</h3>
                <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Fill in the form and we'll be in touch</p>
              </div>
              <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-[var(--hover-overlay)] transition-colors" style={{ color: 'var(--text-muted)' }}>×</button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>Full Name</label>
                  <input className="input" placeholder="Alex Johnson" required value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>Email</label>
                  <input type="email" className="input" placeholder="alex@example.com" required value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>Portfolio / LinkedIn</label>
                <input className="input" placeholder="https://yoursite.com" value={form.portfolio} onChange={e => setForm(f => ({...f, portfolio: e.target.value}))} />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>Why do you want to join Delta IT?</label>
                <textarea className="input" rows={3} required value={form.message} onChange={e => setForm(f => ({...f, message: e.target.value}))} placeholder="Tell us about yourself..." />
              </div>
              <button type="submit" className="btn btn-primary w-full justify-center">Submit Application</button>
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  )
}

export default function CareersPage() {
  const [applying, setApplying] = useState(null)

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
        <div className="mesh-bg" />
        <div className="container relative z-10 text-center max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="badge badge-brand mb-6 inline-flex">Careers</span>
            <h1 className="font-bold tracking-tight leading-tight mb-6"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--text-primary)' }}>
              Build the products
              <br /><span className="gradient-text">that shape tomorrow</span>
            </h1>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Join a team of 80+ engineers, designers, and product thinkers who care deeply about craft, quality, and each other.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <SectionHeader eyebrow="Benefits" heading="Life at Delta IT" className="mb-12" />
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {benefits.map(b => (
              <motion.div
                key={b.title}
                variants={fadeUp}
                className="flex gap-4 p-5 rounded-2xl surface card-hover"
                style={{ boxShadow: 'var(--shadow-sm)' }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                     style={{ background: 'var(--brand-light)', border: '1px solid rgba(5,150,105,0.2)' }}>
                  <b.icon size={17} style={{ color: 'var(--brand-primary)' }} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>{b.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{b.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Open positions */}
      <section className="section" style={{ background: 'var(--bg-primary)' }}>
        <div className="container">
          <SectionHeader
            eyebrow="Open Positions"
            heading="Where do you fit?"
            description="We're always looking for talented people. Even if you don't see a perfect match, reach out."
            className="mb-12"
          />
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainer}
            className="space-y-3 max-w-3xl mx-auto"
          >
            {openPositions.map((pos, i) => (
              <motion.div
                key={pos.title}
                variants={fadeUp}
                className="flex items-center justify-between gap-4 p-5 rounded-2xl surface group"
                style={{
                  boxShadow: 'var(--shadow-sm)',
                  transition: 'border-color 0.2s, box-shadow 0.2s'
                }}
              >
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>{pos.title}</h3>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="flex items-center gap-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                      <Briefcase size={11} /> {pos.department}
                    </span>
                    <span className="flex items-center gap-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                      <MapPin size={11} /> {pos.location}
                    </span>
                    <span className="flex items-center gap-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                      <Clock size={11} /> {pos.type}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setApplying(pos.title)}
                  className="btn btn-primary btn-sm flex-shrink-0"
                >
                  Apply <ArrowRight size={13} />
                </button>
              </motion.div>
            ))}
          </motion.div>
          <p className="text-center mt-8 text-sm" style={{ color: 'var(--text-muted)' }}>
            Don't see your role?{' '}
            <a href="mailto:careers@deltait.com" className="font-medium" style={{ color: 'var(--brand-primary)' }}>
              Send us your CV anyway
            </a>
          </p>
        </div>
      </section>

      <CTASection />

      {/* Application modal */}
      <AnimatePresence>
        {applying && (
          <ApplicationForm position={applying} onClose={() => setApplying(null)} />
        )}
      </AnimatePresence>
    </>
  )
}
