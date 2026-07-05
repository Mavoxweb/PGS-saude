import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faBars,
  faTimes,
  faChevronDown,
  faArrowRight,
} from '@fortawesome/free-solid-svg-icons'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { NAV_LINKS, COMPANY } from '@data/siteData'
import { useScrolled } from '@hooks/useScrolled'
import { useApp } from '@context/AppContext'
import logoImg from '@assets/logo-PGS (2).png'

const WA_URL = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
  'Olá, gostaria de solicitar uma proposta de consultoria.'
)}`

// Mega Menu Column Component
function MegaMenuColumn({ column }) {
  return (
    <div>
      <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--color-gold)] mb-4">
        {column.title}
      </h3>
      <ul className="space-y-1">
        {column.links.map((link) =>
          link.isAction ? (
            <li key={link.label} className="pt-2">
              <Link
                to={link.to}
                className="text-[var(--color-primary-premium)] text-sm font-semibold hover:underline"
              >
                {link.label}
              </Link>
            </li>
          ) : (
            <li key={link.label}>
              <Link
                to={link.to}
                className="flex flex-col gap-0.5 py-2 px-3 rounded-lg hover:bg-[rgba(22,120,211,0.06)] transition-colors group"
              >
                <span className="text-[var(--color-primary-dark)] font-semibold text-sm group-hover:text-[var(--color-primary-premium)] transition-colors">
                  {link.label}
                </span>
                {link.sub && (
                  <span className="text-xs text-[var(--color-text-muted)]">{link.sub}</span>
                )}
              </Link>
            </li>
          )
        )}
      </ul>
    </div>
  )
}

// Desktop Nav Item
function NavItem({ item }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  if (!item.megaMenu) {
    return (
      <li>
        <NavLink
          to={item.to}
          className={({ isActive }) =>
            `text-sm font-semibold transition-colors px-1 py-1 ${
              isActive
                ? 'text-[var(--color-primary-premium)]'
                : 'text-[var(--color-primary-dark)] hover:text-[var(--color-primary-premium)]'
            }`
          }
        >
          {item.label}
        </NavLink>
      </li>
    )
  }

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        className="flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary-dark)] hover:text-[var(--color-primary-premium)] transition-colors py-1 px-1"
        aria-expanded={open}
        aria-haspopup="true"
      >
        {item.label}
        <FontAwesomeIcon
          icon={faChevronDown}
          className={`text-[10px] transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[700px] bg-white rounded-2xl shadow-[var(--shadow-premium)] border border-[var(--color-border-sutil)] p-6 z-50"
          >
            <div className="grid grid-cols-3 gap-6">
              {item.megaMenu.columns.map((col) => (
                <MegaMenuColumn key={col.title} column={col} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

// Mobile Menu
function MobileMenu({ onClose }) {
  const { mobileMenuOpen } = useApp()
  const [expandedSections, setExpandedSections] = useState({})

  const toggleSection = (label) => {
    setExpandedSections((prev) => ({ ...prev, [label]: !prev[label] }))
  }

  return (
    <AnimatePresence>
      {mobileMenuOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
          />

          {/* Drawer */}
          <motion.nav
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-[300px] bg-white z-50 shadow-[var(--shadow-premium)] lg:hidden flex flex-col"
          >
            <div className="flex items-center justify-between p-5 border-b border-[var(--color-border-sutil)]">
              <Link to="/" onClick={onClose} className="flex items-center gap-2">
                <img src={logoImg} alt="PGS Assessoria" className="h-8 w-auto object-contain" />
              </Link>
              <button
                onClick={onClose}
                aria-label="Fechar menu"
                className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
              >
                <FontAwesomeIcon icon={faTimes} className="text-[var(--color-primary-dark)]" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-1">
              {NAV_LINKS.map((item) =>
                item.megaMenu ? (
                  <div key={item.label}>
                    <button
                      onClick={() => toggleSection(item.label)}
                      className="w-full flex items-center justify-between py-3 px-3 rounded-lg text-sm font-semibold text-[var(--color-primary-dark)] hover:bg-gray-50 transition-colors"
                    >
                      {item.label}
                      <FontAwesomeIcon
                        icon={faChevronDown}
                        className={`text-xs transition-transform ${expandedSections[item.label] ? 'rotate-180' : ''}`}
                      />
                    </button>
                    <AnimatePresence>
                      {expandedSections[item.label] && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden pl-3"
                        >
                          {item.megaMenu.columns.map((col) => (
                            <div key={col.title} className="mt-2">
                              <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-text-light)] px-3 mb-1">
                                {col.title}
                              </p>
                              {col.links
                                .filter((l) => !l.isAction)
                                .map((link) => (
                                  <Link
                                    key={link.label}
                                    to={link.to}
                                    onClick={onClose}
                                    className="block py-2 px-3 text-sm text-[var(--color-text-muted)] hover:text-[var(--color-primary-premium)] hover:bg-gray-50 rounded-lg transition-colors"
                                  >
                                    {link.label}
                                  </Link>
                                ))}
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `block py-3 px-3 rounded-lg text-sm font-semibold transition-colors ${
                        isActive
                          ? 'text-[var(--color-primary-premium)] bg-blue-50'
                          : 'text-[var(--color-primary-dark)] hover:bg-gray-50'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                )
              )}
            </div>

            <div className="p-5 border-t border-[var(--color-border-sutil)]">
              <a
                href={WA_URL}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp w-full justify-center"
              >
                <FontAwesomeIcon icon={faWhatsapp} />
                Solicitar Proposta
              </a>
            </div>
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  )
}

// Main Header
export default function Header() {
  const scrolled = useScrolled(50)
  const { mobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useApp()
  const location = useLocation()

  // Close mobile menu on route change
  useEffect(() => {
    closeMobileMenu()
  }, [location.pathname, closeMobileMenu])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-[var(--shadow-md)] py-3'
            : 'bg-white/90 backdrop-blur-sm py-4'
        }`}
      >
        <div className="container flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group" aria-label="PGS Assessoria Home">
            <img src={logoImg} alt="PGS Assessoria" className="h-10 sm:h-12 w-auto object-contain drop-shadow-md group-hover:scale-[1.02] transition-transform" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center" aria-label="Navegação principal">
            <ul className="flex items-center gap-7">
              {NAV_LINKS.map((item) => (
                <NavItem key={item.label} item={item} />
              ))}
            </ul>
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {scrolled && (
              <motion.a
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                href={WA_URL}
                target="_blank"
                rel="noreferrer"
                className="hidden lg:inline-flex btn btn-primary py-2.5 px-5 text-sm"
              >
                Solicitar Proposta
                <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
              </motion.a>
            )}

            {/* Mobile hamburger */}
            <button
              onClick={toggleMobileMenu}
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <AnimatePresence mode="wait">
                {mobileMenuOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <FontAwesomeIcon
                      icon={faTimes}
                      className="text-[var(--color-primary-dark)] text-lg"
                    />
                  </motion.span>
                ) : (
                  <motion.span
                    key="bars"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <FontAwesomeIcon
                      icon={faBars}
                      className="text-[var(--color-primary-dark)] text-lg"
                    />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <MobileMenu onClose={closeMobileMenu} />
    </>
  )
}
