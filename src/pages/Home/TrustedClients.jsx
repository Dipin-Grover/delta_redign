import React from 'react'
import { motion } from 'framer-motion'
import { clients } from '../../../data/index'

const allClients = [...clients, ...clients] // duplicate for seamless loop

export default function TrustedClients() {
  return (
    <section className="py-16 overflow-hidden" style={{ borderTop: '1px solid var(--surface-border)', borderBottom: '1px solid var(--surface-border)' }}>
      <div className="container mb-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-sm font-medium tracking-widest uppercase"
          style={{ color: 'var(--text-faint)' }}
        >
          Trusted by industry leaders worldwide
        </motion.p>
      </div>

      {/* Marquee */}
      <div className="relative">
        {/* Fade edges */}
        <div
          className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, var(--bg-primary), transparent)' }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, var(--bg-primary), transparent)' }}
        />

        <div className="flex overflow-hidden">
          <div className="marquee-track">
            {allClients.map((client, i) => (
              <div
                key={`${client}-${i}`}
                className="flex items-center justify-center mx-8 flex-shrink-0"
              >
                <div
                  className="flex items-center gap-3 px-5 py-3 rounded-xl"
                  style={{
                    border: '1px solid var(--surface-border)',
                    background: 'var(--surface-1)'
                  }}
                >
                  <div
                    className="w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: 'var(--brand-primary)' }}
                  >
                    {client[0]}
                  </div>
                  <span className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                    {client}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
