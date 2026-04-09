import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: 'easeOut' } }
}

export default function TheAlmighty() {
  return (
    <section id="the-almighty" className="relative overflow-hidden rounded-[36px] border border-red-900/30 bg-[#1A0A0A] px-6 py-20 shadow-[0_40px_120px_rgba(139,0,0,0.3)] sm:px-10 sm:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(200,16,46,0.12),_transparent_40%)]" />
      <div className="relative mx-auto max-w-3xl">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="space-y-8 text-center"
        >
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-red-950 border border-red-800/40 text-2xl shadow-[0_0_60px_rgba(200,90,40,0.35)] animate-pulse-slow">
            👁️‍🗨️
          </div>
          <p className="text-sm uppercase tracking-[0.32em] text-red-400">The Almighty</p>
          <h2 className="font-['Playfair_Display'] text-4xl font-black uppercase tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
            Invisible Voice That Controls the Game
          </h2>
          <p className="mx-auto max-w-2xl text-lg leading-8 text-red-100/80 sm:text-xl">
            An unseen authority with a commanding voice guides contestants through every twist. From the shadows, The Almighty delivers challenges, reveals secrets, and decides eliminations—shaping romance and fate without ever being seen.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
