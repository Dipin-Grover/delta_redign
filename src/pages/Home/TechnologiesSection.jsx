import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  SiReact, SiNextdotjs, SiVuedotjs, SiTypescript, SiTailwindcss, SiFramer,
  SiNodedotjs, SiPython, SiDjango, SiGo, SiDotnet,
  SiPostgresql, SiMongodb, SiRedis, SiMysql, SiSupabase, SiFirebase,
  SiAmazonwebservices, SiGooglecloud, SiMicrosoftazure, SiVercel, SiCloudflare,
  SiDocker, SiKubernetes, SiTerraform, SiNginx, SiLinux,
  SiFlutter, SiSwift, SiKotlin
} from 'react-icons/si'
import SectionHeader from '../../../components/ui/SectionHeader'
import { viewportConfig, staggerContainer, fadeUp } from '../../../utils/motionVariants'

const iconMap = {
  SiReact, SiNextdotjs, SiVuedotjs, SiTypescript, SiTailwindcss, SiFramer,
  SiNodedotjs, SiPython, SiDjango, SiGo, SiDotnet,
  SiPostgresql, SiMongodb, SiRedis, SiMysql, SiSupabase, SiFirebase,
  SiAmazonwebservices, SiGooglecloud, SiMicrosoftazure, SiVercel, SiCloudflare,
  SiDocker, SiKubernetes, SiTerraform, SiNginx, SiLinux,
  SiFlutter, SiSwift, SiKotlin
}

const techGroups = [
  {
    label: 'Frontend',
    color: '#059669',
    items: ['SiReact', 'SiNextdotjs', 'SiVuedotjs', 'SiTypescript', 'SiTailwindcss', 'SiFramer']
  },
  {
    label: 'Backend',
    color: '#0D9488',
    items: ['SiNodedotjs', 'SiPython', 'SiDjango', 'SiGo', 'SiDotnet']
  },
  {
    label: 'Database',
    color: '#047857',
    items: ['SiPostgresql', 'SiMongodb', 'SiRedis', 'SiMysql', 'SiSupabase', 'SiFirebase']
  },
  {
    label: 'Cloud',
    color: '#065F46',
    items: ['SiAmazonwebservices', 'SiGooglecloud', 'SiMicrosoftazure', 'SiVercel', 'SiCloudflare']
  },
  {
    label: 'DevOps',
    color: '#10B981',
    items: ['SiDocker', 'SiKubernetes', 'SiTerraform', 'SiNginx', 'SiLinux']
  },
  {
    label: 'Mobile',
    color: '#34D399',
    items: ['SiReact', 'SiFlutter', 'SiSwift', 'SiKotlin']
  }
]

const techNames = {
  SiReact: 'React', SiNextdotjs: 'Next.js', SiVuedotjs: 'Vue.js', SiTypescript: 'TypeScript',
  SiTailwindcss: 'Tailwind', SiFramer: 'Framer',
  SiNodedotjs: 'Node.js', SiPython: 'Python', SiDjango: 'Django', SiGo: 'Go', SiDotnet: '.NET',
  SiPostgresql: 'PostgreSQL', SiMongodb: 'MongoDB', SiRedis: 'Redis', SiMysql: 'MySQL',
  SiSupabase: 'Supabase', SiFirebase: 'Firebase',
  SiAmazonwebservices: 'AWS', SiGooglecloud: 'GCP', SiMicrosoftazure: 'Azure',
  SiVercel: 'Vercel', SiCloudflare: 'Cloudflare',
  SiDocker: 'Docker', SiKubernetes: 'K8s', SiTerraform: 'Terraform', SiNginx: 'Nginx', SiLinux: 'Linux',
  SiFlutter: 'Flutter', SiSwift: 'Swift', SiKotlin: 'Kotlin'
}

export default function TechnologiesSection() {
  const [activeGroup, setActiveGroup] = useState(0)

  const currentGroup = techGroups[activeGroup]

  return (
    <section className="section-lg" style={{ background: 'var(--bg-primary)' }}>
      <div className="container">
        <SectionHeader
          eyebrow="Tech Stack"
          heading="Built with the best tools"
          description="We use proven, enterprise-grade technologies — chosen for performance, scalability, and long-term maintainability."
          className="mb-12"
        />

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {techGroups.map((group, i) => (
            <button
              key={group.label}
              onClick={() => setActiveGroup(i)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeGroup === i ? 'shadow-brand' : ''
              }`}
              style={{
                background: activeGroup === i ? 'var(--brand-primary)' : 'var(--surface-1)',
                color: activeGroup === i ? '#ffffff' : 'var(--text-muted)',
                border: activeGroup === i ? 'none' : '1px solid var(--surface-border)',
              }}
            >
              {group.label}
            </button>
          ))}
        </div>

        {/* Tech cards */}
        <motion.div
          key={activeGroup}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3"
        >
          {currentGroup.items.map((iconKey, i) => {
            const Icon = iconMap[iconKey]
            const name = techNames[iconKey] || iconKey
            if (!Icon) return null
            return (
              <motion.div
                key={iconKey}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, delay: i * 0.06, ease: [0.34, 1.56, 0.64, 1] }}
                className="flex flex-col items-center gap-3 p-4 rounded-2xl surface text-center group cursor-default transition-all duration-300"
                style={{ boxShadow: 'var(--shadow-sm)' }}
                whileHover={{
                  y: -5,
                  borderColor: `${currentGroup.color}40`,
                  boxShadow: `0 8px 30px ${currentGroup.color}20`,
                  transition: { duration: 0.2 }
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: `${currentGroup.color}12`,
                    border: `1px solid ${currentGroup.color}20`
                  }}
                >
                  <Icon size={22} style={{ color: currentGroup.color }} />
                </div>
                <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                  {name}
                </span>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
