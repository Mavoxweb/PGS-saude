import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faLaptopMedical,
  faClipboardList,
  faHospital,
  faScaleBalanced,
  faCalendarDays,
  faSearchDollar,
  faCertificate,
  faServer,
  faArrowRight,
} from '@fortawesome/free-solid-svg-icons'
import { SERVICES } from '@data/siteData'
import { useScrollReveal } from '@hooks/useScrollReveal'

const iconMap = {
  'laptop-medical': faLaptopMedical,
  'file-chart-column': faClipboardList,
  hospital: faHospital,
  'scale-balanced': faScaleBalanced,
  'calendar-days': faCalendarDays,
  'magnifying-glass-chart': faSearchDollar,
  certificate: faCertificate,
  server: faServer,
}

const tagColors = {
  'Sistemas MS': 'bg-blue-50 text-blue-700 border-blue-200',
  'Gestão Pública': 'bg-indigo-50 text-indigo-700 border-indigo-200',
  Tecnologia: 'bg-purple-50 text-purple-700 border-purple-200',
}

function ServiceCard({ service, index }) {
  const { ref, isInView } = useScrollReveal()

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
      className={`card flex flex-col ${service.featured ? 'card-gold' : ''}`}
    >
      <div
        className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 ${
          service.featured
            ? 'bg-white/15 text-[var(--color-gold)]'
            : 'bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-premium)] text-white'
        }`}
      >
        <FontAwesomeIcon icon={iconMap[service.icon]} className="text-lg" />
      </div>

      <span
        className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border mb-3 w-fit ${
          service.featured
            ? 'bg-white/10 text-[var(--color-gold)] border-[rgba(200,154,61,0.3)]'
            : tagColors[service.tag] || tagColors['Sistemas MS']
        }`}
      >
        {service.tag}
      </span>

      <h3
        className={`text-lg font-bold mb-2 ${
          service.featured ? 'text-white' : 'text-[var(--color-primary-dark)]'
        }`}
      >
        {service.title}
      </h3>

      <p
        className={`text-sm leading-relaxed flex-1 mb-4 ${
          service.featured ? 'text-white/75' : 'text-[var(--color-text-muted)]'
        }`}
      >
        {service.shortDesc}
      </p>

      <Link
        to={service.to}
        className={`btn-ghost text-sm font-semibold mt-auto ${
          service.featured ? 'text-[var(--color-gold)]' : ''
        }`}
      >
        Saiba mais
        <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
      </Link>
    </motion.div>
  )
}

export default function ServicesSection() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section className="section section-alt">
      <div className="container">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14 max-w-2xl mx-auto"
        >
          <span className="section-tag">Nossas Soluções</span>
          <h2 className="section-title mt-2">
            Cobertura Completa da Gestão da Saúde Municipal
          </h2>
          <p className="section-subtitle mx-auto">
            Do sistema ao planejamento, da auditoria à infraestrutura — a PGS oferece assessoria
            integral para que sua secretaria alcance excelência operacional e financeira.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-10"
        >
          <Link to="/servicos" className="btn btn-primary">
            Ver Todos os Serviços
            <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
