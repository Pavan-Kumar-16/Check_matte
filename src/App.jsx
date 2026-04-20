import './index.css'
import './i18n' // Import i18n configuration
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Layout from './components/Layout'
import Hero from './sections/Hero'
import About from './sections/About'
import Concept from './sections/Concept'
import HowItWorks from './sections/HowItWorks'
import TheAlmighty from './sections/TheAlmighty'
import EliminationFinale from './sections/EliminationFinale'
import Hosts from './sections/Hosts'
import Lenis from 'lenis'
import { useTheme } from './context/ThemeContext'

const sectionFade = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: 'easeOut' } }
}

function App() {
  const { isDarkMode } = useTheme()
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      smoothTouch: false,
      touchMultiplier: 2
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    const id = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    const handleMouseMove = (e) => setMousePosition({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <Layout>
      {/* Red mouse glow */}
      <div
        className="pointer-events-none fixed left-0 top-0 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,var(--accent-primary),transparent_70%)] opacity-10 blur-3xl z-0"
        style={{ transform: `translate(${mousePosition.x - 192}px, ${mousePosition.y - 192}px)` }}
      />

      {/* Hero Section - Edge-to-Edge */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
        <Hero isDarkMode={isDarkMode} />
      </motion.div>

      {/* Rest of the content - Constrained Container */}
      <div className="mx-auto max-w-7xl px-6 pb-16 sm:px-8 lg:px-12">
        {[About, Concept, HowItWorks, EliminationFinale, TheAlmighty, Hosts].map((Section, i) => (
          <motion.section
            key={i}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={sectionFade}
            className="mt-24"
          >
            <Section isDarkMode={isDarkMode} />
          </motion.section>
        ))}
      </div>
    </Layout>
  )
}

export default App
