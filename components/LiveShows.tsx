'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'

const shows = [
  { name: 'La Solar Festival', loc: 'Medellín, Colombia', stat: '50,000 Attendees', year: '2025' },
  { name: 'Halftime Show, Colombia vs Canada', loc: 'New Jersey, EEUU', stat: 'International Stage', year: '2025' },
  { name: 'Santos Bravos Reality Show', loc: 'CDMX, Mexico', stat: '80,747 Views', year: '2025' },
  { name: 'Juanpis González Show with Karol G', loc: 'Bogotá, Colombia', stat: '6.9M Views', year: '2024' },
  { name: 'Festival Mor Fest', loc: 'Medellín, Colombia', stat: '15,000 Attendees', year: '2024' },
  { name: 'Release Party Rayo Show (J Balvin)', loc: 'Medellín, Colombia', stat: '5,000 Attendees', year: '2024' },
  { name: 'Zey Zey', loc: 'Miami, Florida', stat: '350 Attendees', year: '2024' },
  { name: 'La Pergola Show', loc: 'Cali, Colombia', stat: '', year: '2024' },
]

export default function LiveShows() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="deck-section bg-dark-concrete concrete flex items-center" ref={ref}>
      <div className="watermark">
        <Image src="/images/laguru-logo-white.png" alt="" width={60} height={30} className="opacity-40" />
      </div>

      <div className="absolute inset-0 z-0">
        <Image src="/images/epk-shows1.jpg" alt="" fill className="object-cover opacity-15" />
        <div className="absolute inset-0 bg-brand-900/70" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 py-20 w-full">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="text-brand-300 text-[10px] tracking-[0.4em] uppercase font-medium mb-4"
        >
          Live &amp; TV
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-black italic text-4xl md:text-6xl text-white uppercase mb-2"
        >
          Shows
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="h-[2px] w-full bg-gradient-to-r from-brand-400 to-transparent mb-12"
        />

        <div className="space-y-0">
          {shows.map((show, i) => (
            <motion.div
              key={show.name}
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.25 + i * 0.06 }}
              className="flex flex-col md:flex-row md:items-center justify-between py-5 border-b border-white/10 group"
            >
              <div className="flex-1">
                <h3 className="text-white text-xs md:text-sm uppercase tracking-[0.08em] font-semibold group-hover:text-brand-200 transition-colors">
                  {show.name}
                </h3>
                <p className="text-white/30 text-[10px] uppercase tracking-[0.12em] mt-1">
                  {show.loc}
                </p>
              </div>
              <div className="flex items-center gap-6 mt-2 md:mt-0">
                {show.stat && (
                  <span className="text-brand-200 text-[10px] uppercase tracking-[0.15em] font-medium">
                    {show.stat}
                  </span>
                )}
                <span className="text-white/20 text-[10px] uppercase tracking-[0.15em]">
                  {show.year}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
