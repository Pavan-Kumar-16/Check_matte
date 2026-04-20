import { motion } from 'framer-motion'
import { Swords, Crown } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function EliminationFinale({ isDarkMode }) {
  const { t } = useTranslation()

  const cards = [
    {
      title: t('elimCardTitle'),
      description: t('elimCardDesc'),
      icon: <Swords className="w-8 h-8 text-[var(--accent-primary)]" />,
      label: t('elimCardLabel'),
      tag: t('elimCardTag'),
    },
    {
      title: t('finaleCardTitle'),
      description: t('finaleCardDesc'),
      icon: <Crown className="w-8 h-8 text-amber-500" />,
      label: t('finaleCardLabel'),
      tag: t('finaleCardTag'),
    }
  ]

  return (
    <section id="elimination-finale" className="relative overflow-hidden rounded-[36px] border border-[var(--border-color)] bg-[var(--bg-base)] px-6 py-14 shadow-[var(--shadow-card)] sm:px-10 sm:py-20 lg:px-14">
      {/* Background blend */}
      <div className="absolute inset-0">
        <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-[#2D0A0A] via-[#1A0A0A] to-[#0F0505]' : 'bg-[var(--bg-surface)]'}`} />
        <div className="absolute top-1/3 left-1/4 h-96 w-96 rounded-full bg-[var(--accent-primary)]/5 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.32em] text-[var(--accent-primary)] font-bold">{t('elimFinaleSubtitle')}</p>
          <h2 className="mt-4 font-['Playfair_Display'] text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {t('elimFinaleTitle')}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-[var(--text-secondary)] sm:text-lg">
            {t('elimFinaleDesc')}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {cards.map((card, index) => {
            const isFinale = index === 1;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.75, delay: index * 0.15, ease: 'easeOut' }}
                whileHover={{ scale: 1.02 }}
                className={`group relative overflow-hidden rounded-[24px] border p-8 sm:p-10 transition-all duration-500 shadow-[var(--shadow-card)] ${
                  isFinale 
                    ? (isDarkMode ? 'border-amber-900/30 bg-gradient-to-br from-[#261405] via-[#1A0A02] to-[#0B0401]' : 'border-amber-200 bg-amber-50/30') 
                    : 'border-[var(--border-color)] bg-[var(--bg-elevated)]'
                }`}
              >
                <div className="relative z-10 flex h-full flex-col">
                  <div className="flex items-center gap-5 mb-8">
                    {/* Icon with glow */}
                    <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border text-2xl shadow-inner ${
                      isFinale 
                        ? 'border-amber-800/30 bg-amber-950/20' 
                        : 'border-[var(--border-color)] bg-[var(--bg-surface)]'
                    }`}>
                      {card.icon}
                    </div>
                    <div>
                      {/* Tag pill */}
                      <span className={`inline-block mb-2 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.25em] ${
                        isFinale 
                          ? 'border-amber-800/30 bg-amber-950/20 text-amber-500' 
                          : 'border-[var(--accent-primary)]/20 bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                      }`}>
                        {card.tag}
                      </span>
                      <h3 className={`text-2xl sm:text-3xl font-bold ${
                        isFinale ? 'text-amber-600' : 'text-[var(--accent-primary)]'
                      }`}>{card.title}</h3>
                    </div>
                  </div>

                  <p className="text-base leading-relaxed text-[var(--text-secondary)] mb-8 flex-grow">
                    {card.description}
                  </p>

                  {/* Bottom indicator */}
                  <div className="mt-auto flex items-center gap-3">
                    <span className={`h-1 w-6 rounded-full transition-all duration-300 group-hover:w-10 ${
                      isFinale ? 'bg-amber-500' : 'bg-[var(--accent-primary)]'
                    }`} />
                    <span className={`text-[11px] font-bold uppercase tracking-[0.2em] ${
                      isFinale ? 'text-amber-600' : 'text-[var(--accent-primary)]'
                    }`}>{card.label}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  )
}