import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { COMPANY } from '@data/siteData'

const WA_URL = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
  'Olá! Vim pelo site e gostaria de conversar sobre as soluções da PGS.'
)}`

export default function WhatsAppFloat() {
  return (
    <motion.a
      href={WA_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar no WhatsApp"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1.5, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white shadow-[0_4px_20px_rgba(37,211,102,0.45)] flex items-center justify-center"
    >
      <FontAwesomeIcon icon={faWhatsapp} className="text-2xl" />
    </motion.a>
  )
}
