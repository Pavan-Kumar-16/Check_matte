import { motion } from 'framer-motion'
import { Users, Ghost, Shield } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function Concept({ isDarkMode }) {
  const { t } = useTranslation()

  const cardData = [
    {
      title: t('conceptCard1Title'),
      description: t('conceptCard1Desc'),
      icon: <Users className="w-6 h-6 text-[var(--accent-primary)]" />,
      label: t('conceptCard1Label'),
      tag: t('conceptCard1Tag'),
    },
    {
      title: t('conceptCard2Title'),
      description: t('conceptCard2Desc'),
      icon: <Ghost className="w-6 h-6 text-[var(--accent-primary)]" />,
      label: t('conceptCard2Label'),
      tag: t('conceptCard2Tag'),
    }
  ]

  return (
    <section id="concept" className="relative overflow-hidden rounded-[36px] border border-[var(--border-color)] bg-[var(--bg-base)] px-6 py-10 shadow-[var(--shadow-card)] sm:px-10 lg:px-12">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,var(--accent-primary),transparent_30%),radial-gradient(circle_at_bottom_right,var(--accent-secondary),transparent_40%)] opacity-5" />

      <div className="relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        {/* Left text */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          className="space-y-6"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--accent-primary)] font-bold">{t('conceptSub')}</p>
          <h2 className="font-['Playfair_Display'] text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {t('conceptHeading')}
          </h2>
          <p className="max-w-2xl text-base leading-8 text-[var(--text-secondary)] sm:text-lg">
            {t('conceptDesc')}
          </p>

          {/* Decorative chess divider */}
          <div className="flex items-center gap-3 pt-2">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--accent-primary)]/30 to-transparent" />
            <Shield className="text-[var(--accent-primary)] w-5 h-5 opacity-60" />
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--accent-primary)]/30 to-transparent" />
          </div>
        </motion.div>

        {/* Right cards */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          className="grid gap-5"
        >
          {cardData.map((card, i) => (
            <motion.div
              key={card.title}
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ duration: 0.2 }}
              className="group relative overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-card)]"
            >
              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-[var(--accent-primary)]/5 to-transparent rounded-bl-[40px]" />

              {/* Left red border accent */}
              <div className="absolute left-0 top-4 bottom-4 w-[3px] bg-gradient-to-b from-[var(--accent-primary)] via-[var(--accent-secondary)] to-transparent rounded-full" />

              <div className="flex items-start gap-4 pl-4">
                {/* Icon tile */}
                <div className="flex-shrink-0 flex h-14 w-14 items-center justify-center rounded-xl bg-[var(--bg-surface)] border border-[var(--border-color)] text-2xl shadow-inner">
                  {card.icon}
                </div>

                <div className="flex-1 min-w-0">
                  {/* Tag pill */}
                  <span className="inline-block mb-2 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-primary)]/20 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.25em] text-[var(--accent-primary)] font-bold">
                    {card.tag}
                  </span>
                  <h3 className="text-xl font-semibold text-[var(--text-primary)]">{card.title}</h3>
                </div>
              </div>

              <p className="mt-4 pl-4 text-sm leading-7 text-[var(--text-secondary)]">
                {card.description}
              </p>

              {/* Bottom label */}
              <div className="mt-5 pl-4 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] shadow-[var(--shadow-glow)]" />
                <span className="text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)] font-bold">{card.label}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}