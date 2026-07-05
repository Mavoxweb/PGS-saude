import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronUp } from '@fortawesome/free-solid-svg-icons'
import { useScrolled } from '@hooks/useScrolled'

export default function BackToTop() {
  const visible = useScrolled(400)

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Voltar ao topo"
          className="fixed bottom-24 right-5 z-40 w-11 h-11 rounded-full bg-[var(--color-primary)] text-white shadow-lg flex items-center justify-center hover:bg-[var(--color-primary-premium)] transition-colors"
        >
          <FontAwesomeIcon icon={faChevronUp} className="text-sm" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
