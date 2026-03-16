'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'

const outlets = [
  { name: 'Galore Magazine', url: 'https://galoremag.com/la-guru-loves-converting-real-life-experiences-into-songs/' },
  { name: 'Rolling Stone', url: 'https://es.rollingstone.com/la-guru-resiliencia-espiritualidad-y-musica/' },
  { name: 'La Red Caracol', url: 'https://www.instagram.com/laredcaracol/reel/DCKjsfwiNb5/' },
  { name: 'Super Like', url: 'https://www.superlike.com/musica/ella-es-la-guru-la-artista-que-sorprendio-a-karol-g-con-su-musica-194129' },
  { name: 'NTN 24', url: 'https://www.instagram.com/reel/DCVDxv7iuoW/' },
  { name: 'Pulso Pop News', url: null },
  { name: 'Remezcla', url: 'https://remezcla.com/lists/music/16-new-songs-to-listen-to-this-week-from-la-guru-leton-pe/' },
  { name: 'Juanpis Live Show', url: 'https://open.spotify.com/episode/0VI3kSCD2ehX7xJx70EYvU' },
  { name: 'W Radio', url: null },
]

export default function Press() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="deck-section bg-cream-concrete concrete flex items-center" ref={ref}>
      <div className="watermark">
        <Image src="/images/laguru-logo-main.png" alt="" width={60} height={30} />
      </div>

      <div className="relative z-10 grid md:grid-cols-2 gap-0 w-full h-full min-h-screen">
        {/* Left: Press list */}
        <div className="flex items-center px-8 md:px-16 py-16">
          <div className="max-w-md w-full">
            <motion.div className="flex items-center gap-4 mb-10">
              <motion.p
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5 }}
                className="font-display font-black italic text-4xl md:text-5xl text-brand-800 uppercase"
              >
                Press
              </motion.p>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.2 }}
              >
                <Image
                  src="/images/laguru-logo-main.png"
                  alt="LA GURU"
                  width={100}
                  height={40}
                  className="w-[80px] md:w-[100px] h-auto"
                />
              </motion.div>
            </motion.div>

            <div>
              {outlets.map((outlet, i) => (
                <motion.div
                  key={outlet.name}
                  initial={{ opacity: 0, x: -15 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.06 }}
                  className="py-4 border-b border-brand-800/15"
                >
                  {outlet.url ? (
                    <a
                      href={outlet.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-800 text-xs md:text-sm uppercase tracking-[0.1em] font-semibold hover:text-brand-600 transition-colors"
                    >
                      {outlet.name}
                    </a>
                  ) : (
                    <p className="text-brand-800 text-xs md:text-sm uppercase tracking-[0.1em] font-semibold">
                      {outlet.name}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Editorial photos + blurred portrait (like EPK page 7) */}
        <div className="relative h-[50vh] md:h-full">
          {/* Blurred background face */}
          <Image
            src="/images/epk-contact.jpg"
            alt=""
            fill
            className="object-cover object-right"
          />
          <div
            className="absolute inset-0"
            style={{
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              maskImage: 'radial-gradient(circle at 0% 100%, black 25%, transparent 50%)',
              WebkitMaskImage: 'radial-gradient(circle at 0% 100%, black 25%, transparent 50%)',
            }}
          />
          {/* Photo strip overlay */}
          <div className="absolute top-8 left-8 w-24 md:w-32 flex flex-col gap-3 z-10">
            <Image
              src="/images/laguru-portrait.jpg"
              alt=""
              width={128}
              height={160}
              className="w-full object-cover"
            />
            <Image
              src="/images/laguru-crouch.jpg"
              alt=""
              width={128}
              height={160}
              className="w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
