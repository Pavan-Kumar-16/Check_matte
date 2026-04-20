import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import kingIcon from '../assets/king_icon.png'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: 'easeOut' } }
}

export default function Hero({ isDarkMode }) {
  const { t } = useTranslation()
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden bg-black">

      {/* 🎬 IMMERSIVE VIDEO BACKGROUND */}
      <div className="absolute inset-0 z-0 h-full w-full">
        <video
          controls
          autoPlay
          loop
          playsInline
          className="h-full w-full object-cover transition-opacity duration-1000"
          style={{ opacity: isDarkMode ? 0.8 : 0.7 }}
        >
          <source src="/videos/Video%20final.mp4" type="video/mp4" />
        </video>

        {/* Subtle Overlay to ensure text readability without washing out the video */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background: isDarkMode
              ? 'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.7))'
              : 'linear-gradient(to bottom, rgba(255,255,255,0.1), rgba(255,255,255,0.3))'
          }}
        />

        {/* Deep Vignette for focus */}
        <div className="absolute inset-0 z-20 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] opacity-60 pointer-events-none" />
      </div>


      {/* Visual Transition to Next Section */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[var(--bg-base)] to-transparent z-40" />
    </section>
  )
}