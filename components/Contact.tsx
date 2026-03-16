'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'

const links = [
  { label: 'Spotify', url: 'https://open.spotify.com/artist/5t4bsXVxbRW0nxuCPuNuxz' },
  { label: 'Apple Music', url: 'https://music.apple.com/us/artist/la-guru/1498668188' },
  { label: 'YouTube Music', url: 'https://music.youtube.com/channel/UCFpzmrdLpLiBMUwgyN6RZfg' },
  { label: 'TikTok', url: 'https://www.tiktok.com/@lagurudelsabor' },
  { label: 'Instagram', url: 'https://www.instagram.com/laguru' },
  { label: 'Facebook', url: 'https://www.facebook.com/lagurudelsabor/' },
  { label: 'YouTube', url: 'https://www.youtube.com/@lagurumusic' },
  { label: 'X', url: 'https://x.com/lagurudelsabor' },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="deck-section relative flex items-center justify-center" ref={ref}>
      {/* Background: blurred portrait from EPK */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/epk-contact.jpg"
          alt="La Guru"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-brand-900/50 blur-overlay" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-xl">
        {/* White logo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="flex justify-center mb-12"
        >
          <Image
            src="/images/laguru-logo-white.png"
            alt="LA GURU"
            width={320}
            height={100}
            className="w-[220px] md:w-[320px] h-auto"
          />
        </motion.div>

        {/* Contact info */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="space-y-3 mb-12"
        >
          <a
            href="mailto:lagurumusic@gmail.com"
            className="block text-white/70 text-xs md:text-sm tracking-[0.1em] uppercase hover:text-white transition-colors"
          >
            lagurumusic@gmail.com
          </a>
          <a
            href="mailto:info@lagurudelsabor.com"
            className="block text-white/70 text-xs md:text-sm tracking-[0.1em] uppercase hover:text-white transition-colors"
          >
            info@lagurudelsabor.com
          </a>
          <a
            href="https://www.lagurudelsabor.com"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-white/40 text-[10px] tracking-[0.15em] uppercase hover:text-white/70 transition-colors"
          >
            www.lagurudelsabor.com
          </a>
        </motion.div>

        {/* Platform pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap justify-center gap-3"
        >
          {links.map((l) => (
            <a
              key={l.label}
              href={l.url}
              className="text-[9px] tracking-[0.2em] uppercase text-white/30 hover:text-white/80 transition-colors border border-white/10 hover:border-white/30 px-4 py-2"
            >
              {l.label}
            </a>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
          className="text-white/15 text-[9px] mt-20 tracking-[0.2em] uppercase"
        >
          &copy; 2026 La Guru Music
        </motion.p>
      </div>
    </section>
  )
}
