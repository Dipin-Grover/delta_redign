import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Monitor, Smartphone, Code2, Palette, TrendingUp, Cloud, ArrowRight } from 'lucide-react'
import SectionHeader from '../../../components/ui/SectionHeader'
import { services } from '../../../data/index'
import { fadeUp, staggerContainer, viewportConfig } from '../../../utils/motionVariants'

const iconMap = { Monitor, Smartphone, Code2, Palette, TrendingUp, Cloud }

export default function ServicesSection() {
  return (
    <section className="section-lg" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <SectionHeader
          eyebrow="Our Services"
          heading="Everything your product needs"
          description="End-to-end digital solutions crafted by specialists — from the first wireframe to the last server config."
          className="mb-16"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {services.map((service, i) => {
            const Icon = iconMap[service.icon]
            return (
              <motion.div key={service.id} variants={fadeUp}>
                <Link
                  to={`/services/${service.slug}`}
                  className="group block h-full p-6 rounded-2xl card-hover surface"
                  style={{ boxShadow: 'var(--shadow-sm)' }}
                >
                  {/* Icon */}
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: `${service.color}15`,
                      border: `1px solid ${service.color}25`
                    }}
                  >
                    {Icon && <Icon size={20} style={{ color: service.color }} />}
                  </div>

                  {/* Content */}
                  <p className="text-xs font-medium tracking-widest uppercase mb-2" style={{ color: 'var(--text-faint)' }}>
                    {service.subtitle}
                  </p>
                  <h3 className="text-lg font-semibold mb-3 transition-colors" style={{ color: 'var(--text-primary)' }}>
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--text-muted)' }}>
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {service.features.map(f => (
                      <span
                        key={f}
                        className="badge badge-neutral text-xs"
                      >
                        {f}
                      </span>
                    ))}
                  </div>

                  {/* CTA arrow */}
                  <div className="flex items-center gap-2 text-sm font-medium transition-all"
                       style={{ color: service.color }}>
                    Learn more
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
