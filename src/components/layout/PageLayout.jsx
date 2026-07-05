import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './Header'
import Footer from './Footer'
import WhatsAppFloat from '@components/ui/WhatsAppFloat'
import BackToTop from '@components/ui/BackToTop'

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

export default function PageLayout({ children }) {
  const location = useLocation()

  return (
    <HelmetProvider>
      <ScrollToTop />
      <Header />

      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          className="pt-[72px]"
        >
          {children}
        </motion.main>
      </AnimatePresence>

      <Footer />
      <WhatsAppFloat />
      <BackToTop />
    </HelmetProvider>
  )
}
