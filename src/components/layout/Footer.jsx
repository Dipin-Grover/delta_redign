import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Zap, ArrowUp, Mail, Phone, MapPin, ArrowRight, Sun, Moon } from 'lucide-react'
import { FiTwitter, FiLinkedin, FiGithub, FiInstagram } from 'react-icons/fi'
import { useTheme } from '../../context/ThemeContext'
import { fadeUp, staggerContainer, viewportConfig } from '../../utils/motionVariants'

const footerLinks = {
  Company: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ],
  Services: [
    { label: 'Web Development', href: '/services/web-development' },
    { label: 'Mobile Apps', href: '/services/mobile-app-development' },
    { label: 'Software Development', href: '/services/software-development' },
    { label: 'UI/UX Design', href: '/services/ui-ux-design' },
    { label: 'SEO & Marketing', href: '/services/seo' },
  ],
  Technologies: [
    { label: 'React & Next.js', href: '/technologies' },
    { label: 'Node.js & Python', href: '/technologies' },
    { label: 'React Native & Flutter', href: '/technologies' },
    { label: 'AWS & Cloud', href: '/technologies' },
  ],
  Resources: [
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'Technologies', href: '/technologies' },
    { label: 'Get a Quote', href: '/get-a-quote' },
    { label: 'Privacy Policy', href: '/privacy' },
  ]
}

const socials = [
  { icon: FiTwitter, href: '#', label: 'Twitter' },
  { icon: FiLinkedin, href: '#', label: 'LinkedIn' },
  { icon: FiGithub, href: '#', label: 'GitHub' },
  { icon: FiInstagram, href: '#', label: 'Instagram' },
]

export default function Footer() {
  const { isDark, toggleTheme } = useTheme()
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
    setEmail('')
    setTimeout(() => setSubmitted(false), 4000)
  }

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--surface-border)' }}>

      {/* Newsletter Strip */}
      <div style={{ background: 'var(--brand-primary)' }} className="py-14">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainer}
            className="flex flex-col lg:flex-row items-center justify-between gap-8"
          >
            <motion.div variants={fadeUp} className="text-center lg:text-left">
              <p className="text-white/70 text-sm font-medium tracking-widest uppercase mb-2">Stay in the loop</p>
              <h3 className="text-2xl font-semibold text-white">Insights from the Delta team</h3>
              <p className="text-white/60 mt-1 text-sm">Engineering, design, and product strategy. No spam.</p>
            </motion.div>
            <motion.form
              variants={fadeUp}
              onSubmit={handleSubmit}
              className="flex gap-3 w-full lg:w-auto"
            >
              {submitted ? (
                <div className="flex items-center gap-2 text-white bg-white/10 px-6 py-3 rounded-xl">
                  <span>✓</span> <span className="text-sm font-medium">You're subscribed!</span>
                </div>
              ) : (
                <>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 lg:w-72 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm outline-none focus:bg-white/15 focus:border-white/40 transition-all"
                    required
                  />
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[var(--brand-primary)] text-sm font-semibold hover:bg-white/90 transition-colors flex-shrink-0"
                  >
                    Subscribe <ArrowRight size={15} />
                  </button>
                </>
              )}
            </motion.form>
          </motion.div>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded-lg bg-brand flex items-center justify-center shadow-brand">
                <Zap size={16} className="text-white" />
              </div>
              <span className="text-base font-semibold text-primary">
                Delta<span className="text-brand">IT</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-muted max-w-xs mb-6">
              Building enterprise-grade digital products that scale with your ambitions. Web, mobile, cloud — we do it all with precision.
            </p>

            {/* Contact */}
            <div className="space-y-2.5">
              {[
                { icon: Mail, text: 'hello@deltait.com' },
                { icon: Phone, text: '+1 (555) 000-0000' },
                { icon: MapPin, text: 'New York, NY 10001' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2.5 text-sm text-muted">
                  <Icon size={14} className="text-brand flex-shrink-0" />
                  {text}
                </div>
              ))}
            </div>

            {/* Socials */}
            <div className="flex gap-2 mt-6">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-brand hover:bg-[var(--hover-overlay)] transition-all border border-[var(--surface-border)]"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-xs font-semibold tracking-widest text-faint uppercase mb-4">{section}</h4>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-sm text-muted hover:text-primary transition-colors underline-brand"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid var(--surface-border)' }}>
        <div className="container py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-faint">
            © {new Date().getFullYear()} Delta IT. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="flex items-center gap-2 text-xs text-muted hover:text-primary transition-colors"
            >
              {isDark ? <Sun size={13} /> : <Moon size={13} />}
              {isDark ? 'Light' : 'Dark'}
            </button>
            <span className="text-faint text-xs">·</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-xs text-muted hover:text-brand transition-colors"
            >
              <ArrowUp size={13} />
              Back to top
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
