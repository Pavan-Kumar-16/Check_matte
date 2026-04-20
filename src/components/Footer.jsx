import Logo from './Logo'
import { useTranslation } from 'react-i18next'
import { Camera } from 'lucide-react'
import kingIcon from '../assets/king_icon.png'

export default function Footer({ isDarkMode }) {
  const { t } = useTranslation()
  return (
    <footer className="border-t border-[var(--border-color)] bg-[var(--bg-base)] py-10 text-[var(--text-muted)] shadow-[var(--shadow-card)]">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-[var(--text-primary)]">
            <Logo />
            <div>
              <p className="text-lg font-semibold uppercase tracking-[0.24em] text-[var(--text-primary)] flex items-center">CHECK MA<img src={kingIcon} alt="King" className={`h-[1em] w-auto mx-0.5 ${isDarkMode ? 'invert' : ''}`} style={{ filter: isDarkMode ? 'invert(1)' : 'none' }} />TE</p>
              <p className="text-sm text-[var(--text-muted)]">{t('footerTagline')}</p>
            </div>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-[auto_auto] sm:items-center">
          <div className="flex flex-wrap items-center gap-5 text-sm">
            {['Home', 'About', 'Concept', 'How It Works', 'Contact'].map((link) => (
              <a key={link} href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} className="transition text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">
                {link}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4 text-[var(--text-secondary)]">
            {[
              { label: 'Instagram', href: 'https://www.instagram.com/incinee.official?igsh=emhjZWszZ255Z2Fm' }
            ].map(({ label, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="transition hover:text-[var(--accent-primary)]">
                <svg
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.209-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-[var(--border-color)] px-6 pt-6 text-center text-xs text-[var(--text-muted)] sm:px-8 lg:px-12">
        © 2026 CHECK MA<img src={kingIcon} alt="King" className={`inline-block h-[1em] w-auto mx-0.5 ${isDarkMode ? 'invert' : ''}`} style={{ filter: isDarkMode ? 'invert(1)' : 'none' }} />TE. All rights reserved.
      </div>
    </footer>
  )
}