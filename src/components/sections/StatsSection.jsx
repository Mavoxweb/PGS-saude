import { motion } from 'framer-motion'
import { useScrollReveal } from '@hooks/useScrollReveal'
import { STATS } from '@data/siteData'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCity, faChartLine, faNetworkWired, faCalendarCheck } from '@fortawesome/free-solid-svg-icons'

const iconMap = {
  city: faCity,
  'chart-line': faChartLine,
  'network-wired': faNetworkWired,
  'calendar-check': faCalendarCheck,
}

function StatCard({ stat, index }) {
  const { ref, isInView } = useScrollReveal()

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="text-center"
    >
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-premium)] text-white mb-4 shadow-lg">
        <FontAwesomeIcon icon={iconMap[stat.icon]} className="text-xl" />
      </div>
      <div className="text-4xl font-black text-[var(--color-primary-dark)] mb-1">{stat.value}</div>
      <div className="text-sm text-[var(--color-text-muted)] font-medium">{stat.label}</div>
    </motion.div>
  )
}

export default function StatsSection() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section className="py-16 border-y border-[var(--color-border-sutil)] bg-white">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4"
        >
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
