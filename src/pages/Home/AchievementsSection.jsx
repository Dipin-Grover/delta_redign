import React from 'react'
import { motion } from 'framer-motion'
import SectionHeader from '../../../components/ui/SectionHeader'
import AnimatedCounter from '../../../components/ui/AnimatedCounter'
import { achievements } from '../../../data/index'
import { staggerContainer, fadeUp, viewportConfig } from '../../../utils/motionVariants'

export default function AchievementsSection() {
  return (
    <section
      className="section-lg relative overflow-hidden"
      style={{ background: 'var(--bg-secondary)' }}
    >
      {/* Background accent */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(var(--brand-primary) 1px, transparent 1px)`,
          backgroundSize: '28px 28px'
        }}
      />

      <div className="container relative z-10">
        <SectionHeader
          eyebrow="By the Numbers"
          heading="Trusted by teams worldwide"
          description="Numbers that reflect real relationships, real delivery, and real results."
          className="mb-14"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={staggerContainer}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {achievements.map((ach, i) => (
            <motion.div
              key={ach.label}
              variants={fadeUp}
              className="flex flex-col items-center text-center p-6 rounded-2xl surface card-hover group"
              style={{ boxShadow: 'var(--shadow-sm)' }}
            >
              <div
                className="text-3xl font-bold mb-1 transition-colors"
                style={{ color: 'var(--brand-primary)' }}
              >
                <AnimatedCounter end={ach.value} suffix={ach.suffix} />
              </div>
              <h4 className="text-sm font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
                {ach.label}
              </h4>
              <p className="text-xs" style={{ color: 'var(--text-faint)' }}>
                {ach.description}
              </p>

              {/* Bottom line accent */}
              <div
                className="h-0.5 w-0 group-hover:w-full transition-all duration-500 mt-3 rounded-full"
                style={{ background: 'var(--brand-primary)' }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
