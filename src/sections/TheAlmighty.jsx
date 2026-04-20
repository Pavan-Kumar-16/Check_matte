import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

export default function TheAlmighty({ isDarkMode }) {
  const { t } = useTranslation()

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } 
    }
  }

  return (
    <section id="the-almighty" className="relative overflow-hidden rounded-[48px] py-16 sm:py-24 lg:py-32">
      
      {/* 🎭 BACKGROUND SYSTEM */}
      <div className="absolute inset-0 z-0">
        {/* Base Background & Spotlights */}
        <div className="absolute inset-0 bg-[var(--bg-base)] transition-colors duration-700" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,var(--accent-primary),transparent_60%)] opacity-[0.07]" />
        
        {/* Subtle Chess Grid Pattern */}
        <div 
          className={`absolute inset-0 ${isDarkMode ? 'opacity-[0.03]' : 'opacity-[0.02]'} pointer-events-none`}
          style={{
            backgroundImage: `linear-gradient(var(--accent-primary) 1px, transparent 1px), linear-gradient(90deg, var(--accent-primary) 1px, transparent 1px)`,
            backgroundSize: '100px 100px'
          }}
        />

        {/* Cinematic Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--bg-base)_85%)] opacity-80" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          
          {/* ✍️ TEXT CONTENT (Left Side) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="flex flex-col items-start text-left lg:pr-8"
          >
            {/* Tagline */}
            <motion.div variants={itemVariants} className="flex items-center gap-4 mb-6">
              <span className="h-[2px] w-12 bg-gradient-to-r from-[var(--accent-primary)] to-transparent" />
              <p className="text-xs sm:text-sm font-black uppercase tracking-[0.5em] text-[var(--accent-primary)] font-sans">
                {t('almightySectionName', 'THE ALMIGHTY')}
              </p>
            </motion.div>

            {/* Headline */}
            <motion.h2 
              variants={itemVariants}
              className="font-['Playfair_Display'] text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black uppercase text-[var(--text-primary)] leading-[1.1] tracking-tight"
            >
              <span className="text-[var(--accent-primary)]">{t('invisible', 'INVISIBLE')}</span> VOICE<br />
              {t('controls', 'CONTROLS')} <span className="relative">
                {t('theGame', 'THE GAME')}
                <span className="absolute -bottom-2 left-0 h-1 w-full bg-[var(--accent-primary)] opacity-30 blur-sm" />
              </span>
            </motion.h2>

            {/* Presence Aura (Spotlight effect behind text on hover/scroll) */}
            <div className="absolute -left-20 top-1/4 h-96 w-96 rounded-full bg-[var(--accent-primary)]/5 blur-[120px] pointer-events-none" />
          </motion.div>

          {/* 📽️ VISUAL CENTERPIECE (Right Side) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 20 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative group"
          >
            {/* Outer Glow / Presence Rim */}
            <div className="absolute -inset-4 rounded-[42px] bg-gradient-to-tr from-[var(--accent-primary)]/20 to-transparent blur-2xl opacity-50 group-hover:opacity-80 transition-opacity duration-700" />
            
            {/* The Main Container */}
            <div className="relative aspect-[3/4] sm:aspect-square lg:aspect-[4/5] overflow-hidden rounded-[36px] bg-[var(--bg-elevated)] border border-[var(--border-color)] shadow-[var(--shadow-card)]">
              {/* Media Container with Parallax-style Zoom */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0"
              >
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover brightness-95 group-hover:brightness-100 transition-all duration-700"
                >
                  <source src="/videos/Video_Project_2.mp4" type="video/mp4" />
                </video>
              </motion.div>

              {/* Cinematic Overlays */}
              <div className={`absolute inset-0 bg-gradient-to-t from-[var(--bg-base)] via-transparent to-transparent pointer-events-none ${isDarkMode ? 'opacity-80' : 'opacity-40'}`} />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] mix-blend-multiply opacity-60 pointer-events-none" />

              {/* Corner Chess Accent */}
              <div className="absolute top-8 right-8 w-12 h-12 border-t-2 border-r-2 border-[var(--accent-primary)] opacity-40 pointer-events-none" />
              <div className="absolute bottom-8 left-8 w-12 h-12 border-b-2 border-l-2 border-[var(--accent-primary)] opacity-40 bottom-12 pointer-events-none" />
            </div>

            {/* Decorative Red Streak */}
            <div className="absolute -right-6 -bottom-6 w-3/4 h-[2px] bg-gradient-to-r from-transparent via-[var(--accent-primary)] to-transparent opacity-40 blur-sm" />
          </motion.div>

        </div>
      </div>

      {/* Subtle Grain Overlay for Richness */}
      <div className="absolute inset-0 z-50 pointer-events-none opacity-[0.015] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
    </section>
  )
}