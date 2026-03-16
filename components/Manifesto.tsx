'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'

const pillars = [
  {
    word: 'Overcome',
    quote: 'I was raised from fear instead of love. I had to unlearn everything to believe in myself.',
    image: '/images/laguru-red.jpg',
  },
  {
    word: 'Disrupt',
    quote: 'I had to change the game. I chose to make something entirely my own.',
    image: '/images/laguru-piano.jpg',
  },
  {
    word: 'Stand Strong',
    quote: 'I let go of music before, but I realized I am simply not the same without it. That was the only sign I needed.',
    image: '/images/laguru-hero.jpg',
    styled: true,
  },
]

export default function Manifesto() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="deck-section bg-cream-concrete concrete flex items-center" ref={ref}>
      <div className="watermark">
        <Image src="/images/laguru-logo-main.png" alt="" width={60} height={30} />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 py-20 w-full">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="text-brand-600 text-[10px] tracking-[0.4em] uppercase font-medium mb-4"
        >
          The Concept
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-black italic text-4xl md:text-6xl text-brand-900 uppercase mb-6"
        >
          Agitese Bien
          <br />
          Antes De Usar
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-brand-700 text-[11px] md:text-xs leading-[1.8] tracking-[0.03em] uppercase max-w-2xl mb-16"
        >
          &ldquo;Shake well before use.&rdquo; After 13 years of being told no, being
          underestimated, and nearly walking away from music entirely, La Guru
          came back unshakeable. This album is the proof. Pain turned into art.
          Fear turned into berraquera. Silence turned into a voice that will
          never be ignored.
        </motion.p>

        {/* Three pillars with images */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {pillars.map((p, i) => (
            <motion.div
              key={p.word}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
            >
              <div className="relative aspect-[3/4] mb-5 overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.word}
                  fill
                  className={`object-cover ${p.styled ? 'grayscale contrast-125 brightness-110' : ''}`}
                />
                {p.styled && (
                  <div className="absolute inset-0 bg-brand-800/20 mix-blend-multiply" />
                )}
              </div>
              <div className="border-t-2 border-brand-800 pt-4">
                <p className="font-display font-black italic text-2xl md:text-3xl text-brand-900 uppercase mb-3">
                  {p.word}
                </p>
                <p className="text-brand-600 text-[11px] leading-[1.8] tracking-[0.02em] italic">
                  &ldquo;{p.quote}&rdquo;
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Closing statement */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
          className="border-l-2 border-brand-700 pl-6 max-w-xl"
        >
          <p className="text-brand-800 text-[11px] md:text-xs leading-[1.8] tracking-[0.03em] uppercase">
            Her music is a refuge, a prayer, an emotional revolution. Writing songs
            is her therapy, her conversation with God, her way of turning every
            scar into something beautiful.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
