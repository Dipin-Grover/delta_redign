import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  SiReact, SiNextdotjs, SiVuedotjs, SiTypescript, SiTailwindcss, SiFramer,
  SiNodedotjs, SiPython, SiDjango, SiGo, SiDotnet,
  SiPostgresql, SiMongodb, SiRedis, SiMysql, SiSupabase, SiFirebase,
  SiAmazonwebservices, SiGooglecloud, SiMicrosoftazure, SiVercel, SiCloudflare,
  SiDocker, SiKubernetes, SiTerraform, SiNginx, SiLinux,
  SiFlutter, SiSwift, SiKotlin, SiWordpress, SiShopify, SiContentful
} from 'react-icons/si'
import CTASection from '../Home/CTASection'
import { fadeUp, staggerContainer, viewportConfig } from '../../utils/motionVariants'

const iconMap = {
  SiReact, SiNextdotjs, SiVuedotjs, SiTypescript, SiTailwindcss, SiFramer,
  SiNodedotjs, SiPython, SiDjango, SiGo, SiDotnet,
  SiPostgresql, SiMongodb, SiRedis, SiMysql, SiSupabase, SiFirebase,
  SiAmazonwebservices, SiGooglecloud, SiMicrosoftazure, SiVercel, SiCloudflare,
  SiDocker, SiKubernetes, SiTerraform, SiNginx, SiLinux,
  SiFlutter, SiSwift, SiKotlin, SiWordpress, SiShopify, SiContentful
}

const techNames = {
  SiReact: 'React', SiNextdotjs: 'Next.js', SiVuedotjs: 'Vue.js', SiTypescript: 'TypeScript',
  SiTailwindcss: 'Tailwind CSS', SiFramer: 'Framer Motion',
  SiNodedotjs: 'Node.js', SiPython: 'Python', SiDjango: 'Django', SiGo: 'Go', SiDotnet: '.NET',
  SiPostgresql: 'PostgreSQL', SiMongodb: 'MongoDB', SiRedis: 'Redis', SiMysql: 'MySQL',
  SiSupabase: 'Supabase', SiFirebase: 'Firebase',
  SiAmazonwebservices: 'AWS', SiGooglecloud: 'Google Cloud', SiMicrosoftazure: 'Azure',
  SiVercel: 'Vercel', SiCloudflare: 'Cloudflare',
  SiDocker: 'Docker', SiKubernetes: 'Kubernetes', SiTerraform: 'Terraform', SiNginx: 'Nginx', SiLinux: 'Linux',
  SiFlutter: 'Flutter', SiSwift: 'Swift', SiKotlin: 'Kotlin',
  SiWordpress: 'WordPress', SiShopify: 'Shopify', SiContentful: 'Contentful'
}

const allGroups = [
  { label: 'Frontend', color: '#059669', items: ['SiReact','SiNextdotjs','SiVuedotjs','SiTypescript','SiTailwindcss','SiFramer'] },
  { label: 'Backend', color: '#0D9488', items: ['SiNodedotjs','SiPython','SiDjango','SiGo','SiDotnet'] },
  { label: 'Database', color: '#047857', items: ['SiPostgresql','SiMongodb','SiRedis','SiMysql','SiSupabase','SiFirebase'] },
  { label: 'Cloud', color: '#065F46', items: ['SiAmazonwebservices','SiGooglecloud','SiMicrosoftazure','SiVercel','SiCloudflare'] },
  { label: 'DevOps', color: '#10B981', items: ['SiDocker','SiKubernetes','SiTerraform','SiNginx','SiLinux'] },
  { label: 'Mobile', color: '#34D399', items: ['SiReact','SiFlutter','SiSwift','SiKotlin'] },
  { label: 'CMS', color: '#059669', items: ['SiWordpress','SiShopify','SiContentful'] },
]

export default function TechnologiesPage() {
  const [active, setActive] = useState(null)
  const currentGroups = active !== null ? [allGroups[active]] : allGroups

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
        <div className="mesh-bg" />
        <div className="container relative z-10 text-center max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="badge badge-brand mb-6 inline-flex">Technologies</span>
            <h1
              className="font-bold tracking-tight leading-tight mb-6"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--text-primary)' }}
            >
              The tools we
              <br />
              <span className="gradient-text">trust and master</span>
            </h1>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Every technology we use is battle-tested in production. We choose for performance, scalability, and longevity — never for hype.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter tabs */}
      <section className="section-lg" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            <button
              onClick={() => setActive(null)}
              className="px-4 py-2 rounded-xl text-sm font-medium transition-all"
              style={{
                background: active === null ? 'var(--brand-primary)' : 'var(--surface-1)',
                color: active === null ? '#fff' : 'var(--text-muted)',
                border: active === null ? 'none' : '1px solid var(--surface-border)',
              }}
            >
              All
            </button>
            {allGroups.map((g, i) => (
              <button
                key={g.label}
                onClick={() => setActive(active === i ? null : i)}
                className="px-4 py-2 rounded-xl text-sm font-medium transition-all"
                style={{
                  background: active === i ? 'var(--brand-primary)' : 'var(--surface-1)',
                  color: active === i ? '#fff' : 'var(--text-muted)',
                  border: active === i ? 'none' : '1px solid var(--surface-border)',
                }}
              >
                {g.label}
              </button>
            ))}
          </div>

          <div className="space-y-12">
            {currentGroups.map(group => (
              <div key={group.label}>
                <div className="flex items-center gap-3 mb-6">
                  <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{group.label}</h2>
                  <div className="flex-1 h-px" style={{ background: 'var(--surface-border)' }} />
                </div>

                <motion.div
                  key={group.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
                >
                  {group.items.map((iconKey, i) => {
                    const Icon = iconMap[iconKey]
                    const name = techNames[iconKey] || iconKey
                    if (!Icon) return null
                    return (
                      <motion.div
                        key={`${group.label}-${iconKey}`}
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.06 }}
                        className="flex flex-col items-center gap-3 p-5 rounded-2xl surface text-center group cursor-default transition-all duration-300"
                        style={{ boxShadow: 'var(--shadow-sm)' }}
                        whileHover={{
                          y: -6,
                          borderColor: `${group.color}40`,
                          boxShadow: `0 12px 36px ${group.color}18`,
                          transition: { duration: 0.2 }
                        }}
                      >
                        <div
                          className="w-14 h-14 rounded-xl flex items-center justify-center transition-all group-hover:scale-110"
                          style={{ background: `${group.color}12`, border: `1px solid ${group.color}20` }}
                        >
                          <Icon size={26} style={{ color: group.color }} />
                        </div>
                        <div>
                          <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{name}</span>
                        </div>
                      </motion.div>
                    )
                  })}
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
