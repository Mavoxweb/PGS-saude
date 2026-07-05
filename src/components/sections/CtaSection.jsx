import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { COMPANY } from '@data/siteData'
import { useScrollReveal } from '@hooks/useScrollReveal'

const WA_URL = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
  'Olá! Vim pelo site e gostaria de solicitar uma proposta de consultoria.'
)}`

export default function CtaSection() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section className="section bg-gradient-to-br from-[var(--color-primary-dark)] via-[#0d3a7a] to-[var(--color-primary)] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-white opacity-[0.02]" />
        <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full bg-[var(--color-gold)] opacity-[0.05]" />
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="container relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="inline-block text-[var(--color-gold)] font-bold text-xs uppercase tracking-widest bg-[rgba(200,154,61,0.12)] border border-[rgba(200,154,61,0.25)] px-4 py-1.5 rounded-full mb-6">
            Vamos Conversar?
          </span>

          <h2 className="text-3xl md:text-4xl font-black text-white leading-tight mb-5">
            Sua Secretaria de Saúde Merece o{' '}
            <span className="text-gradient-gold">Melhor Suporte</span>
          </h2>

          <p className="text-white/75 text-lg leading-relaxed mb-10">
            Entre em contato e descubra como a PGS pode transformar a gestão de saúde do seu
            município. Diagnóstico inicial sem compromisso.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contato" className="btn btn-primary bg-white text-[var(--color-primary-dark)] hover:bg-[var(--color-gold)] hover:text-white shadow-xl">
              Solicitar Proposta
              <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
            </Link>
            <a
              href={WA_URL}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp"
            >
              <FontAwesomeIcon icon={faWhatsapp} />
              Falar Agora no WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
