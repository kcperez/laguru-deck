'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="deck-section bg-cream-concrete concrete flex items-center" ref={ref}>
      <div className="watermark">
        <Image src="/images/laguru-logo-main.png" alt="" width={60} height={30} />
      </div>

      <div className="relative z-10 grid md:grid-cols-2 gap-0 w-full h-full min-h-screen">
        {/* Left: Photo */}
        <div className="relative h-[50vh] md:h-full">
          <Image
            src="/images/laguru-hero.jpg"
            alt="La Guru"
            fill
            className="object-cover object-top"
          />
        </div>

        {/* Right: Bio */}
        <div className="flex items-center px-8 md:px-16 py-16">
          <div className="max-w-lg">
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6 }}
              className="text-brand-600 text-[10px] tracking-[0.4em] uppercase font-medium mb-6"
            >
              About the Artist
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mb-8"
            >
              <Image
                src="/images/laguru-logo-main.png"
                alt="LA GURU"
                width={200}
                height={70}
                className="w-[160px] md:w-[200px] h-auto"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4 text-brand-800 text-[11px] md:text-xs leading-[1.8] tracking-[0.03em] uppercase"
            >
              <p>
                Colombian singer and songwriter from Pereira, now based in Miami,
                La Guru (meaning &ldquo;spiritual leader&rdquo;) has spent over
                13 years building her career from the streets, bars, and stages of Colombia.
                Her sound fuses bambuco, salsa, R&amp;B, and boleros with the urban rhythms
                of trap and hip-hop. Her lyrics stand out for rawness and sincerity, full of
                poetry, sensuality, and romance.
              </p>
              <p>
                In 2022 she released her debut album Gurundanga, written and co-produced
                by herself with over 250 songs recorded. The track &ldquo;Perra
                Melanc&oacute;lica&rdquo; became an anthem for its honesty and emotional
                power, catching the attention of Karol G, who became her
                &ldquo;madrina&rdquo; and invited her to perform together during the
                Ma&ntilde;ana Ser&aacute; Bonito tour. Her talent and authenticity led her
                to collaborate and write for Karol G, Maluma, Manuel Turizo, and Anitta.
              </p>
              <p className="text-brand-500 text-[9px] tracking-[0.3em] uppercase font-medium pt-4">
                New Album
              </p>
              <p className="text-brand-900 font-display font-black italic text-lg md:text-xl tracking-wide">
                Agitese Bien Antes De Usar
              </p>
              <p>
                La Guru&rsquo;s new album creates a new sound
                in Latin music by mixing old school hip-hop sounds with rap, salsa and live
                instrumentals combined with her soulful voice, distinguishing her unique sound
                and creating her own lane of music.
              </p>
              <p>
                Through its themes of self-love and introspection navigating relationships
                through positive growth, she illustrates the highs and lows of success,
                love and heartbreak, redemption and everything in between.
              </p>
              <p>
                Her lyrics demonstrate how being a woman in the music industry is a constant
                challenge, with many individuals taking advantage of an artist&rsquo;s innocence
                of how the industry works. The album addresses all the obstacles
                she has had to overcome throughout the years of her career, such as trusting
                the wrong individuals that offer contracts they fail to honor,
                something very relatable in today&rsquo;s audience.
              </p>
              <p className="text-brand-600 font-semibold">
                &ldquo;Agitese Bien Antes De Usar&rdquo; means &ldquo;Shake well, before use&rdquo;
                because La Guru wants to demonstrate that she is still standing strong
                after overcoming everyone who doubted her, getting up and motivating
                herself to keep going no matter what.
              </p>
            </motion.div>

            {/* Social stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-2 gap-x-6 gap-y-3 mt-10"
            >
              {[
                { platform: 'Instagram', count: '130K', url: 'https://www.instagram.com/laguru' },
                { platform: 'TikTok', count: '122K', url: 'https://www.tiktok.com/@lagurudelsabor' },
                { platform: 'YouTube Music', count: '253K', url: 'https://music.youtube.com/channel/UCFpzmrdLpLiBMUwgyN6RZfg' },
                { platform: 'Spotify', count: '213K', url: 'https://open.spotify.com/artist/5t4bsXVxbRW0nxuCPuNuxz' },
              ].map((s) => (
                <a key={s.platform} href={s.url} target="_blank" rel="noopener noreferrer" className="flex justify-between hover:opacity-70 transition-opacity">
                  <span className="text-[9px] tracking-[0.15em] uppercase text-brand-500">{s.platform}</span>
                  <span className="text-[9px] tracking-[0.15em] uppercase text-brand-700 font-semibold">{s.count}</span>
                </a>
              ))}
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  )
}
