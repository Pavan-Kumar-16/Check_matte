import { motion } from 'framer-motion'
import Layout from '../components/Layout'
import { useTheme } from '../context/ThemeContext'

export default function RulesAndRegulations() {
  const { isDarkMode } = useTheme()
  return (
    <Layout>
      <main className="mx-auto max-w-7xl px-6 py-32 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center space-y-6"
        >
          {/* Badge */}
          <span className="inline-flex rounded-full border border-[var(--border-color)] bg-[var(--accent-soft)] px-4 py-2 text-xs uppercase tracking-[0.32em] text-[var(--accent-primary)] font-bold">
            Official Guidelines
          </span>

          {/* Title */}
          <h1 className="font-['Playfair_Display'] text-4xl font-black text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            Rules & Regulations
          </h1>

          {/* Divider */}
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[var(--accent-primary)]" />
            <span className="text-[var(--accent-primary)] opacity-60">♟</span>
            <span className="text-[var(--accent-primary)]">♥</span>
            <span className="text-[var(--accent-primary)] opacity-60">♟</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[var(--accent-primary)]" />
          </div>

          {/* Coming soon card */}
          <div
            className="mx-auto mt-12 max-w-2xl rounded-2xl border border-[var(--border-color)] bg-[var(--bg-elevated)] p-12 shadow-[var(--shadow-card)]"
          >
            <div className="space-y-4">
              <div className="text-5xl">⚖️</div>
              <h2 className="text-2xl font-semibold text-[var(--text-primary)]">Content Coming Soon</h2>
              <p className="text-sm leading-7 text-[var(--text-secondary)] max-w-md mx-auto">
                The rules and regulations for both hosts and contestants will be published here. Check back soon for the official guidelines.
              </p>
              <div className="pt-4">

                <a
                  href="/"
                  className="inline-flex items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-8 py-3 text-sm font-bold uppercase tracking-[0.18em] text-[var(--text-primary)] transition hover:border-[var(--accent-primary)] hover:bg-[var(--accent-soft)]"
                >
                  ← Back to Home
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </Layout>
  )
}
