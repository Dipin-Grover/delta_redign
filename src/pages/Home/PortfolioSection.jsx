import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ExternalLink } from 'lucide-react'
import SectionHeader from '../../../components/ui/SectionHeader'
import { portfolio } from '../../../data/index'
import { staggerContainer, fadeUp, viewportConfig } from '../../../utils/motionVariants'

// Show only first 3 featured projects
const featured = portfolio.slice(0, 3)

export default function PortfolioSection() {
  return (
    <section className="section-lg" style={{ background: 'var(--bg-primary)' }}>
      <div className="container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <SectionHeader
            eyebrow="Portfolio"
            heading="Work we're proud of"
            description="A selection of projects that pushed boundaries and delivered results."
            align="left"
          />
          <Link
            to="/portfolio"
            className="btn btn-secondary flex-shrink-0"
          >
            All Projects <ArrowRight size={15} />
          </Link>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {featured.map((project, i) => (
            <motion.div
              key={project.id}
              variants={fadeUp}
              className="group rounded-2xl overflow-hidden surface card-hover"
              style={{ boxShadow: 'var(--shadow-md)' }}
            >
              {/* Visual mockup */}
              <div
                className="relative h-48 overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${project.color}18 0%, ${project.color}08 100%)` }}
              >
                {/* Mockup window */}
                <div
                  className="absolute inset-4 rounded-xl overflow-hidden"
                  style={{
                    background: 'var(--surface-1)',
                    border: '1px solid var(--surface-border)',
                    boxShadow: 'var(--shadow-lg)'
                  }}
                >
                  {/* Window chrome */}
                  <div
                    className="flex items-center gap-1.5 px-3 py-2"
                    style={{
                      background: 'var(--surface-2)',
                      borderBottom: '1px solid var(--surface-border)'
                    }}
                  >
                    <div className="w-2 h-2 rounded-full bg-red-400/50" />
                    <div className="w-2 h-2 rounded-full bg-yellow-400/50" />
                    <div className="w-2 h-2 rounded-full bg-green-400/50" />
                  </div>
                  {/* Mockup content */}
                  <div className="p-3 space-y-2">
                    <div className="h-2 rounded-full w-3/4" style={{ background: `${project.color}30` }} />
                    <div className="h-1.5 rounded-full w-1/2" style={{ background: 'var(--surface-3)' }} />
                    <div className="h-8 rounded-lg mt-3" style={{ background: `${project.color}15`, border: `1px solid ${project.color}20` }}>
                      <div className="h-full flex items-center px-2">
                        <div className="h-1.5 rounded-full w-1/3" style={{ background: project.color, opacity: 0.5 }} />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5 mt-2">
                      {[0,1,2].map(j => (
                        <div key={j} className="h-5 rounded" style={{ background: 'var(--surface-3)' }} />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Category badge */}
                <div className="absolute top-6 right-6">
                  <span
                    className="text-xs font-semibold px-2.5 py-1 rounded-full"
                    style={{
                      background: `${project.color}20`,
                      color: project.color,
                      border: `1px solid ${project.color}30`
                    }}
                  >
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {project.title}
                  </h3>
                  <ExternalLink
                    size={15}
                    className="flex-shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: 'var(--text-muted)' }}
                  />
                </div>
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-muted)' }}>
                  {project.description}
                </p>

                {/* Stats */}
                <div className="flex gap-4 pt-4" style={{ borderTop: '1px solid var(--surface-border)' }}>
                  {Object.entries(project.stats).slice(0, 3).map(([k, v]) => (
                    <div key={k}>
                      <div className="text-sm font-bold" style={{ color: project.color }}>{v}</div>
                      <div className="text-xs capitalize" style={{ color: 'var(--text-faint)' }}>{k.replace('-', ' ')}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
