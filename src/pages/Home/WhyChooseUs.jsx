import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, ShieldCheck, Layers, Zap, HeadphonesIcon, BarChart3 } from 'lucide-react'
import SectionHeader from '../../../components/ui/SectionHeader'
import AnimatedCounter from '../../../components/ui/AnimatedCounter'
import { fadeUp, fadeLeft, fadeRight, staggerContainer, viewportConfig } from '../../../utils/motionVariants'

const reasons = [
  {
    icon: ShieldCheck,
    title: 'Proven Track Record',
    description: '350+ projects delivered across 12 countries, with a 98% client retention rate that speaks for itself.'
  },
  {
    icon: Layers,
    title: 'Full-Stack Capability',
    description: 'One team handles your entire product — design, frontend, backend, mobile, and infrastructure.'
  },
  {
    icon: Zap,
    title: 'Agile & Transparent',
    description: 'Weekly sprint demos, real-time project tracking, and direct communication with your core team.'
  },
  {
    icon: HeadphonesIcon,
    title: 'Dedicated Support',
    description: 'A named project manager is your single point of contact from kickoff to post-launch support.'
  },
  {
    icon: BarChart3,
    title: 'Data-Driven Decisions',
    description: 'Every design and technical decision is backed by research, analytics, and industry benchmarks.'
  },
  {
    icon: CheckCircle2,
    title: 'Quality Assurance',
    description: 'Comprehensive QA testing — functional, performance, security, and accessibility audits on every release.'
  }
]

const stats = [
  { value: 350, suffix: '+', label: 'Projects Delivered' },
  { value: 98, suffix: '%', label: 'Client Retention' },
  { value: 12, suffix: '+', label: 'Years Experience' },
  { value: 80, suffix: '+', label: 'Expert Developers' },
]

export default function WhyChooseUs() {
  return (
    <section className="section-lg" style={{ background: 'var(--bg-primary)' }}>
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={fadeLeft}
          >
            <SectionHeader
              eyebrow="Why Delta IT"
              heading="Built for enterprise. Accessible to all."
              description="We combine the precision of an enterprise firm with the agility of a startup — delivering world-class software without the overhead."
              align="left"
              className="mb-10"
            />

            {/* Stats grid */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              variants={staggerContainer}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map(stat => (
                <motion.div
                  key={stat.label}
                  variants={fadeUp}
                  className="p-5 rounded-2xl surface card-hover"
                  style={{ boxShadow: 'var(--shadow-sm)' }}
                >
                  <div
                    className="text-3xl font-bold mb-1 gradient-text"
                  >
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — reasons */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainer}
            className="space-y-4"
          >
            {reasons.map((reason, i) => (
              <motion.div
                key={reason.title}
                variants={fadeUp}
                className="flex gap-4 p-5 rounded-2xl group cursor-default transition-all"
                style={{
                  border: '1px solid var(--surface-border)',
                  background: 'var(--surface-1)'
                }}
                whileHover={{
                  borderColor: 'rgba(5, 150, 105, 0.3)',
                  boxShadow: 'var(--shadow-md)',
                  y: -2,
                  transition: { duration: 0.2 }
                }}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors"
                  style={{
                    background: 'var(--brand-light)',
                    border: '1px solid rgba(5,150,105,0.15)'
                  }}
                >
                  <reason.icon size={17} style={{ color: 'var(--brand-primary)' }} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
                    {reason.title}
                  </h4>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {reason.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
