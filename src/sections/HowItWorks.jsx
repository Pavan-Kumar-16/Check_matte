import { motion } from 'framer-motion'
import { Mic, DoorOpen, Brain, Search, Swords, Trophy } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function HowItWorks({ isDarkMode }) {
  const { t } = useTranslation()

  const steps = [
    { title: t('auditions'), description: t('auditionsDesc'), icon: <Mic className="w-6 h-6 text-[var(--accent-primary)]" /> },
    { title: t('entry'), description: t('entryDesc'), icon: <DoorOpen className="w-6 h-6 text-[var(--accent-primary)]" /> },
    { title: t('tasks'), description: t('tasksDesc'), icon: <Brain className="w-6 h-6 text-[var(--accent-primary)]" /> },
    { title: t('clues'), description: t('cluesDesc'), icon: <Search className="w-6 h-6 text-[var(--accent-primary)]" /> },
    { title: t('elimination'), description: t('eliminationDesc'), icon: <Swords className="w-6 h-6 text-[var(--accent-primary)]" /> },
    { title: t('finale'), description: t('finaleDesc'), icon: <Trophy className="w-6 h-6 text-[var(--accent-primary)]" /> }
  ]

  return (
    <section id="how-it-works" className="relative overflow-hidden rounded-[36px] border border-[var(--border-color)] bg-[var(--bg-base)] px-6 py-12 shadow-[var(--shadow-card)] sm:px-10 sm:py-16 lg:px-14">
      {/* Visual Background - Chess Pattern */}
      <div
        className={`absolute inset-0 pointer-events-none ${isDarkMode ? 'opacity-[0.05]' : 'opacity-[0.03]'}`}
        style={{
          backgroundImage: `
            linear-gradient(45deg, var(--accent-primary) 25%, transparent 25%, transparent 75%, var(--accent-primary) 75%, var(--accent-primary)), 
            linear-gradient(45deg, var(--accent-primary) 25%, transparent 25%, transparent 75%, var(--accent-primary) 75%, var(--accent-primary))`,
          backgroundSize: '48px 48px',
          backgroundPosition: '0 0, 24px 24px'
        }}
      />
      
      {/* Dynamic Glow */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,var(--accent-primary),transparent_70%)] opacity-5" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm uppercase tracking-[0.32em] text-[var(--accent-primary)] font-bold">{t('howItWorksTitle')}</p>
          <h2 className="mt-4 font-['Playfair_Display'] text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {t('hiwHeading')}
          </h2>
          <p className="mt-4 text-base leading-8 text-[var(--text-secondary)] sm:text-lg">
            {t('hiwDesc')}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: 'easeOut' }}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-card)]"
            >
              {/* Step number — diagonal badge */}
              <div className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--bg-surface)] border border-[var(--border-color)] text-xs font-bold text-[var(--accent-primary)]">
                {String(index + 1).padStart(2, '0')}
              </div>

              {/* Icon */}
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--bg-surface)] border border-[var(--border-color)] text-xl shadow-inner text-[var(--accent-primary)]">
                {step.icon}
              </div>

              <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">{step.title}</h3>
              <p className="text-sm leading-6 text-[var(--text-secondary)] transition-colors">
                {step.description}
              </p>

              {/* Bottom status tag */}
              <div className="mt-5 flex items-center gap-2">
                <span className="h-1 w-4 rounded-full bg-[var(--accent-primary)]/60 group-hover:w-6 group-hover:bg-[var(--accent-primary)] transition-all duration-300" />
                <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--accent-primary)]/70 font-bold">
                  {index === 0 ? t('hiwTag1') : index === steps.length - 1 ? t('hiwTag2') : t('hiwTag3')}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
