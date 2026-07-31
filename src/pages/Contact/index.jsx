import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react'
import { FiTwitter, FiLinkedin, FiGithub } from 'react-icons/fi'
import SectionHeader from '../../components/ui/SectionHeader'
import CTASection from '../Home/CTASection'
import { faqs } from '../../data/index'
import { AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { fadeUp, fadeLeft, fadeRight, staggerContainer, viewportConfig } from '../../utils/motionVariants'

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="rounded-xl overflow-hidden" style={{ border: '1px solid var(--surface-border)', background: 'var(--surface-1)' }}>
      <button onClick={() => setOpen(o => !o)} className="w-full flex items-center justify-between p-5 text-left gap-4">
        <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{q}</span>
        <ChevronDown size={16} style={{ color: 'var(--text-muted)', flexShrink: 0, transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
            <p className="px-5 pb-5 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', company: '', service: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
        <div className="mesh-bg" />
        <div className="container relative z-10 text-center max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="badge badge-brand mb-6 inline-flex">Contact</span>
            <h1 className="font-bold tracking-tight leading-tight mb-6"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--text-primary)' }}>
              Let's build something
              <br /><span className="gradient-text">great together</span>
            </h1>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              No sales pressure. Just an honest conversation about your project and how we can help.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact content */}
      <section className="section-lg" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="grid lg:grid-cols-5 gap-12">

            {/* Left info */}
            <motion.div
              className="lg:col-span-2"
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              variants={staggerContainer}
            >
              <motion.div variants={fadeUp} className="space-y-4 mb-10">
                {[
                  { icon: Mail, label: 'Email', value: 'hello@deltait.com', href: 'mailto:hello@deltait.com', sub: 'Best for project enquiries' },
                  { icon: Phone, label: 'Phone', value: '+1 (555) 000-0000', href: 'tel:+15550000000', sub: 'Mon–Fri, 9am–6pm EST' },
                  { icon: MapPin, label: 'Office', value: '123 Tech Avenue', href: '#', sub: 'New York, NY 10001' },
                  { icon: Clock, label: 'Response Time', value: 'Within 24 hours', href: null, sub: 'Usually much faster' },
                ].map(({ icon: Icon, label, value, href, sub }) => (
                  <div key={label} className="flex gap-4 p-4 rounded-2xl surface" style={{ boxShadow: 'var(--shadow-sm)' }}>
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                         style={{ background: 'var(--brand-light)', border: '1px solid rgba(5,150,105,0.2)' }}>
                      <Icon size={16} style={{ color: 'var(--brand-primary)' }} />
                    </div>
                    <div>
                      <p className="text-xs" style={{ color: 'var(--text-faint)' }}>{label}</p>
                      {href ? (
                        <a href={href} className="text-sm font-medium hover:text-[var(--brand-primary)] transition-colors" style={{ color: 'var(--text-primary)' }}>{value}</a>
                      ) : (
                        <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{value}</p>
                      )}
                      <p className="text-xs mt-0.5" style={{ color: 'var(--text-faint)' }}>{sub}</p>
                    </div>
                  </div>
                ))}
              </motion.div>

              {/* Socials */}
              <motion.div variants={fadeUp}>
                <p className="text-xs font-medium tracking-widest uppercase mb-3" style={{ color: 'var(--text-faint)' }}>Follow Us</p>
                <div className="flex gap-2">
                  {[
                    { icon: FiTwitter, href: '#', label: 'Twitter' },
                    { icon: FiLinkedin, href: '#', label: 'LinkedIn' },
                    { icon: FiGithub, href: '#', label: 'GitHub' },
                  ].map(({ icon: Icon, href, label }) => (
                    <a key={label} href={href} aria-label={label}
                       className="w-10 h-10 rounded-xl flex items-center justify-center transition-all"
                       style={{
                         border: '1px solid var(--surface-border)',
                         background: 'var(--surface-1)',
                         color: 'var(--text-muted)'
                       }}
                       onMouseEnter={e => { e.currentTarget.style.color = 'var(--brand-primary)'; e.currentTarget.style.borderColor = 'var(--brand-primary)' }}
                       onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.borderColor = 'var(--surface-border)' }}
                    >
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Right form */}
            <motion.div
              className="lg:col-span-3"
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              variants={fadeRight}
            >
              <div className="p-8 rounded-3xl surface" style={{ boxShadow: 'var(--shadow-xl)' }}>
                {sent ? (
                  <div className="text-center py-16">
                    <div className="w-20 h-20 rounded-full mx-auto flex items-center justify-center mb-5"
                         style={{ background: 'var(--brand-light)' }}>
                      <CheckCircle2 size={36} style={{ color: 'var(--brand-primary)' }} />
                    </div>
                    <h3 className="text-2xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>Message received!</h3>
                    <p className="text-base" style={{ color: 'var(--text-muted)' }}>
                      We'll review your message and get back within 24 hours.
                    </p>
                  </div>
                ) : (
                  <>
                    <h3 className="text-xl font-semibold mb-6" style={{ color: 'var(--text-primary)' }}>Tell us about your project</h3>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>Full Name *</label>
                          <input className="input" placeholder="Alex Johnson" required value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} />
                        </div>
                        <div>
                          <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>Email Address *</label>
                          <input type="email" className="input" placeholder="alex@company.com" required value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>Company</label>
                          <input className="input" placeholder="Acme Corp" value={form.company} onChange={e => setForm(f => ({...f, company: e.target.value}))} />
                        </div>
                        <div>
                          <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>Service Needed</label>
                          <select className="input" value={form.service} onChange={e => setForm(f => ({...f, service: e.target.value}))}>
                            <option value="">Select a service</option>
                            <option>Web Development</option>
                            <option>Mobile App Development</option>
                            <option>Software Development</option>
                            <option>UI/UX Design</option>
                            <option>SEO & Marketing</option>
                            <option>Cloud & DevOps</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>Project Details *</label>
                        <textarea
                          className="input"
                          rows={5}
                          placeholder="Describe your project, goals, timeline, and any specific requirements..."
                          required
                          value={form.message}
                          onChange={e => setForm(f => ({...f, message: e.target.value}))}
                        />
                      </div>
                      <button type="submit" className="btn btn-primary w-full justify-center gap-2 btn-lg">
                        <Send size={17} /> Send Message
                      </button>
                      <p className="text-center text-xs" style={{ color: 'var(--text-faint)' }}>
                        We respect your privacy. Your information will never be shared.
                      </p>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" style={{ background: 'var(--bg-primary)' }}>
        <div className="container max-w-3xl mx-auto">
          <SectionHeader eyebrow="FAQ" heading="Common questions" className="mb-10" />
          <div className="space-y-3">
            {faqs.map(faq => <FAQItem key={faq.q} q={faq.q} a={faq.a} />)}
          </div>
        </div>
      </section>
    </>
  )
}
