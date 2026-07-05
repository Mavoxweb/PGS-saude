import { useState } from 'react'
import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faLocationDot,
  faEnvelope,
  faPhone,
  faCheckCircle,
  faExclamationCircle,
} from '@fortawesome/free-solid-svg-icons'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import SEO from '@components/ui/SEO'
import { COMPANY, FORM_SERVICE_OPTIONS } from '@data/siteData'

const WA_URL = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
  'Olá! Vim pelo site e gostaria de solicitar uma proposta de consultoria.'
)}`

function ContactInfo({ icon, title, children }) {
  return (
    <div className="flex items-start gap-4 pb-5 border-b border-[var(--color-border-sutil)] last:border-0 last:pb-0">
      <div className="w-10 h-10 rounded-xl bg-[rgba(22,120,211,0.1)] text-[var(--color-primary-premium)] flex items-center justify-center shrink-0">
        <FontAwesomeIcon icon={icon} />
      </div>
      <div>
        <h3 className="font-bold text-[var(--color-primary-dark)] text-sm mb-1">{title}</h3>
        {children}
      </div>
    </div>
  )
}

export default function ContatoPage() {
  const [form, setForm] = useState({
    nome: '',
    email: '',
    telefone: '',
    municipio: '',
    cargo: '',
    servico: '',
    mensagem: '',
  })
  const [status, setStatus] = useState(null) // null | 'loading' | 'success' | 'error'

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')

    // Simulate API call — replace with actual Formspree/EmailJS/Webhook
    await new Promise((r) => setTimeout(r, 1500))

    // TODO: Replace with real form submission:
    // const res = await fetch('https://formspree.io/f/SEU_ID', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(form),
    // })
    // if (res.ok) { setStatus('success') } else { setStatus('error') }

    setStatus('success')
    setForm({ nome: '', email: '', telefone: '', municipio: '', cargo: '', servico: '', mensagem: '' })
  }

  return (
    <>
      <SEO
        title="Fale Conosco"
        description="Entre em contato com a PGS Assessoria para solicitar uma proposta de consultoria em saúde pública municipal. Atendemos municípios de todo o Brasil."
        keywords="contato PGS Assessoria, solicitar proposta consultoria saúde, falar com especialista saúde pública"
        canonical="/contato"
      />

      {/* Header */}
      <section className="hero-gradient py-14 border-b border-[var(--color-border-sutil)]">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="section-tag">Fale Conosco</span>
            <h1 className="section-title mt-2 max-w-xl">
              Estamos Prontos para Apoiar seu Município
            </h1>
            <p className="section-subtitle mt-3">
              Preencha o formulário ou fale diretamente pelo WhatsApp. Respondemos em até 2 horas
              úteis.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Body */}
      <section className="section">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-2 space-y-5"
            >
              <div className="card space-y-5">
                <ContactInfo icon={faPhone} title="WhatsApp">
                  <a
                    href={WA_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--color-primary-premium)] font-bold text-lg hover:underline"
                  >
                    (85) 99999-9999
                  </a>
                  <p className="text-xs text-[var(--color-text-muted)] mt-1">{COMPANY.hours}</p>
                </ContactInfo>

                <ContactInfo icon={faEnvelope} title="E-mail Corporativo">
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-primary-premium)] transition-colors"
                  >
                    {COMPANY.email}
                  </a>
                  <p className="text-xs text-[var(--color-text-muted)] mt-1">
                    Respondemos em até 2 horas úteis.
                  </p>
                </ContactInfo>

                <ContactInfo icon={faLocationDot} title="Sede Administrativa">
                  <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                    {COMPANY.address.street}, {COMPANY.address.neighborhood},{' '}
                    {COMPANY.address.city} — {COMPANY.address.state}
                  </p>
                </ContactInfo>
              </div>

              <a
                href={WA_URL}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp w-full justify-center"
              >
                <FontAwesomeIcon icon={faWhatsapp} />
                Falar Agora no WhatsApp
              </a>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-3"
            >
              <form
                onSubmit={handleSubmit}
                className="card space-y-5"
              >
                <h2 className="text-xl font-bold text-[var(--color-primary-dark)] pb-4 border-b border-[var(--color-border-sutil)]">
                  Formulário de Solicitação
                </h2>

                <div>
                  <label htmlFor="nome" className="block text-sm font-semibold text-[var(--color-primary-dark)] mb-1.5">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    id="nome"
                    name="nome"
                    required
                    value={form.nome}
                    onChange={handleChange}
                    placeholder="Ex: Francisco de Assis"
                    className="w-full px-4 py-3 rounded-xl border border-[var(--color-border-sutil)] text-sm focus:outline-none focus:border-[var(--color-primary-premium)] focus:ring-2 focus:ring-[rgba(22,120,211,0.15)] transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-[var(--color-primary-dark)] mb-1.5">
                      E-mail *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="gestor@prefeitura.ce.gov.br"
                      className="w-full px-4 py-3 rounded-xl border border-[var(--color-border-sutil)] text-sm focus:outline-none focus:border-[var(--color-primary-premium)] focus:ring-2 focus:ring-[rgba(22,120,211,0.15)] transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="telefone" className="block text-sm font-semibold text-[var(--color-primary-dark)] mb-1.5">
                      WhatsApp / Telefone *
                    </label>
                    <input
                      type="tel"
                      id="telefone"
                      name="telefone"
                      required
                      value={form.telefone}
                      onChange={handleChange}
                      placeholder="(85) 9 9999-9999"
                      className="w-full px-4 py-3 rounded-xl border border-[var(--color-border-sutil)] text-sm focus:outline-none focus:border-[var(--color-primary-premium)] focus:ring-2 focus:ring-[rgba(22,120,211,0.15)] transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="municipio" className="block text-sm font-semibold text-[var(--color-primary-dark)] mb-1.5">
                      Município *
                    </label>
                    <input
                      type="text"
                      id="municipio"
                      name="municipio"
                      required
                      value={form.municipio}
                      onChange={handleChange}
                      placeholder="Ex: Sobral — CE"
                      className="w-full px-4 py-3 rounded-xl border border-[var(--color-border-sutil)] text-sm focus:outline-none focus:border-[var(--color-primary-premium)] focus:ring-2 focus:ring-[rgba(22,120,211,0.15)] transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="cargo" className="block text-sm font-semibold text-[var(--color-primary-dark)] mb-1.5">
                      Cargo / Função *
                    </label>
                    <input
                      type="text"
                      id="cargo"
                      name="cargo"
                      required
                      value={form.cargo}
                      onChange={handleChange}
                      placeholder="Ex: Secretário(a) de Saúde"
                      className="w-full px-4 py-3 rounded-xl border border-[var(--color-border-sutil)] text-sm focus:outline-none focus:border-[var(--color-primary-premium)] focus:ring-2 focus:ring-[rgba(22,120,211,0.15)] transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="servico" className="block text-sm font-semibold text-[var(--color-primary-dark)] mb-1.5">
                    Serviço de Interesse *
                  </label>
                  <select
                    id="servico"
                    name="servico"
                    required
                    value={form.servico}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-[var(--color-border-sutil)] text-sm focus:outline-none focus:border-[var(--color-primary-premium)] focus:ring-2 focus:ring-[rgba(22,120,211,0.15)] transition-all bg-white"
                  >
                    {FORM_SERVICE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="mensagem" className="block text-sm font-semibold text-[var(--color-primary-dark)] mb-1.5">
                    Descrição da Necessidade *
                  </label>
                  <textarea
                    id="mensagem"
                    name="mensagem"
                    rows={4}
                    required
                    value={form.mensagem}
                    onChange={handleChange}
                    placeholder="Descreva brevemente o problema ou necessidade do seu município..."
                    className="w-full px-4 py-3 rounded-xl border border-[var(--color-border-sutil)] text-sm focus:outline-none focus:border-[var(--color-primary-premium)] focus:ring-2 focus:ring-[rgba(22,120,211,0.15)] transition-all resize-vertical"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? 'Enviando...' : 'Enviar Mensagem'}
                </button>

                {/* Feedback */}
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-start gap-3 bg-green-50 border border-green-200 text-green-800 rounded-xl p-4 text-sm"
                  >
                    <FontAwesomeIcon icon={faCheckCircle} className="text-green-500 mt-0.5 shrink-0" />
                    <p>
                      <strong>Solicitação enviada com sucesso!</strong> Um de nossos especialistas
                      entrará em contato nas próximas horas.
                    </p>
                  </motion.div>
                )}
                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-start gap-3 bg-red-50 border border-red-200 text-red-800 rounded-xl p-4 text-sm"
                  >
                    <FontAwesomeIcon icon={faExclamationCircle} className="text-red-500 mt-0.5 shrink-0" />
                    <p>
                      Houve um erro no envio. Por favor, tente novamente ou fale conosco diretamente
                      pelo WhatsApp.
                    </p>
                  </motion.div>
                )}
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
