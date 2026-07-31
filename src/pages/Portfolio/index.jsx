import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, ArrowRight } from 'lucide-react'
import SectionHeader from '../../components/ui/SectionHeader'
import CTASection from '../Home/CTASection'
import { portfolio } from '../../data/index'
import { fadeUp, staggerContainer, viewportConfig } from '../../utils/motionVariants'

const categories = ['All', 'Web Development', 'Mobile Development', 'Software Development', 'UI/UX Design']

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? portfolio
    : portfolio.filter(p => p.category === activeCategory)

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
        <div className="mesh-bg" />
        <div className="container relative z-10 text-center max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="badge badge-brand mb-6 inline-flex">Portfolio</span>
            <h1
              className="font-bold tracking-tight leading-tight mb-6"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--text-primary)' }}
            >
              Products we've
              <br />
              <span className="gradient-text">built and shipped</span>
            </h1>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              From funded startups to enterprise systems — every project built with the same level of care and precision.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="section-lg" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          {/* Category filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-4 py-2 rounded-xl text-sm font-medium transition-all"
                style={{
                  background: activeCategory === cat ? 'var(--brand-primary)' : 'var(--surface-1)',
                  color: activeCategory === cat ? '#fff' : 'var(--text-muted)',
                  border: activeCategory === cat ? 'none' : '1px solid var(--surface-border)',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Project grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group rounded-2xl overflow-hidden surface card-hover"
                style={{ boxShadow: 'var(--shadow-md)' }}
              >
                {/* Mockup header */}
                <div
                  className="relative h-52 flex items-center justify-center overflow-hidden"
                  style={{ background: `linear-gradient(135deg, ${project.color}18 0%, ${project.color}06 100%)` }}
                >
                  <div
                    className="w-[85%] rounded-xl overflow-hidden"
                    style={{
                      background: 'var(--surface-1)',
                      border: '1px solid var(--surface-border)',
                      boxShadow: 'var(--shadow-lg)'
                    }}
                  >
                    <div className="flex items-center gap-1.5 px-3 py-2" style={{ background: 'var(--surface-2)', borderBottom: '1px solid var(--surface-border)' }}>
                      <div className="w-2 h-2 rounded-full bg-red-400/50" />
                      <div className="w-2 h-2 rounded-full bg-yellow-400/50" />
                      <div className="w-2 h-2 rounded-full bg-green-400/50" />
                      <div className="flex-1 mx-2 h-3 rounded" style={{ background: 'var(--surface-3)' }} />
                    </div>
                    <div className="p-3 space-y-2">
                      <div className="h-2 rounded w-2/3" style={{ background: `${project.color}30` }} />
                      <div className="h-1.5 rounded w-1/2" style={{ background: 'var(--surface-3)' }} />
                      <div className="h-6 rounded-lg" style={{ background: `${project.color}12`, border: `1px solid ${project.color}20` }} />
                      <div className="grid grid-cols-3 gap-1">
                        {[0,1,2].map(j => <div key={j} className="h-4 rounded" style={{ background: 'var(--surface-3)' }} />)}
                      </div>
                    </div>
                  </div>
                  {/* Year badge */}
                  <div className="absolute top-4 right-4">
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full"
                      style={{ background: 'var(--glass-bg)', backdropFilter: 'blur(8px)', color: 'var(--text-muted)', border: '1px solid var(--glass-border)' }}>
                      {project.year}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>{project.title}</h3>
                    <ExternalLink size={14} className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity mt-0.5" style={{ color: 'var(--text-muted)' }} />
                  </div>
                  <span className="text-xs font-medium" style={{ color: project.color }}>{project.category}</span>
                  <p className="text-sm leading-relaxed mt-2 mb-4" style={{ color: 'var(--text-muted)' }}>{project.description}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="badge badge-neutral text-xs">{tag}</span>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="flex gap-5 pt-4" style={{ borderTop: '1px solid var(--surface-border)' }}>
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

      <CTASection />
    </>
  )
}
