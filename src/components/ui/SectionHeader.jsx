import React from 'react'
import { motion } from 'framer-motion'
import { fadeUp, viewportConfig } from '../../utils/motionVariants'

export default function SectionHeader({
  eyebrow,
  heading,
  description,
  align = 'center',
  className = '',
  light = false
}) {
  const textAlignClass = align === 'left' ? 'text-left' : align === 'right' ? 'text-right' : 'text-center'
  const maxWClass = align === 'center' ? 'mx-auto' : ''

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.12 } }
      }}
      className={`${textAlignClass} ${className}`}
    >
      {eyebrow && (
        <motion.div variants={fadeUp} className="mb-4">
          <span className={`badge badge-brand ${align !== 'center' ? '' : 'inline-flex'}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" style={{ background: 'var(--brand-primary)' }} />
            {eyebrow}
          </span>
        </motion.div>
      )}

      <motion.h2
        variants={fadeUp}
        className={`font-semibold tracking-tight leading-tight mb-4 ${
          light ? 'text-white' : 'text-primary'
        }`}
        style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)' }}
      >
        {heading}
      </motion.h2>

      {description && (
        <motion.p
          variants={fadeUp}
          className={`leading-relaxed text-base md:text-lg max-w-2xl ${maxWClass} ${
            light ? 'text-white/60' : 'text-muted'
          }`}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  )
}
