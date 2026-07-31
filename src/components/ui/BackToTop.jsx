import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useScrollPosition } from '../../hooks/index'

export default function BackToTop() {
  const scrollY = useScrollPosition()
  const visible = scrollY > 400

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.7, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 20 }}
          transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
          onClick={scrollTop}
          className="fixed bottom-6 right-6 z-40 w-10 h-10 rounded-xl bg-brand flex items-center justify-center shadow-brand hover:shadow-brand-lg transition-shadow"
          aria-label="Back to top"
          style={{ background: 'var(--brand-primary)' }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.95 }}
        >
          <ArrowUp size={16} className="text-white" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
