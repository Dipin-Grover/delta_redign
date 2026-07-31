import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import SectionHeader from '../../../components/ui/SectionHeader'
import { testimonials } from '../../../data/index'
import { fadeUp, viewportConfig } from '../../../utils/motionVariants'

export default function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(1)

  const next = () => {
    setDirection(1)
    setActive(i => (i + 1) % testimonials.length)
  }

  const prev = () => {
    setDirection(-1)
    setActive(i => (i - 1 + testimonials.length) % testimonials.length)
  }

  const current = testimonials[active]

  const slideVariants = {
    enter: { opacity: 0, x: direction * 40 },
    center: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } },
    exit: { opacity: 0, x: direction * -40, transition: { duration: 0.3, ease: [0.4, 0, 1, 1] } }
  }

  return (
    <section className="section-lg" style={{ background: 'var(--bg-primary)' }}>
      <div className="container">
        <SectionHeader
          eyebrow="Testimonials"
          heading="What our clients say"
          description="Don't take our word for it — here's what the teams we've built with have to say."
          className="mb-14"
        />

        <div className="max-w-3xl mx-auto">
          {/* Main testimonial card */}
          <div
            className="relative overflow-hidden rounded-3xl p-8 md:p-12"
            style={{
              background: 'var(--surface-1)',
              border: '1px solid var(--surface-border)',
              boxShadow: 'var(--shadow-xl)'
            }}
          >
            {/* Quote icon */}
            <div
              className="absolute top-6 right-8 opacity-10"
              style={{ color: 'var(--brand-primary)' }}
            >
              <Quote size={60} />
            </div>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={active}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array(current.rating).fill(0).map((_, i) => (
                    <Star key={i} size={16} className="fill-current" style={{ color: '#F59E0B' }} />
                  ))}
                </div>

                {/* Quote */}
                <blockquote
                  className="text-lg md:text-xl leading-relaxed mb-8 font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  "{current.text}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                    style={{ background: 'var(--brand-primary)' }}
                  >
                    {current.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                      {current.name}
                    </div>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {current.role} · {current.company}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > active ? 1 : -1); setActive(i) }}
                  className="h-2 rounded-full transition-all duration-300"
                  style={{
                    width: i === active ? '24px' : '8px',
                    background: i === active ? 'var(--brand-primary)' : 'var(--surface-border-strong)'
                  }}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            {/* Arrow controls */}
            <div className="flex gap-2">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all"
                style={{
                  border: '1px solid var(--surface-border)',
                  background: 'var(--surface-1)',
                  color: 'var(--text-muted)'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = 'var(--brand-primary)'
                  e.currentTarget.style.borderColor = 'var(--brand-primary)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = 'var(--text-muted)'
                  e.currentTarget.style.borderColor = 'var(--surface-border)'
                }}
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all"
                style={{
                  background: 'var(--brand-primary)',
                  color: '#ffffff'
                }}
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Mini testimonial avatars */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                onClick={() => { setDirection(i > active ? 1 : -1); setActive(i) }}
                className="transition-all duration-300"
                style={{ opacity: i === active ? 1 : 0.4 }}
              >
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold text-white transition-all"
                  style={{
                    background: 'var(--brand-primary)',
                    transform: i === active ? 'scale(1.15)' : 'scale(1)',
                    boxShadow: i === active ? 'var(--shadow-brand)' : 'none'
                  }}
                >
                  {t.avatar}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
