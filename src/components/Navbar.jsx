import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Menu, X, Sun, Moon } from 'lucide-react'
import Logo from './Logo'
import kingIcon from '../assets/king_icon.png'

function normalizeAnchor(item) {
  return item.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9\-]/g, '')
}

export default function Navbar({ isDarkMode, toggleDarkMode }) {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const { t, i18n } = useTranslation()
  const isHome = location.pathname === '/'
  const navLinks = [t('home'), t('about'), t('concept'), t('howItWorks'), t('contact')]

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'kn' : 'en')
  }

  return (
    <motion.nav
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="sticky top-0 z-50 w-full border-b border-[var(--border-color)] bg-[var(--bg-base)]/80 shadow-[var(--shadow-card)] backdrop-blur-xl transition-colors duration-500"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 text-sm text-[var(--text-primary)] md:px-8 lg:px-10">

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3 text-lg font-semibold uppercase tracking-[0.24em] text-[var(--text-primary)]">
          <Logo />
          <span className="flex items-center">CHECK MA<img src={kingIcon} alt="King" className="h-[0.85em] w-auto mx-0.5" style={{ filter: isDarkMode ? 'invert(1)' : 'none' }} />TE</span>
        </Link>

        {/* RIGHT SIDE CONTROLS AND LINKS */}
        <div className="flex items-center gap-4 md:gap-8">

          {/* DESKTOP LINKS */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((item) =>
              isHome ? (
                <a
                  key={item}
                  href={`#${normalizeAnchor(item)}`}
                  className="text-[var(--text-secondary)] transition duration-200 hover:text-[var(--accent-primary)]"
                >
                  {item}
                </a>
              ) : (
                <Link
                  key={item}
                  to={`/#${normalizeAnchor(item)}`}
                  className="text-[var(--text-secondary)] transition duration-200 hover:text-[var(--accent-primary)]"
                >
                  {item}
                </Link>
              )
            )}

            {/* RULES LINK */}
            <Link
              to="/rules-and-regulations"
              className={`transition duration-200 ${location.pathname === '/rules-and-regulations'
                ? 'text-[var(--accent-primary)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--accent-primary)]'
                }`}
            >
              {t('rules')}
            </Link>
          </div>

          <div className="flex items-center gap-3">
            {/* THEME TOGGLE */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent-primary)] transition-colors"
              aria-label="Toggle theme"
            >
              {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* LANGUAGE TOGGLE SWITCH */}
            <div className="flex items-center gap-2">
              <span className={`text-[10px] font-bold tracking-wider transition-colors ${i18n.language === 'en' ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)]'}`}>EN</span>
              <button
                type="button"
                onClick={toggleLanguage}
                className={`relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${i18n.language === 'kn' ? 'bg-[var(--accent-primary)]' : 'bg-[var(--bg-surface)]'
                  }`}
                aria-label="Toggle language to Kannada"
              >
                <span
                  className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${i18n.language === 'kn' ? 'translate-x-4' : 'translate-x-0'
                    }`}
                />
              </button>
              <span className={`text-[10px] font-bold tracking-wider transition-colors ${i18n.language === 'kn' ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)]'}`}>KN</span>
            </div>
          </div>

          {/* MOBILE BUTTON */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition hover:border-[var(--accent-primary)] hover:bg-[var(--accent-soft)] md:hidden"
            aria-expanded={open}
            aria-label="Toggle navigation"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="border-t border-[var(--border-color)] bg-[var(--bg-base)]/95 px-5 pb-5 pt-3 backdrop-blur-xl md:hidden">
          <div className="space-y-3">
            {navLinks.map((item) =>
              isHome ? (
                <a
                  key={item}
                  href={`#${normalizeAnchor(item)}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-3 text-base text-[var(--text-primary)] transition hover:border-[var(--accent-primary)] hover:bg-[var(--accent-soft)]"
                >
                  {item}
                </a>
              ) : (
                <Link
                  key={item}
                  to={`/#${normalizeAnchor(item)}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-3 text-base text-[var(--text-primary)] transition hover:border-[var(--accent-primary)] hover:bg-[var(--accent-soft)]"
                >
                  {item}
                </Link>
              )
            )}

            {/* RULES MOBILE */}
            <Link
              to="/rules-and-regulations"
              onClick={() => setOpen(false)}
              className="block rounded-xl border border-[var(--accent-primary)]/40 bg-[var(--accent-soft)] px-4 py-3 text-base text-[var(--accent-primary)] transition hover:bg-[var(--accent-secondary)] hover:text-white"
            >
              {t('rules')}
            </Link>
          </div>
        </div>
      )}
    </motion.nav>
  )
}
