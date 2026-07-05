import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight, faStar, faQuoteLeft } from '@fortawesome/free-solid-svg-icons'
import { TESTIMONIALS } from '@data/siteData'
import { useScrollReveal } from '@hooks/useScrollReveal'

function TestimonialCard({ testimonial, index }) {
  const { ref, isInView } = useScrollReveal()

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="bg-white rounded-2xl p-7 shadow-[var(--shadow-md)] border border-[var(--color-border-sutil)] relative overflow-hidden"
    >
      {/* Decorative quote */}
      <FontAwesomeIcon
        icon={faQuoteLeft}
        className="absolute top-4 right-5 text-5xl text-[var(--color-primary)] opacity-5"
      />

      {/* Stars */}
      <div className="flex text-[var(--color-gold)] gap-0.5 mb-4">
        {[...Array(testimonial.stars)].map((_, i) => (
          <FontAwesomeIcon key={i} icon={faStar} className="text-sm" />
        ))}
      </div>

      <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-5 relative z-10">
        "{testimonial.text}"
      </p>

      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-premium)] flex items-center justify-center text-white font-bold text-sm">
          {testimonial.name.charAt(0)}
        </div>
        <div>
          <div className="font-bold text-[var(--color-primary-dark)] text-sm">
            {testimonial.name}
          </div>
          <div className="text-xs text-[var(--color-text-muted)]">
            {testimonial.role} — {testimonial.city}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function TestimonialsSection() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section className="section bg-white">
      <div className="container">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14 max-w-xl mx-auto"
        >
          <span className="section-tag">Depoimentos</span>
          <h2 className="section-title mt-2">O Que Dizem os Gestores que Confiam na PGS</h2>
          <p className="section-subtitle mx-auto">
            Secretarias de Saúde que transformaram sua gestão com nossa assessoria técnica e
            tecnológica.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
