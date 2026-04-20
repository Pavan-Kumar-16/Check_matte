import { motion } from 'framer-motion'
import { ChessKing } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import kingIcon from '../assets/king_icon.png'
import { useParallax } from '../hooks/useParallax'

const sectionFade = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: 'easeOut' } }
}

export default function About({ isDarkMode }) {
  const { ref, y } = useParallax(30)
  const { t } = useTranslation()

  return (
    <section id="about" className="relative py-16 sm:py-20">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        {/* Left — Text */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionFade}
          className="space-y-6"
        >
          <p className="text-sm uppercase tracking-[0.28em] text-[var(--accent-primary)] font-bold">{t('aboutTitle')}</p>
          <h2 className="font-['Playfair_Display'] text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {t('aboutHeading')}
          </h2>
          <p className="max-w-2xl text-base leading-8 text-[var(--text-secondary)] sm:text-lg">
            <span className="font-extrabold inline-flex items-center text-[var(--text-primary)]">CHECK MA<img src={kingIcon} alt="King" className={`h-[1em] w-auto mx-0.5 ${isDarkMode ? 'invert' : ''}`} style={{ filter: isDarkMode ? 'invert(1)' : 'none' }} />TE</span> {t('aboutText1Rem')}
          </p>
          <p className="max-w-2xl text-base leading-8 text-[var(--text-secondary)] sm:text-lg">
            {t('aboutText2Alt')}
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionFade}
          className="relative overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-card)]"
          style={{ y }}
        >
          {/* Corner accent */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[var(--accent-primary)]/10 to-transparent rounded-bl-[48px]" />
          {/* Left accent bar */}
          <div className="absolute left-0 top-6 bottom-6 w-[3px] bg-gradient-to-b from-[var(--accent-primary)] via-[var(--accent-secondary)] to-transparent rounded-full" />

          <div className="pl-5 space-y-5">
            {/* Tag */}
            <span className="inline-block rounded-full bg-[var(--accent-soft)] border border-[var(--accent-primary)]/20 px-3 py-1 text-xs uppercase tracking-[0.24em] text-[var(--accent-primary)] font-semibold">
              {t('aboutTag')}
            </span>

            <h3 className="text-xl font-semibold text-[var(--text-primary)]">
              {t('aboutCardTitle')}
            </h3>

            <p className="text-sm leading-7 text-[var(--text-secondary)]">
              {t('aboutCardDesc')}
            </p>

            {/* Format list */}
            <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-color)] p-5 mt-2">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--accent-primary)] font-bold mb-4">{t('showFormat')}</p>
              <ul className="space-y-3">
                {[t('aboutLi1'), t('aboutLi2'), t('aboutLi3')].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] shadow-[var(--shadow-glow)] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}