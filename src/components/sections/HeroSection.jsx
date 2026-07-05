import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faArrowRight,
  faStar,
  faChartLine,
  faNetworkWired,
  faCity,
  faCalendarCheck,
} from '@fortawesome/free-solid-svg-icons'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { COMPANY } from '@data/siteData'

const WA_URL = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
  'Olá! Vim pelo site e gostaria de conversar sobre as soluções da PGS.'
)}`

// Animated Dashboard KPI Card
function KpiCard({ value, label, glowColor, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="bg-white/5 rounded-xl p-3 border border-white/10"
    >
      <div
        className={`text-xl font-black mb-0.5 ${
          glowColor === 'gold' ? 'glow-gold text-[var(--color-gold)]' : 'glow-blue text-[var(--color-primary-premium)]'
        }`}
      >
        {value}
      </div>
      <div className="text-[10px] text-white/60 font-medium">{label}</div>
    </motion.div>
  )
}

// Animated Progress Bar
function ProgressBar({ label, percent, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay }}
      className="space-y-1"
    >
      <div className="flex justify-between text-[10px] text-white/70">
        <span>{label}</span>
        <span className="font-bold">{percent}%</span>
      </div>
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ delay: delay + 0.3, duration: 0.8, ease: 'easeOut' }}
          className="h-full bg-gradient-to-r from-[var(--color-primary-premium)] to-[var(--color-gold)] rounded-full"
        />
      </div>
    </motion.div>
  )
}

// The animated "dashboard" visual
function DashboardVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.4 }}
      className="bg-[var(--color-primary-dark)] rounded-2xl shadow-[var(--shadow-premium)] p-5 border border-white/10 max-w-md mx-auto"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-white/80 text-xs font-semibold">
          <div className="w-2 h-2 rounded-full bg-[var(--color-primary-premium)] animate-pulse-glow" />
          PGS Monitor • Inteligência em Gestão
        </div>
        <div className="text-[10px] text-[#25D366] font-bold bg-[#25D366]/10 px-2 py-0.5 rounded-full">
          Online
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <KpiCard value="32+" label="Municípios" glowColor="blue" delay={0.6} />
        <KpiCard value="98,7%" label="Metas Previne" glowColor="gold" delay={0.7} />
        <KpiCard value="148+" label="Sistemas" glowColor="blue" delay={0.8} />
      </div>

      {/* Map simulation */}
      <div className="relative bg-white/3 rounded-xl p-3 mb-4 overflow-hidden" style={{ height: 120 }}>
        <div className="absolute top-2 left-2 text-[9px] text-white/40 uppercase tracking-widest">
          Mapa Ativo Ceará
        </div>
        <svg viewBox="0 0 200 120" className="w-full h-full opacity-80">
          <path
            d="M40 40 C 50 20, 110 15, 150 25 C 160 32, 165 45, 155 60 C 145 75, 120 100, 100 110 C 70 95, 30 70, 40 40 Z"
            fill="rgba(255,255,255,0.02)"
            stroke="rgba(255,255,255,0.07)"
            strokeWidth="1.5"
          />
          {[
            { cx: 105, cy: 28, r: 4, color: 'var(--color-primary-premium)' },
            { cx: 75, cy: 38, r: 3, color: 'var(--color-primary-premium)' },
            { cx: 115, cy: 80, r: 3.5, color: 'var(--color-gold)' },
            { cx: 110, cy: 55, r: 3, color: 'var(--color-primary-premium)' },
            { cx: 65, cy: 56, r: 3, color: 'var(--color-primary-premium)' },
          ].map((node, i) => (
            <circle
              key={i}
              cx={node.cx}
              cy={node.cy}
              r={node.r}
              fill={node.color}
              className="animate-pulse-glow"
              style={{ animationDelay: `${i * 0.3}s` }}
            />
          ))}
          <line x1="105" y1="28" x2="75" y2="38" stroke="rgba(22,120,211,0.3)" strokeDasharray="2 2" />
          <line x1="105" y1="28" x2="110" y2="55" stroke="rgba(22,120,211,0.3)" strokeDasharray="2 2" />
          <line x1="110" y1="55" x2="115" y2="80" stroke="rgba(200,154,61,0.3)" strokeDasharray="2 2" />
        </svg>
      </div>

      {/* Progress */}
      <div className="space-y-2.5">
        <div className="text-[10px] text-white/50 uppercase tracking-widest mb-2">
          Metas do Quadrimestre
        </div>
        <ProgressBar label="Sincronização e-SUS PEC" percent={96} delay={0.9} />
        <ProgressBar label="Prestação SIOPS" percent={100} delay={1.0} />
        <ProgressBar label="Envios DIGISUS" percent={88} delay={1.1} />
      </div>
    </motion.div>
  )
}

export default function HeroSection() {
  return (
    <section className="hero-gradient min-h-[calc(100vh-72px)] flex items-center relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-[var(--color-primary)] opacity-[0.04]" />
        <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full bg-[var(--color-gold)] opacity-[0.05]" />
        <div className="absolute top-1/4 left-1/3 w-[300px] h-[300px] rounded-full bg-[var(--color-primary-premium)] opacity-[0.03]" />
      </div>

      <div className="container py-20 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center relative z-10">
        {/* Left — Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-[rgba(22,120,211,0.08)] border border-[rgba(22,120,211,0.2)] rounded-full px-4 py-1.5 text-xs font-bold text-[var(--color-primary-premium)] uppercase tracking-widest mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary-premium)] animate-pulse-glow" />
            Consultoria Especializada no SUS
          </motion.div>

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="text-4xl md:text-5xl lg:text-[3.2rem] font-black text-[var(--color-primary-dark)] leading-[1.1] mb-6"
          >
            Tecnologia, Planejamento e{' '}
            <span className="text-gradient">Inteligência</span> para Fortalecer a Gestão da Saúde
            Pública.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="text-[var(--color-text-muted)] text-lg leading-relaxed mb-8 max-w-lg"
          >
            A PGS Assessoria oferece consultoria especializada, implantação de sistemas do
            Ministério da Saúde, monitoramento de indicadores e suporte técnico para Secretarias
            Municipais em todo o Brasil.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="flex flex-wrap gap-3 mb-8"
          >
            <Link to="/contato" className="btn btn-primary">
              Solicitar Proposta
              <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
            </Link>
            <a href={WA_URL} target="_blank" rel="noreferrer" className="btn btn-secondary">
              <FontAwesomeIcon icon={faWhatsapp} />
              Falar no WhatsApp
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex items-center gap-3"
          >
            <div className="flex text-[var(--color-gold)] gap-0.5">
              {[...Array(5)].map((_, i) => (
                <FontAwesomeIcon key={i} icon={faStar} className="text-sm" />
              ))}
            </div>
            <span className="text-sm text-[var(--color-text-muted)] font-medium">
              Referência em Consultoria Pública nos Municípios do Ceará
            </span>
          </motion.div>
        </motion.div>

        {/* Right — Dashboard */}
        <div>
          <DashboardVisual />
        </div>
      </div>
    </section>
  )
}
