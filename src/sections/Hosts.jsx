import { motion } from 'framer-motion'
import { Mic } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function Hosts({ isDarkMode }) {
  const { t } = useTranslation()

  const hosts = [
    {
      name: t('host1Name'),
      role: t('host1Role'),
      description: t('host1Desc'),
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop'
    },
    {
      name: t('host2Name'),
      role: t('host2Role'),
      description: t('host2Desc'),
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop'
    }
  ]
  return (
    <section
      id="hosts"
      className="relative overflow-hidden rounded-[36px] border border-[var(--border-color)] bg-[var(--bg-base)] px-6 py-16 shadow-[var(--shadow-card)] sm:px-10 sm:py-24 lg:px-14"
    >
      {/* Cinematic background */}
      <div className="absolute inset-0">
        <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-[#3D1515] via-[#2D0F0F] to-transparent' : 'bg-[var(--bg-surface)]'}`} />
        <div className="absolute top-0 left-1/4 h-80 w-80 rounded-full bg-[var(--accent-primary)]/5 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section header */}
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.32em] text-[var(--accent-primary)] font-bold">{t('hostSub')}</p>
          <h2 className="mt-4 font-['Playfair_Display'] text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {t('hostsTitleAlt')} <span className="text-[var(--accent-primary)] italic">Hosts</span>
          </h2>
        </div>

        {/* Two-column hosts grid without card wrapper */}
        <div className="grid gap-8 md:grid-cols-2">
          {hosts.map((host, index) => (
            <motion.div
              key={host.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: 'easeOut' }}
              className="flex flex-col items-center text-center"
            >
              {/* Host image circle with glow */}
              <div className="relative mb-8">
                {/* Glow ring background */}
                <div className="absolute inset-0 rounded-full bg-[var(--accent-primary)] opacity-10 blur-2xl scale-110" />

                {/* Main avatar circle */}
                <div className="relative flex h-56 w-56 items-center justify-center rounded-full border-4 border-[var(--accent-primary)] bg-[var(--bg-base)] shadow-[var(--shadow-glow)] overflow-hidden">
                  <img
                    src={host.image}
                    alt={host.name}
                    className="h-full w-full object-cover brightness-95 contrast-[1.1]"
                  />
                </div>

                {/* Microphone badge */}
                <div className="absolute bottom-2 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent-primary)] text-white shadow-lg">
                  <Mic className="w-5 h-5" />
                </div>
              </div>

              {/* Host info */}
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--accent-primary)] font-bold mb-2">
                {host.role}
              </p>
              <h3 className="text-2xl font-semibold text-[var(--text-primary)] tracking-tight mb-4">
                {host.name}
              </h3>

              {/* Bio description */}
              <p className="text-sm leading-6 text-[var(--text-secondary)]">
                {host.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
