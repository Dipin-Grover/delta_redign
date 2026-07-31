import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Calendar } from 'lucide-react'
import { fadeUp, viewportConfig, staggerContainer } from '../../../utils/motionVariants'

export default function CTASection() {
  return (
    <section className="section" style={{ background: 'var(--bg-primary)' }}>
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={staggerContainer}
          className="relative overflow-hidden rounded-3xl p-10 md:p-16 text-center"
          style={{
            background: 'var(--brand-primary)',
            boxShadow: 'var(--shadow-brand-lg)'
          }}
        >
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div
              className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20"
              style={{
                background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)',
                transform: 'translate(30%, -30%)'
              }}
            />
            <div
              className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-15"
              style={{
                background: 'radial-gradient(circle, rgba(255,255,255,0.25) 0%, transparent 70%)',
                transform: 'translate(-30%, 30%)'
              }}
            />
            {/* Grid pattern */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
                backgroundSize: '48px 48px'
              }}
            />
          </div>

          <div className="relative z-10">
            <motion.p
              variants={fadeUp}
              className="text-white/70 text-sm font-medium tracking-widest uppercase mb-4"
            >
              Ready to Build?
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-3xl md:text-5xl font-bold text-white mb-5 leading-tight"
            >
              Let's turn your vision
              <br />
              into reality.
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-white/65 text-lg mb-10 max-w-xl mx-auto"
            >
              Book a free 30-minute strategy session with our team. No sales pitch — just an honest conversation about what you need.
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                to="/get-a-quote"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-white font-semibold transition-all hover:-translate-y-0.5 text-base"
                style={{ color: 'var(--brand-primary)', boxShadow: '0 8px 24px rgba(0,0,0,0.15)' }}
              >
                Start Your Project <ArrowRight size={17} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl font-semibold transition-all hover:bg-white/10 text-base"
                style={{
                  color: 'white',
                  border: '1px solid rgba(255,255,255,0.35)'
                }}
              >
                <Calendar size={17} />
                Schedule a Call
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
