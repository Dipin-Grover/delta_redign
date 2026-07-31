import React from 'react'
import { motion } from 'framer-motion'
import { Search, FlaskConical, Pencil, Code, TestTube, Rocket, LifeBuoy } from 'lucide-react'
import SectionHeader from '../../../components/ui/SectionHeader'
import { process } from '../../../data/index'
import { viewportConfig, staggerContainer, fadeUp } from '../../../utils/motionVariants'

const stepIcons = [Search, FlaskConical, Pencil, Code, TestTube, Rocket, LifeBuoy]

export default function ProcessSection() {
  return (
    <section className="section-lg" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <SectionHeader
          eyebrow="Our Process"
          heading="How we bring ideas to life"
          description="A proven 7-step methodology that ensures predictable delivery, quality output, and long-term success."
          className="mb-16"
        />

        {/* Desktop horizontal timeline */}
        <div className="hidden lg:block">
          {/* Timeline connector */}
          <div className="relative mb-8">
            <div
              className="absolute top-6 left-[calc(100%/14)] right-[calc(100%/14)] h-[1px]"
              style={{ background: 'var(--surface-border)' }}
            />
            <motion.div
              initial={{ scaleX: 0, originX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={viewportConfig}
              transition={{ duration: 1.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
              className="absolute top-6 left-[calc(100%/14)] right-[calc(100%/14)] h-[1px]"
              style={{ background: 'linear-gradient(to right, var(--brand-primary), var(--brand-muted))' }}
            />

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              variants={staggerContainer}
              className="grid grid-cols-7 gap-4 relative"
            >
              {process.map((step, i) => {
                const Icon = stepIcons[i]
                return (
                  <motion.div
                    key={step.step}
                    variants={fadeUp}
                    className="flex flex-col items-center text-center"
                  >
                    {/* Node */}
                    <motion.div
                      className="w-12 h-12 rounded-full flex items-center justify-center mb-4 relative z-10 transition-all duration-300 group"
                      style={{
                        background: 'var(--surface-1)',
                        border: '2px solid var(--brand-primary)',
                        boxShadow: '0 0 0 4px var(--bg-secondary)'
                      }}
                      whileHover={{
                        scale: 1.15,
                        boxShadow: 'var(--shadow-brand)',
                        transition: { duration: 0.2 }
                      }}
                    >
                      <Icon size={18} style={{ color: 'var(--brand-primary)' }} />
                    </motion.div>
                    <span
                      className="text-xs font-bold tracking-wider mb-1"
                      style={{ color: 'var(--brand-primary)' }}
                    >
                      {step.step}
                    </span>
                    <h4 className="text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
                      {step.title}
                    </h4>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      {step.description}
                    </p>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </div>

        {/* Mobile — vertical cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={staggerContainer}
          className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {process.map((step, i) => {
            const Icon = stepIcons[i]
            return (
              <motion.div
                key={step.step}
                variants={fadeUp}
                className="flex gap-4 p-5 rounded-2xl surface"
                style={{ boxShadow: 'var(--shadow-sm)' }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: 'var(--brand-light)',
                    border: '1px solid rgba(5,150,105,0.2)'
                  }}
                >
                  <Icon size={17} style={{ color: 'var(--brand-primary)' }} />
                </div>
                <div>
                  <p className="text-xs font-bold mb-0.5" style={{ color: 'var(--brand-primary)' }}>{step.step}</p>
                  <h4 className="text-sm font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>{step.title}</h4>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{step.description}</p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
