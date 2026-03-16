'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="deck-section bg-dark-concrete concrete flex items-center justify-center">
      {/* Background: EPK hero image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/epk-hero.jpg"
          alt="La Guru"
          fill
          className="object-cover opacity-50"
          priority
        />
        <div className="absolute inset-0 bg-brand-900/60" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl">
        {/* Official LA GURU logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="mb-8"
        >
          <Image
            src="/images/laguru-logo-white.png"
            alt="LA GURU"
            width={500}
            height={160}
            className="w-[280px] md:w-[420px] lg:w-[500px] h-auto"
            priority
          />
        </motion.div>

        {/* PEREKE */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-display font-bold italic text-4xl md:text-6xl lg:text-7xl text-white/90 tracking-[0.15em] uppercase mb-4"
        >
          PEREKE
        </motion.h2>

        {/* Album name */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-white/40 text-[10px] md:text-xs tracking-[0.4em] uppercase font-light"
        >
          Agitese Bien Antes de Usar
        </motion.p>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2.5 }}
            className="w-[1px] h-12 bg-gradient-to-b from-transparent via-white/40 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  )
}
