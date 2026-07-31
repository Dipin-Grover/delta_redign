import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Clock, ArrowRight } from 'lucide-react'
import SectionHeader from '../../../components/ui/SectionHeader'
import { blogPosts } from '../../../data/index'
import { staggerContainer, fadeUp, viewportConfig } from '../../../utils/motionVariants'

export default function BlogSection() {
  return (
    <section className="section-lg" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <SectionHeader
            eyebrow="Insights"
            heading="From the Delta team"
            description="Engineering, design, and strategy — written by the people building real products."
            align="left"
          />
          <Link to="/blog" className="btn btn-secondary flex-shrink-0">
            All Articles <ArrowRight size={15} />
          </Link>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.id}
              variants={fadeUp}
              className="group rounded-2xl overflow-hidden surface card-hover"
              style={{ boxShadow: 'var(--shadow-sm)' }}
            >
              {/* Thumbnail */}
              <div
                className="h-44 relative overflow-hidden flex items-end p-5"
                style={{
                  background: `linear-gradient(135deg, ${post.color}20 0%, ${post.color}08 100%)`
                }}
              >
                {/* Pattern */}
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `radial-gradient(${post.color} 1px, transparent 1px)`,
                    backgroundSize: '20px 20px'
                  }}
                />
                <span
                  className="relative text-xs font-semibold px-3 py-1.5 rounded-full"
                  style={{
                    background: `${post.color}20`,
                    color: post.color,
                    border: `1px solid ${post.color}30`,
                    backdropFilter: 'blur(8px)'
                  }}
                >
                  {post.tag}
                </span>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-medium" style={{ color: 'var(--brand-primary)' }}>
                    {post.category}
                  </span>
                  <span className="text-xs" style={{ color: 'var(--text-faint)' }}>·</span>
                  <span className="flex items-center gap-1 text-xs" style={{ color: 'var(--text-faint)' }}>
                    <Clock size={10} /> {post.readTime}
                  </span>
                </div>

                <h3
                  className="text-base font-semibold leading-snug mb-2 transition-colors group-hover:text-[var(--brand-primary)]"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {post.title}
                </h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-muted)' }}>
                  {post.excerpt}
                </p>

                <div
                  className="flex items-center justify-between pt-4"
                  style={{ borderTop: '1px solid var(--surface-border)' }}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                      style={{ background: 'var(--brand-primary)' }}
                    >
                      {post.author[0]}
                    </div>
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{post.author}</span>
                  </div>
                  <span className="text-xs" style={{ color: 'var(--text-faint)' }}>{post.date}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
