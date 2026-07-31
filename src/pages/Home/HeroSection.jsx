import React, { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Play, TrendingUp, Users, CheckCircle2, Zap, Globe, Shield, Code } from 'lucide-react'
import { useMouseParallax } from "../../hooks";

// Floating card data
const floatingCards = [
  {
    icon: TrendingUp,
    label: 'Revenue Growth',
    value: '+247%',
    sub: 'Q4 2025',
    color: '#059669',
    position: 'top-[12%] right-[8%]',
    delay: 0,
    float: 'float1'
  },
  {
    icon: Users,
    label: 'Active Users',
    value: '128K',
    sub: 'Live dashboard',
    color: '#0D9488',
    position: 'bottom-[28%] right-[5%]',
    delay: 1.5,
    float: 'float2'
  },
  {
    icon: CheckCircle2,
    label: 'Build Status',
    value: 'All Systems Go',
    sub: '99.9% uptime',
    color: '#047857',
    position: 'bottom-[15%] left-[8%]',
    delay: 0.8,
    float: 'float3'
  },
  {
    icon: Shield,
    label: 'Security Score',
    value: 'A+',
    sub: 'ISO 27001',
    color: '#065F46',
    position: 'top-[22%] left-[5%]',
    delay: 2,
    float: 'float1'
  }
]

const techPills = [
  { label: 'React', icon: Code },
  { label: 'Node.js', icon: Zap },
  { label: 'AWS', icon: Globe },
  { label: 'Python', icon: Code },
  { label: 'Flutter', icon: Zap },
]

// Dashboard mockup component
function DashboardMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
      className="relative w-full max-w-lg mx-auto"
      style={{
        background: 'var(--surface-1)',
        border: '1px solid var(--surface-border)',
        borderRadius: '1.25rem',
        boxShadow: 'var(--shadow-xl)',
        overflow: 'hidden'
      }}
    >
      {/* Window chrome */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--surface-border)]"
           style={{ background: 'var(--surface-2)' }}>
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400/60" />
          <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
          <div className="w-3 h-3 rounded-full bg-green-400/60" />
        </div>
        <div className="flex-1 mx-3 h-5 rounded-md" style={{ background: 'var(--surface-3)' }}>
          <div className="h-full flex items-center px-2">
            <span className="text-[10px] text-faint font-mono">app.deltait.com/dashboard</span>
          </div>
        </div>
      </div>

      {/* Dashboard content */}
      <div className="p-4 space-y-3">
        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Revenue', value: '$2.4M', change: '+18%', up: true },
            { label: 'Projects', value: '48', change: '+5', up: true },
            { label: 'Uptime', value: '99.9%', change: 'Stable', up: true },
          ].map(stat => (
            <div
              key={stat.label}
              className="rounded-lg p-2.5"
              style={{ background: 'var(--surface-2)', border: '1px solid var(--surface-border)' }}
            >
              <p className="text-[10px] text-faint mb-1">{stat.label}</p>
              <p className="text-sm font-semibold text-primary">{stat.value}</p>
              <p className="text-[10px] text-brand">{stat.change}</p>
            </div>
          ))}
        </div>

        {/* Chart area */}
        <div
          className="rounded-lg p-3 h-28 relative overflow-hidden"
          style={{ background: 'var(--surface-2)', border: '1px solid var(--surface-border)' }}
        >
          <p className="text-[10px] text-faint mb-2">Performance Overview</p>
          {/* SVG Chart */}
          <svg viewBox="0 0 300 60" className="w-full h-16" preserveAspectRatio="none">
            <defs>
              <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#059669" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#059669" stopOpacity="0" />
              </linearGradient>
            </defs>
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 1.2, ease: 'easeOut' }}
              d="M0,45 C30,40 50,35 80,28 C110,21 130,18 160,14 C190,10 210,12 240,8 C260,5 280,4 300,2"
              fill="none"
              stroke="#059669"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M0,45 C30,40 50,35 80,28 C110,21 130,18 160,14 C190,10 210,12 240,8 C260,5 280,4 300,2 L300,60 L0,60 Z"
              fill="url(#chartGrad)"
            />
          </svg>
        </div>

        {/* Activity list */}
        <div
          className="rounded-lg overflow-hidden"
          style={{ border: '1px solid var(--surface-border)' }}
        >
          {[
            { label: 'Deployment completed', time: '2m ago', status: 'success' },
            { label: 'New sprint started', time: '1h ago', status: 'info' },
            { label: 'API response optimized', time: '3h ago', status: 'success' },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center justify-between px-3 py-2"
              style={{
                background: i % 2 === 0 ? 'var(--surface-1)' : 'var(--surface-2)',
                borderBottom: i < 2 ? '1px solid var(--surface-border)' : 'none'
              }}
            >
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#059669' }} />
                <span className="text-[10px] text-secondary">{item.label}</span>
              </div>
              <span className="text-[9px] text-faint">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

// Floating card
function FloatingCard({ icon: Icon, label, value, sub, color, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay, ease: [0.34, 1.56, 0.64, 1] }}
      style={{
        background: 'var(--glass-bg)',
        backdropFilter: 'blur(20px)',
        border: '1px solid var(--glass-border)',
        boxShadow: 'var(--shadow-lg)',
        borderRadius: '1rem'
      }}
      className="flex items-center gap-3 px-4 py-3 w-44"
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ background: `${color}20` }}
      >
        <Icon size={15} style={{ color }} />
      </div>
      <div>
        <p className="text-[10px] text-faint leading-none mb-0.5">{label}</p>
        <p className="text-sm font-semibold text-primary leading-tight">{value}</p>
        <p className="text-[10px] text-muted">{sub}</p>
      </div>
    </motion.div>
  )
}

export default function HeroSection() {
  const mouseOffset = useMouseParallax(0.015)
  const containerRef = useRef(null)
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 600], [0, 80])
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
      style={{ background: 'var(--bg-primary)' }}
    >
      {/* Background mesh */}
      <div className="mesh-bg" />

      {/* Dot grid background */}
      <div className="absolute inset-0 dot-bg opacity-40" />

      {/* Grid lines overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(var(--brand-primary) 1px, transparent 1px), linear-gradient(90deg, var(--brand-primary) 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }}
      />

      <motion.div
        style={{ y: heroY, opacity: heroOpacity }}
        className="container relative z-10"
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-6 items-center">

          {/* Left — Text */}
          <div className="max-w-xl">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 mb-6"
            >
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium"
                   style={{
                     background: 'var(--brand-light)',
                     color: 'var(--brand-secondary)',
                     border: '1px solid rgba(5,150,105,0.2)'
                   }}>
                <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'var(--brand-primary)' }} />
                Enterprise IT Solutions
              </div>
            </motion.div>

            {/* Headline */}
            <div className="overflow-hidden mb-4">
              <motion.h1
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="font-bold tracking-tight leading-[1.05]"
                style={{ fontSize: 'clamp(2.75rem, 6vw, 4.5rem)', color: 'var(--text-primary)' }}
              >
                We Build
                <br />
                <span className="gradient-text">Digital Products</span>
                <br />
                That Scale.
              </motion.h1>
            </div>

            {/* Sub */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="text-lg leading-relaxed mb-8"
              style={{ color: 'var(--text-muted)', maxWidth: '30rem' }}
            >
              From concept to deployment — we craft high-performance web apps, mobile products, and enterprise software that your users love and your business relies on.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <Link to="/get-a-quote" className="btn btn-primary btn-lg group">
                Start Your Project
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/portfolio" className="btn btn-secondary btn-lg flex items-center gap-2">
                <Play size={15} className="text-brand" style={{ color: 'var(--brand-primary)' }} />
                View Our Work
              </Link>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.85 }}
              className="flex flex-wrap items-center gap-6"
            >
              {[
                { value: '350+', label: 'Projects' },
                { value: '98%', label: 'Retention' },
                { value: '12+', label: 'Years' },
                { value: '80+', label: 'Experts' },
              ].map(stat => (
                <div key={stat.label} className="text-center">
                  <div className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{stat.value}</div>
                  <div className="text-xs" style={{ color: 'var(--text-faint)' }}>{stat.label}</div>
                </div>
              ))}
              <div className="w-px h-8" style={{ background: 'var(--surface-border)' }} />
              <div className="flex -space-x-2">
                {['NC', 'LH', 'MW', 'SP'].map((init, i) => (
                  <div
                    key={init}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold text-white border-2"
                    style={{
                      background: `hsl(${150 + i * 15}, 60%, 40%)`,
                      borderColor: 'var(--bg-primary)',
                      zIndex: 4 - i
                    }}
                  >
                    {init}
                  </div>
                ))}
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-medium border-2"
                  style={{
                    background: 'var(--surface-2)',
                    color: 'var(--text-muted)',
                    borderColor: 'var(--bg-primary)'
                  }}
                >
                  +76
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right — Visual */}
          <motion.div
            className="relative hidden lg:block"
            style={{
              x: mouseOffset.x * -1,
              y: mouseOffset.y * -1,
            }}
          >
            {/* Dashboard */}
            <DashboardMockup />

            {/* Floating cards */}
            <div className="absolute top-[10%] -right-16">
              <FloatingCard
                icon={TrendingUp} label="Revenue Growth" value="+247%"
                sub="Last quarter" color="#059669" delay={1}
              />
            </div>
            <div className="absolute bottom-[25%] -right-12">
              <FloatingCard
                icon={Users} label="Active Users" value="128K"
                sub="Live now" color="#0D9488" delay={1.4}
              />
            </div>
            <div className="absolute bottom-[5%] -left-12">
              <FloatingCard
                icon={CheckCircle2} label="Deployments" value="Zero Downtime"
                sub="99.9% uptime" color="#047857" delay={1.8}
              />
            </div>
            <div className="absolute top-[5%] -left-14">
              <FloatingCard
                icon={Shield} label="Security" value="A+ Grade"
                sub="ISO 27001" color="#065F46" delay={2.2}
              />
            </div>

            {/* Tech pills floating */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.5, duration: 0.6 }}
              className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-2 flex-wrap justify-center"
            >
              {techPills.map((pill, i) => (
                <motion.span
                  key={pill.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 2.5 + i * 0.1 }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium"
                  style={{
                    background: 'var(--glass-bg)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid var(--glass-border)',
                    color: 'var(--text-secondary)',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                >
                  <pill.icon size={10} style={{ color: 'var(--brand-primary)' }} />
                  {pill.label}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, var(--bg-primary), transparent)'
        }}
      />
    </section>
  )
}
