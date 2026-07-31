import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, ArrowRight, Send, CheckCircle2 } from 'lucide-react'
import { fadeUp, fadeLeft, fadeRight, viewportConfig, staggerContainer } from '../../../utils/motionVariants'

export default function ContactPreview() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section className="section-lg" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Left info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainer}
          >
            <motion.div variants={fadeUp} className="mb-3">
              <span className="badge badge-brand">Get in Touch</span>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="font-bold tracking-tight leading-tight mb-4"
              style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', color: 'var(--text-primary)' }}
            >
              Let's start a conversation
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-base leading-relaxed mb-10"
              style={{ color: 'var(--text-muted)', maxWidth: '26rem' }}
            >
              Whether you have a project brief, a rough idea, or just a question — we're here to help, with no obligation.
            </motion.p>

            <motion.div variants={staggerContainer} className="space-y-5">
              {[
                { icon: Mail, label: 'Email us', value: 'hello@deltait.com', href: 'mailto:hello@deltait.com' },
                { icon: Phone, label: 'Call us', value: '+1 (555) 000-0000', href: 'tel:+15550000000' },
                { icon: MapPin, label: 'Our office', value: '123 Tech Ave, New York, NY 10001', href: '#' },
              ].map(({ icon: Icon, label, value, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  variants={fadeUp}
                  className="flex items-center gap-4 group"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors"
                    style={{
                      background: 'var(--brand-light)',
                      border: '1px solid rgba(5,150,105,0.2)'
                    }}
                  >
                    <Icon size={17} style={{ color: 'var(--brand-primary)' }} />
                  </div>
                  <div>
                    <p className="text-xs" style={{ color: 'var(--text-faint)' }}>{label}</p>
                    <p className="text-sm font-medium transition-colors group-hover:text-[var(--brand-primary)]"
                       style={{ color: 'var(--text-primary)' }}>
                      {value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8">
              <Link
                to="/contact"
                className="btn btn-secondary"
              >
                Full Contact Page <ArrowRight size={15} />
              </Link>
            </motion.div>
          </motion.div>

          {/* Right — Quick form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={fadeRight}
          >
            <div
              className="p-7 rounded-3xl"
              style={{
                background: 'var(--surface-1)',
                border: '1px solid var(--surface-border)',
                boxShadow: 'var(--shadow-lg)'
              }}
            >
              <h3 className="text-lg font-semibold mb-6" style={{ color: 'var(--text-primary)' }}>
                Send us a quick message
              </h3>

              {sent ? (
                <div className="flex flex-col items-center justify-center py-12 gap-4">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{ background: 'var(--brand-light)' }}
                  >
                    <CheckCircle2 size={32} style={{ color: 'var(--brand-primary)' }} />
                  </div>
                  <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>Message sent!</p>
                  <p className="text-sm text-center" style={{ color: 'var(--text-muted)' }}>
                    We'll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>
                        Your Name
                      </label>
                      <input
                        type="text"
                        className="input"
                        placeholder="Alex Johnson"
                        value={form.name}
                        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>
                        Email Address
                      </label>
                      <input
                        type="email"
                        className="input"
                        placeholder="alex@company.com"
                        value={form.email}
                        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>
                      Tell us about your project
                    </label>
                    <textarea
                      className="input"
                      rows={4}
                      placeholder="I need a web application that..."
                      value={form.message}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-primary w-full justify-center gap-2">
                    <Send size={15} />
                    Send Message
                  </button>

                  <p className="text-center text-xs" style={{ color: 'var(--text-faint)' }}>
                    Usually responds within 4 business hours
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
