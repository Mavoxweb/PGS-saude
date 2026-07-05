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
import SEO from '@components/ui/SEO'
import CtaSection from '@components/sections/CtaSection'
import { SERVICES } from '@data/siteData'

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

function ServiceCard({ service, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index % 3) * 0.1 }}
      className={`card flex flex-col ${service.featured ? 'card-gold' : ''}`}
    >
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
          service.featured
            ? 'bg-white/15 text-[var(--color-gold)]'
            : 'bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-premium)] text-white'
        }`}
      >
        <FontAwesomeIcon icon={iconMap[service.icon]} className="text-lg" />
      </div>

      <span
        className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full border mb-3 w-fit ${
          service.featured
            ? 'bg-white/10 text-[var(--color-gold)] border-[rgba(200,154,61,0.3)]'
            : 'bg-blue-50 text-blue-700 border-blue-200'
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
        to="/contato"
        className={`btn-ghost text-sm mt-auto ${service.featured ? 'text-[var(--color-gold)]' : ''}`}
      >
        Solicitar Proposta
        <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
      </Link>
    </motion.div>
  )
}

export default function ServicosPage() {
  const systemServices = SERVICES.filter((s) => s.tag === 'Sistemas MS')
  const gestaoServices = SERVICES.filter((s) => s.tag === 'Gestão Pública')
  const techServices = SERVICES.filter((s) => s.tag === 'Tecnologia')

  return (
    <>
      <SEO
        title="Nossos Serviços"
        description="Serviços de consultoria em saúde pública: implantação e-SUS PEC, monitoramento DIGISUS e SIOPS, cadastros CNES, planejamento municipal e auditoria."
        keywords="serviços consultoria saúde, e-SUS PEC Ceará, assessoria SIOPS, suporte CNES prefeituras, planejamento saúde municipal"
        canonical="/servicos"
      />

      {/* Header */}
      <section className="hero-gradient py-16 border-b border-[var(--color-border-sutil)]">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="section-tag">Nossas Soluções</span>
            <h1 className="section-title mt-2 max-w-2xl">
              Cobertura Completa da Gestão da Saúde Municipal
            </h1>
            <p className="section-subtitle mt-3">
              Do sistema ao planejamento, da auditoria à infraestrutura — assessoria integral para
              que sua secretaria alcance excelência operacional e financeira.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section 1: Sistemas MS */}
      <section className="section" id="sistemas">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <span className="section-tag">Sistemas do Ministério da Saúde</span>
            <h2 className="section-title mt-2">
              Implantação, Suporte e Monitoramento de Sistemas Federais
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {systemServices.map((s, i) => (
              <ServiceCard key={s.id} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Gestão */}
      <section className="section section-alt" id="gestao">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <span className="section-tag">Gestão e Planejamento</span>
            <h2 className="section-title mt-2">
              Planejamento Estratégico, Auditoria e Captação de Recursos
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {gestaoServices.map((s, i) => (
              <ServiceCard key={s.id} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Tecnologia */}
      <section className="section" id="tecnologia">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <span className="section-tag">Tecnologia & Infraestrutura</span>
            <h2 className="section-title mt-2">Infraestrutura Tecnológica para Saúde Digital</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-5 max-w-2xl">
            {techServices.map((s, i) => (
              <ServiceCard key={s.id} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
