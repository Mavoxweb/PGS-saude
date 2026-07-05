import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faCheckCircle,
  faArrowRight,
  faAward,
  faHandshake,
  faUsers,
  faBullseye,
} from '@fortawesome/free-solid-svg-icons'
import SEO from '@components/ui/SEO'
import CtaSection from '@components/sections/CtaSection'

const VALUES = [
  {
    icon: faAward,
    title: 'Excelência Técnica',
    desc: 'Nossa equipe é formada por especialistas com anos de experiência nos sistemas e regulamentações do SUS.',
  },
  {
    icon: faHandshake,
    title: 'Parceria de Longo Prazo',
    desc: 'Não somos apenas prestadores de serviço — somos parceiros estratégicos do gestor municipal.',
  },
  {
    icon: faUsers,
    title: 'Foco no Gestor',
    desc: 'Entendemos as pressões políticas, técnicas e financeiras que um gestor enfrenta no dia a dia.',
  },
  {
    icon: faBullseye,
    title: 'Resultados Mensuráveis',
    desc: 'Trabalhamos com metas claras, indicadores acompanhados e relatórios de impacto financeiro.',
  },
]

const DIFFERENTIALS = [
  'Mais de 32 municípios atendidos no Ceará',
  'Equipe multidisciplinar (enfermagem, TI, contabilidade, direito)',
  'Suporte remoto e presencial com SLA definido',
  'Monitoramento contínuo de 148+ sistemas integrados',
  'Experiência com o Previne Brasil, e-SUS, SIOPS e CNES',
  'Histório de recuperação de repasses bloqueados',
]

export default function EmpresaPage() {
  return (
    <>
      <SEO
        title="Sobre Nós — Quem Somos"
        description="Conheça a PGS Assessoria: Especialistas em planejamento e gestão em saúde pública municipal no Ceará. Nossa missão, equipe e compromisso com o SUS."
        keywords="PGS Assessoria, sobre a empresa, consultoria saúde pública, equipe de consultores, gestão da saúde pública Ceará"
        canonical="/empresa"
      />

      {/* Page Header */}
      <section className="hero-gradient py-16 border-b border-[var(--color-border-sutil)]">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="section-tag">Quem Somos</span>
            <h1 className="section-title mt-2 max-w-2xl">
              Sólida Experiência e Inovação na Gestão da Saúde Pública
            </h1>
            <p className="section-subtitle mt-3">
              Construída com propósito: transformar dados em decisões estratégicas que salvam vidas e
              otimizam recursos públicos.
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="section">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="section-tag">Nossa Missão</span>
              <h2 className="section-title mt-2">
                Especialistas em Gestão e Resultados na Saúde Pública Municipal
              </h2>

              <div className="divider mt-4 mb-6" />

              <p className="text-[var(--color-text-muted)] leading-relaxed mb-4">
                A PGS Assessoria foi construída com um propósito claro: transformar dados em decisões
                estratégicas que salvam vidas e otimizam recursos públicos. Atuando de forma focada no
                estado do Ceará e em expansão nacional, assessoramos gestores a superarem os complexos
                desafios regulatórios e operacionais do SUS.
              </p>
              <p className="text-[var(--color-text-muted)] leading-relaxed mb-6">
                Nossa metodologia combina tecnologia, inteligência analítica e profundo conhecimento da
                legislação federal de saúde para entregar resultados concretos: aumento dos repasses
                federais, redução de glosas e conformidade total nos sistemas do Ministério da Saúde.
              </p>

              <div className="space-y-2.5 mb-8">
                {DIFFERENTIALS.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <FontAwesomeIcon
                      icon={faCheckCircle}
                      className="text-[var(--color-primary-premium)] mt-0.5 shrink-0"
                    />
                    <span className="text-sm text-[var(--color-text-muted)]">{item}</span>
                  </div>
                ))}
              </div>

              <Link to="/contato" className="btn btn-primary">
                Falar com um Especialista
                <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
              </Link>
            </motion.div>

            {/* Values grid */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-5"
            >
              {VALUES.map((val, i) => (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="card"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-premium)] text-white flex items-center justify-center mb-4">
                    <FontAwesomeIcon icon={val.icon} className="text-lg" />
                  </div>
                  <h3 className="font-bold text-[var(--color-primary-dark)] mb-2">{val.title}</h3>
                  <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">{val.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
