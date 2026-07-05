import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faLocationDot,
  faEnvelope,
  faPhone,
  faClock,
} from '@fortawesome/free-solid-svg-icons'
import { faLinkedin, faInstagram, faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { COMPANY, NAV_LINKS } from '@data/siteData'
import logoImg from '@assets/logo-PGS (2).png'

const WA_URL = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
  'Olá! Vim pelo site e gostaria de conversar sobre as soluções da PGS.'
)}`

const FOOTER_LINKS = NAV_LINKS.filter((l) => !l.megaMenu)
const SERVICE_LINKS = [
  { label: 'e-SUS PEC', to: '/servicos/e-sus-pec' },
  { label: 'DIGISUS', to: '/servicos/digisus' },
  { label: 'CNES', to: '/servicos/cnes' },
  { label: 'SIOPS', to: '/servicos/siops' },
  { label: 'Planejamento Municipal', to: '/servicos/planejamento-municipal' },
  { label: 'Auditoria Ambulatorial', to: '/servicos/auditoria' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[var(--color-primary-dark)] text-white">
      {/* Main footer */}
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-5 inline-block bg-white p-2 rounded-xl">
              <img src={logoImg} alt="PGS Assessoria" className="h-10 w-auto object-contain" />
            </Link>

            <p className="text-sm text-white/70 leading-relaxed mb-6">
              Consultoria especializada para prefeituras municipais e Secretarias de Saúde. Foco
              técnico e tecnológico para assegurar conformidade e eficácia no SUS.
            </p>

            <div className="flex items-center gap-3">
              <a
                href={COMPANY.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn PGS Assessoria"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[var(--color-primary-premium)] flex items-center justify-center transition-colors"
              >
                <FontAwesomeIcon icon={faLinkedin} className="text-sm" />
              </a>
              <a
                href={COMPANY.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram PGS Assessoria"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-pink-500 flex items-center justify-center transition-colors"
              >
                <FontAwesomeIcon icon={faInstagram} className="text-sm" />
              </a>
              <a
                href={WA_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp PGS Assessoria"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#25D366] flex items-center justify-center transition-colors"
              >
                <FontAwesomeIcon icon={faWhatsapp} className="text-sm" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[var(--color-gold)] font-bold text-xs uppercase tracking-widest mb-5">
              Links Rápidos
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/politica-privacidade"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  Política de Privacidade
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[var(--color-gold)] font-bold text-xs uppercase tracking-widest mb-5">
              Nossos Serviços
            </h4>
            <ul className="space-y-3">
              {SERVICE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[var(--color-gold)] font-bold text-xs uppercase tracking-widest mb-5">
              Contato
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FontAwesomeIcon
                  icon={faLocationDot}
                  className="text-[var(--color-gold)] mt-0.5 shrink-0"
                />
                <span className="text-sm text-white/70 leading-relaxed">
                  {COMPANY.address.street}, {COMPANY.address.neighborhood}, {COMPANY.address.city}{' '}
                  — {COMPANY.address.state}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FontAwesomeIcon icon={faEnvelope} className="text-[var(--color-gold)] shrink-0" />
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FontAwesomeIcon icon={faPhone} className="text-[var(--color-gold)] shrink-0" />
                <a
                  href={WA_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  (85) 99999-9999
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FontAwesomeIcon icon={faClock} className="text-[var(--color-gold)] shrink-0" />
                <span className="text-sm text-white/70">{COMPANY.hours}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/50">
            © {year} PGS Assessoria. Todos os direitos reservados.
          </p>
          <p className="text-xs text-white/40">
            Planejamento, Gestão e Consultoria em Saúde Pública Municipal
          </p>
        </div>
      </div>
    </footer>
  )
}
