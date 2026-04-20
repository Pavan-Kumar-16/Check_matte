import { useTheme } from '../context/ThemeContext'
import Navbar from './Navbar'
import Footer from './Footer'
import FloatingParticles from './FloatingParticles'

export default function Layout({ children }) {
  const { isDarkMode, toggleDarkMode } = useTheme()

  return (
    <div className="min-h-screen overflow-x-hidden bg-[var(--bg-base)] text-[var(--text-primary)] transition-colors duration-500">
      <FloatingParticles />
      
      {/* Red ambient top glow */}
      {isDarkMode && (
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(circle_at_top_right,_rgba(200,16,46,0.18),_transparent_35%)]" />
      )}

      <div className="relative overflow-hidden">
        <Navbar isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
        <main>
          {children}
        </main>
      </div>
      <Footer isDarkMode={isDarkMode} />
    </div>
  )
}
