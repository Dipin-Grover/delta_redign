import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Monitor, Smartphone, Code2, Palette, TrendingUp, Cloud,
  Menu, X, ChevronDown, ArrowRight, Sun, Moon, Zap
} from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { useScrollPosition, useScrollLock } from '../../hooks/index'
import { navLinks } from '../../data/index'

import companyLogo from "../../assets/images/company_logo.png";

const iconMap = { Monitor, Smartphone, Code2, Palette, TrendingUp, Cloud }

const megaMenuVariants = {
  hidden: { opacity: 0, y: -8, scale: 0.98 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.25, ease: [0.4, 0, 0.2, 1] }
  },
  exit: {
    opacity: 0, y: -8, scale: 0.98,
    transition: { duration: 0.18, ease: [0.4, 0, 1, 1] }
  }
}

const drawerVariants = {
  hidden: { x: '100%' },
  visible: { x: 0, transition: { duration: 0.38, ease: [0.32, 0.72, 0, 1] } },
  exit: { x: '100%', transition: { duration: 0.28, ease: [0.32, 0.72, 0, 1] } }
}

const staggerLinks = {
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } }
}

const linkItem = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] } }
}

export default function Navbar() {
  const { theme, toggleTheme, isDark } = useTheme()
  const scrollY = useScrollPosition()
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const location = useLocation()
  const megaRef = useRef(null)
  const timerRef = useRef(null)

  useScrollLock(mobileOpen)

  const isScrolled = scrollY > 20
  const isFloating = scrollY > 60

  useEffect(() => {
    setMobileOpen(false)
    setMegaOpen(false)
  }, [location.pathname])

  const handleMegaEnter = () => {
    clearTimeout(timerRef.current)
    setMegaOpen(true)
  }

  const handleMegaLeave = () => {
    timerRef.current = setTimeout(() => setMegaOpen(false), 120)
  }

  const serviceLinks = navLinks.find(l => l.mega)?.children || []

  return (
    <>
      {/* Desktop Navbar */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1], delay: 0.1 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isFloating
            ? 'top-3 mx-4 md:mx-8 lg:mx-16'
            : 'top-0 mx-0'
        }`}
      >
        <div
          className={`transition-all duration-500 ${
            isFloating
              ? 'rounded-2xl glass border border-[var(--surface-border)]'
              : isScrolled
              ? 'border-b border-[var(--surface-border)]'
              : ''
          }`}
          style={{
            background: isScrolled
              ? 'var(--glass-bg)'
              : 'transparent',
            backdropFilter: isScrolled ? 'blur(24px)' : 'none',
          }}
        >
          <div className="container">
            <div className="flex items-center justify-between h-16">

              {/* Logo */}
              <Link to="/" className="flex items-center gap-2.5 group">
                <div className="w-8 h-8 flex items-center justify-center flex-shrink-0">
  <img
    src={companyLogo}
    alt="Delta IT Logo"
    className="w-8 h-8 object-contain"
  />
</div>
                <span className="text-[1.0625rem] font-semibold tracking-tight text-primary">
                  Delta<span className="text-brand">IT</span>
                </span>
              </Link>

              {/* Desktop Nav */}
              <nav className="hidden lg:flex items-center gap-1">
                {navLinks.map((link) =>
                  link.mega ? (
                    <div
                      key={link.label}
                      ref={megaRef}
                      onMouseEnter={handleMegaEnter}
                      onMouseLeave={handleMegaLeave}
                      className="relative"
                    >
                      <button
                        className={`btn btn-ghost flex items-center gap-1.5 text-sm font-medium transition-colors ${
                          megaOpen ? 'text-brand' : 'text-secondary'
                        }`}
                      >
                        {link.label}
                        <ChevronDown
                          size={14}
                          className={`transition-transform duration-300 ${megaOpen ? 'rotate-180 text-brand' : ''}`}
                        />
                      </button>

                      <AnimatePresence>
                        {megaOpen && (
                          <motion.div
                            variants={megaMenuVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            onMouseEnter={handleMegaEnter}
                            onMouseLeave={handleMegaLeave}
                            className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[520px] rounded-2xl glass border border-[var(--surface-border)] overflow-hidden"
                            style={{ boxShadow: 'var(--shadow-xl)' }}
                          >
                            <div className="p-4 grid grid-cols-2 gap-1.5">
                              {serviceLinks.map((child) => {
                                const Icon = iconMap[child.icon]
                                return (
                                  <Link
                                    key={child.href}
                                    to={child.href}
                                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-[var(--hover-overlay)] transition-colors group"
                                  >
                                    <div className="w-8 h-8 rounded-lg bg-brand-soft flex items-center justify-center flex-shrink-0 group-hover:bg-brand transition-colors">
                                      {Icon && <Icon size={15} className="text-brand group-hover:text-white transition-colors" />}
                                    </div>
                                    <span className="text-sm font-medium text-secondary group-hover:text-primary transition-colors">
                                      {child.label}
                                    </span>
                                  </Link>
                                )
                              })}
                            </div>
                            <div className="px-4 pb-4">
                              <Link
                                to="/services"
                                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-medium text-brand border border-[rgba(5,150,105,0.25)] hover:bg-[var(--hover-overlay)] transition-colors"
                              >
                                View all services <ArrowRight size={14} />
                              </Link>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      key={link.href}
                      to={link.href}
                      className={`btn btn-ghost text-sm font-medium transition-colors ${
                        location.pathname === link.href ? 'text-brand' : 'text-secondary'
                      }`}
                    >
                      {link.label}
                    </Link>
                  )
                )}
              </nav>

              {/* Right actions */}
              <div className="flex items-center gap-2">
                {/* Theme toggle */}
                <button
                  onClick={toggleTheme}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-muted hover:text-primary hover:bg-[var(--hover-overlay)] transition-all"
                  aria-label="Toggle theme"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={theme}
                      initial={{ opacity: 0, rotate: -30, scale: 0.7 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={{ opacity: 0, rotate: 30, scale: 0.7 }}
                      transition={{ duration: 0.25 }}
                    >
                      {isDark ? <Sun size={17} /> : <Moon size={17} />}
                    </motion.div>
                  </AnimatePresence>
                </button>

                {/* CTA */}
                <Link
                  to="/get-a-quote"
                  className="btn btn-primary btn-sm hidden md:inline-flex"
                >
                  Get a Quote
                </Link>

                {/* Mobile menu toggle */}
                <button
                  onClick={() => setMobileOpen(true)}
                  className="lg:hidden w-9 h-9 rounded-xl flex items-center justify-center text-muted hover:text-primary hover:bg-[var(--hover-overlay)] transition-all"
                  aria-label="Open menu"
                >
                  <Menu size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm lg:hidden"
            />

            {/* Drawer */}
            <motion.div
              variants={drawerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-0 right-0 bottom-0 z-50 w-[85vw] max-w-sm lg:hidden flex flex-col"
              style={{ background: 'var(--surface-1)', borderLeft: '1px solid var(--surface-border)' }}
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between p-5 border-b border-[var(--surface-border)]">
                <Link to="/" className="flex items-center gap-2" onClick={() => setMobileOpen(false)}>
                  <div className="w-7 h-7 rounded-lg bg-brand flex items-center justify-center">
                    <Zap size={13} className="text-white" />
                  </div>
                  <span className="text-base font-semibold text-primary">
                    Delta<span className="text-brand">IT</span>
                  </span>
                </Link>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-primary hover:bg-[var(--hover-overlay)] transition-all"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Drawer links */}
              <motion.nav
                variants={staggerLinks}
                initial="hidden"
                animate="visible"
                className="flex-1 overflow-y-auto p-5 space-y-1"
              >
                {navLinks.map((link) =>
                  link.mega ? (
                    <motion.div key={link.label} variants={linkItem}>
                      <button
                        onClick={() => setMobileServicesOpen(o => !o)}
                        className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-[var(--hover-overlay)] transition-colors text-left"
                      >
                        <span className="font-medium text-primary">{link.label}</span>
                        <ChevronDown
                          size={16}
                          className={`text-muted transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`}
                        />
                      </button>
                      <AnimatePresence>
                        {mobileServicesOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden pl-3"
                          >
                            <div className="space-y-0.5 pt-1">
                              {serviceLinks.map(child => {
                                const Icon = iconMap[child.icon]
                                return (
                                  <Link
                                    key={child.href}
                                    to={child.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-[var(--hover-overlay)] transition-colors"
                                  >
                                    <div className="w-6 h-6 rounded-md bg-brand-soft flex items-center justify-center flex-shrink-0">
                                      {Icon && <Icon size={12} className="text-brand" />}
                                    </div>
                                    <span className="text-sm text-secondary">{child.label}</span>
                                  </Link>
                                )
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ) : (
                    <motion.div key={link.href} variants={linkItem}>
                      <Link
                        to={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={`block p-3 rounded-xl font-medium transition-colors ${
                          location.pathname === link.href
                            ? 'text-brand bg-[var(--hover-overlay)]'
                            : 'text-primary hover:bg-[var(--hover-overlay)]'
                        }`}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  )
                )}
              </motion.nav>

              {/* Drawer footer */}
              <div className="p-5 border-t border-[var(--surface-border)] space-y-3">
                <Link
                  to="/get-a-quote"
                  onClick={() => setMobileOpen(false)}
                  className="btn btn-primary w-full justify-center"
                >
                  Get a Quote
                </Link>
                <button
                  onClick={toggleTheme}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm text-muted hover:text-primary hover:bg-[var(--hover-overlay)] transition-all border border-[var(--surface-border)]"
                >
                  {isDark ? <Sun size={15} /> : <Moon size={15} />}
                  {isDark ? 'Light Mode' : 'Dark Mode'}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
