'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import Image from 'next/image'

export default function SingleSpotlight() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [lang, setLang] = useState<'en' | 'es'>('en')

  return (
    <section className="deck-section bg-dark-concrete concrete" ref={ref}>
      <div className="watermark">
        <Image src="/images/laguru-logo-white.png" alt="" width={60} height={30} className="opacity-40" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-5 md:px-12 py-14 md:py-20 w-full">
        {/* ── Top: Artwork + Track Info ── */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
          {/* Single Art */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1 }}
            className="relative aspect-square max-w-xs md:max-w-sm mx-auto w-full"
          >
            <Image
              src="/images/pereke-single.jpg"
              alt="PEREKE"
              fill
              className="object-cover"
            />
          </motion.div>

          {/* Track Info + Player */}
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5 }}
              className="text-brand-300 text-[10px] tracking-[0.4em] uppercase font-medium mb-4 md:mb-6"
            >
              New Single
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display font-black italic text-4xl md:text-7xl text-white uppercase tracking-wide mb-6 md:mb-8"
            >
              PEREKE
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-2.5 mb-6 md:mb-8"
            >
              {[
                ['Artist', 'La Guru'],
                ['Release', 'March 25, 2026'],
                ['Production', 'KND, DJ Maff, La Guru'],
                ['Genre', 'R&B'],
                ['Moods', 'Empowering / Confident / Bold'],
              ].map(([label, value]) => (
                <div key={label} className="flex gap-4 md:gap-6">
                  <span className="text-white/30 text-[9px] md:text-[10px] tracking-[0.15em] uppercase w-24 md:w-28 shrink-0">
                    {label}
                  </span>
                  <span className="text-white/70 text-[9px] md:text-[10px] tracking-[0.15em] uppercase">
                    {value}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* Audio Player */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.28 }}
            >
              <p className="text-white/30 text-[9px] tracking-[0.3em] uppercase mb-3">Listen</p>
              <iframe
                src="https://samply.app/embed/BrTErUwtD3aVxxK6aFAO?color=7463ad"
                width="100%"
                height="200"
                frameBorder="0"
                allow="autoplay"
                className="rounded-lg"
                title="PEREKE by La Guru"
              />
            </motion.div>
          </div>
        </div>

        {/* ── Divider ── */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={inView ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="h-px bg-white/10 my-10 md:my-14 origin-left"
        />

        {/* ── Editorial Pitches ── */}
        {/* Desktop: side by side */}
        <div className="hidden md:grid md:grid-cols-2 gap-6 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="bg-white/5 p-6 border border-white/10"
          >
            <p className="text-white/30 text-[9px] tracking-[0.3em] uppercase mb-4">About the Single</p>
            <EditorialEN />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.42 }}
            className="bg-white/5 p-6 border border-white/10"
          >
            <p className="text-white/30 text-[9px] tracking-[0.3em] uppercase mb-4">Sobre el Sencillo</p>
            <EditorialES />
          </motion.div>
        </div>

        {/* Mobile: language toggle */}
        <div className="md:hidden mb-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="flex gap-0 mb-4"
          >
            <button
              onClick={() => setLang('en')}
              className={`text-[9px] tracking-[0.3em] uppercase px-4 py-2 border border-white/10 transition-all ${
                lang === 'en'
                  ? 'bg-white/10 text-white/70'
                  : 'text-white/30 hover:text-white/50'
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLang('es')}
              className={`text-[9px] tracking-[0.3em] uppercase px-4 py-2 border border-white/10 border-l-0 transition-all ${
                lang === 'es'
                  ? 'bg-white/10 text-white/70'
                  : 'text-white/30 hover:text-white/50'
              }`}
            >
              Espa&ntilde;ol
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="bg-white/5 p-5 border border-white/10"
          >
            <p className="text-white/30 text-[9px] tracking-[0.3em] uppercase mb-4">
              {lang === 'en' ? 'About the Single' : 'Sobre el Sencillo'}
            </p>
            {lang === 'en' ? <EditorialEN /> : <EditorialES />}
          </motion.div>
        </div>

        {/* ── Music Video Details ── */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="border-t border-white/10 pt-8"
        >
          <p className="text-white/30 text-[9px] tracking-[0.3em] uppercase mb-5">Music Video</p>
          <div className="space-y-2.5">
            {[
              ['Director', 'Fugitivo y La Guru'],
              ['City', 'Medell\u00edn, Colombia'],
              ['Visual Tone', 'Black and white, darkness and light'],
              ['Artwork', 'Blindfolded woman, inked hands reaching'],
            ].map(([label, value]) => (
              <div key={label} className="flex gap-6">
                <span className="text-white/25 text-[9px] tracking-[0.15em] uppercase w-24 shrink-0">{label}</span>
                <span className="text-white/60 text-[9px] tracking-[0.15em] uppercase">{value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ── Editorial content components ── */

function EditorialEN() {
  return (
    <div className="space-y-3 text-white/60 text-[10px] leading-[1.8] tracking-[0.02em]">
      <p>
        What happens when an artist reclaims a phrase often used to criticize women?
        In &ldquo;PEREKE,&rdquo; La Guru flips the expression &ldquo;poner pereke&rdquo;
        into a statement of female power and emotional freedom.
      </p>
      <p>
        The new single from Colombian singer-songwriter La Guru (Pereira / Miami)
        blends Latin hip-hop, R&amp;B, and salsa elements with live instrumentation,
        channeling the energy of classic rap while delivering a bold and contemporary
        female perspective.
      </p>
      <p>
        Produced by KND, DJ Maff, and La Guru, the song transforms a phrase often
        used to label women as &ldquo;too intense&rdquo; or &ldquo;problematic&rdquo;
        into an anthem about boundaries, self-worth, and authenticity. Sonically, the
        track sits within the space of contemporary Latin hip-hop with influences from
        female rap and classic hip-hop/R&amp;B grooves.
      </p>
      <p>
        The single releases on March 25, 2026, as the first preview of her upcoming
        album Ag&iacute;tese Bien Antes De Usar, scheduled for May 2026.
      </p>
      <p>
        The initial digital strategy is focused on Colombia, supported by a TikTok
        campaign encouraging women to reclaim the idea of &ldquo;poner pereke.&rdquo;
        At the same time, a U.S.-based management and marketing team will support
        outreach to Latin audiences in Miami, New York, and Los Angeles.
      </p>
      <p>
        With over 13 years of independent experience, La Guru writes and co-produces
        much of her music. Her track &ldquo;Perra Melanc&oacute;lica&rdquo; caught
        the attention of Karol G, who later invited her to perform during the
        Ma&ntilde;ana Ser&aacute; Bonito Tour.
      </p>
    </div>
  )
}

function EditorialES() {
  return (
    <div className="space-y-3 text-white/60 text-[10px] leading-[1.8] tracking-[0.02em]">
      <p>
        &iquest;Qu&eacute; pasa cuando una artista decide reapropiarse de una frase
        usada para criticar a las mujeres? En &ldquo;PEREKE&rdquo;, La Guru convierte
        &ldquo;poner pereke&rdquo; en un himno de poder femenino y libertad emocional.
      </p>
      <p>
        El nuevo sencillo de la cantautora colombiana La Guru (Pereira / Miami)
        mezcla Latin hip-hop, R&amp;B y elementos de salsa con instrumentaci&oacute;n
        en vivo, conectando la energ&iacute;a del rap cl&aacute;sico con una narrativa
        femenina directa y contempor&aacute;nea.
      </p>
      <p>
        Producida por KND, DJ Maff y La Guru, la canci&oacute;n transforma una
        expresi&oacute;n popular muchas veces usada para se&ntilde;alar a las mujeres
        como &ldquo;problem&aacute;ticas&rdquo; en una declaraci&oacute;n de
        l&iacute;mites, autoestima y autenticidad. Sonoramente se mueve dentro del
        espacio del Latin hip-hop contempor&aacute;neo con influencias de rap femenino
        y grooves cl&aacute;sicos de hip-hop y R&amp;B.
      </p>
      <p>
        El sencillo se lanza el 25 de marzo de 2026 como el primer adelanto de su
        pr&oacute;ximo &aacute;lbum Ag&iacute;tese Bien Antes De Usar, programado
        para mayo de 2026.
      </p>
      <p>
        La estrategia digital inicial est&aacute; enfocada en Colombia, con una
        campa&ntilde;a en TikTok que invita a las mujeres a reapropiarse del concepto
        &ldquo;poner pereke.&rdquo; Paralelamente, un equipo de management y marketing
        basado en EE.UU. impulsar&aacute; el lanzamiento hacia audiencias latinas en
        Miami, Nueva York y Los &Aacute;ngeles.
      </p>
      <p>
        Con m&aacute;s de 13 a&ntilde;os de trayectoria independiente, La Guru escribe
        y co-produce gran parte de su m&uacute;sica. Su tema &ldquo;Perra
        Melanc&oacute;lica&rdquo; llam&oacute; la atenci&oacute;n de Karol G, quien la
        invit&oacute; a compartir escenario durante la gira Ma&ntilde;ana Ser&aacute;
        Bonito.
      </p>
    </div>
  )
}
