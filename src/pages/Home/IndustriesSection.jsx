import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Banknote, HeartPulse, ShoppingBag, GraduationCap,
  Truck, Building2, Factory, UtensilsCrossed, ChevronDown, ArrowRight
} from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeader from '../../../components/ui/SectionHeader'
import { industries } from '../../../data/index'
import { viewportConfig, staggerContainer, fadeUp } from '../../../utils/motionVariants'

const iconMap = {
  Banknote, HeartPulse, ShoppingBag, GraduationCap,
  Truck, Building2, Factory, UtensilsCrossed
}

export default function IndustriesSection() {
  const [expanded, setExpanded] = useState(null)

  return (
    <section className="section-lg" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <SectionHeader
          eyebrow="Industries"
          heading="Specialized in your sector"
          description="Deep domain knowledge across industries — we understand your specific challenges and what it takes to solve them."
          className="mb-12"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {industries.map((industry) => {
            const Icon = iconMap[industry.icon]
            const isOpen = expanded === industry.id

            return (
              <motion.div
                key={industry.id}
                variants={fadeUp}
                className="rounded-2xl overflow-hidden cursor-pointer surface"
                style={{ boxShadow: 'var(--shadow-sm)' }}
                onClick={() => setExpanded(isOpen ? null : industry.id)}
                whileHover={{
                  y: isOpen ? 0 : -3,
                  transition: { duration: 0.2 }
                }}
              >
                {/* Card header */}
                <div
                  className="flex items-center justify-between p-5 gap-3 transition-all duration-300"
                  style={{
                    borderBottom: isOpen ? '1px solid var(--surface-border)' : '1px solid transparent',
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300"
                      style={{
                        background: isOpen ? 'var(--brand-primary)' : 'var(--brand-light)',
                        border: '1px solid rgba(5,150,105,0.2)'
                      }}
                    >
                      {Icon && (
                        <Icon size={18} style={{ color: isOpen ? '#ffffff' : 'var(--brand-primary)' }} />
                      )}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {industry.name}
                      </h3>
                      <span className="text-xs" style={{ color: 'var(--text-faint)' }}>{industry.count}</span>
                    </div>
                  </div>
                  <ChevronDown
                    size={16}
                    className="flex-shrink-0 transition-transform duration-300"
                    style={{
                      color: 'var(--text-muted)',
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)'
                    }}
                  />
                </div>

                {/* Expanded content */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-4">
                        <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-muted)' }}>
                          {industry.description}
                        </p>
                        <Link
                          to="/services"
                          className="inline-flex items-center gap-1.5 text-sm font-medium"
                          style={{ color: 'var(--brand-primary)' }}
                        >
                          View solutions <ArrowRight size={13} />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
