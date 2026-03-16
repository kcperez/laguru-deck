'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'

export default function Album() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="deck-section bg-cream-concrete concrete flex items-center" ref={ref}>
      <div className="watermark">
        <Image src="/images/laguru-logo-main.png" alt="" width={60} height={30} />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 py-20 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Album info */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="font-display font-black italic text-4xl md:text-6xl text-brand-900 uppercase mb-8"
            >
              Agitese Bien
              <br />
              Antes De Usar
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-3 mb-10"
            >
              {[
                ['Genre', 'Latin Hip-Hop / R&B / Salsa Fusion'],
                ['Theme', 'Personal growth, self-discovery, love, self-worth, relationships, connection, loss, intimacy, empowerment'],
                ['Distributor', 'Flavorland & Interscope Records'],
                ['Release', 'May 2026 (Tentative)'],
              ].map(([label, value]) => (
                <div key={label} className="flex gap-6">
                  <span className="text-brand-500 text-[10px] tracking-[0.15em] uppercase w-24 shrink-0">
                    {label}
                  </span>
                  <span className="text-brand-800 text-[10px] tracking-[0.15em] uppercase">
                    {value}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* Album description */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-4 text-brand-700 text-[11px] md:text-xs leading-[1.8] tracking-[0.03em] uppercase mb-10"
            >
              <p>
                A new sound in Latin music, mixing old school hip-hop with rap, R&amp;B, salsa
                and live instrumentals combined with La Guru&rsquo;s soulful voice,
                creating her own lane of music.
              </p>
              <p>
                Through themes of self-love and introspection navigating relationships
                and positive growth, she illustrates the highs and lows of success,
                redemption and everything in between.
              </p>
            </motion.div>

            {/* Album Player */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mb-10"
            >
              <a
                href="https://untitled.stream/invite/Ia4bHLchbPcoaoZWTac6C"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-brand-700 text-brand-700 text-[10px] tracking-[0.3em] uppercase px-6 py-3 hover:bg-brand-700 hover:text-white transition-all"
              >
                Listen to the Album
              </a>
            </motion.div>

            {/* Quote */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="border-l-2 border-brand-700 pl-6"
            >
              <p className="text-brand-600 text-[11px] leading-[1.8] tracking-[0.02em] italic">
                &ldquo;Shake well before use&rdquo; because La Guru is still standing
                strong after overcoming everyone who doubted her, getting up and
                motivating herself to keep going no matter what.
              </p>
            </motion.div>
          </div>

          {/* Right: Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1 }}
            className="relative aspect-[3/4] max-w-md mx-auto w-full"
          >
            <Image
              src="/images/laguru-hero.jpg"
              alt="Agitese Bien Antes de Usar"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
