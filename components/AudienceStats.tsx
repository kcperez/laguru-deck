'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import Image from 'next/image'

function Counter({ target, suffix = '', inView }: { target: number; suffix?: string; inView: boolean }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!inView) return
    let start = 0
    const inc = target / 125
    const timer = setInterval(() => {
      start += inc
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target])
  return <span>{count.toLocaleString()}{suffix}</span>
}

const countries = [
  { name: 'Colombia', val: 63600, pct: 100 },
  { name: 'Mexico', val: 36900, pct: 58 },
  { name: 'United States', val: 28000, pct: 44 },
  { name: 'Spain', val: 26600, pct: 42 },
  { name: 'Chile', val: 11200, pct: 18 },
]

const cities = [
  { name: 'Bogotá', val: 30700, pct: 100 },
  { name: 'Medellín', val: 17200, pct: 56 },
  { name: 'Mexico City', val: 9900, pct: 32 },
  { name: 'Santiago', val: 7700, pct: 25 },
  { name: 'Cali', val: 5900, pct: 19 },
]

export default function AudienceStats() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="deck-section bg-lavender-concrete concrete-heavy flex items-center" ref={ref}>
      <div className="watermark">
        <Image src="/images/laguru-logo-main.png" alt="" width={60} height={30} />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 py-20 w-full">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="text-brand-700 text-[10px] tracking-[0.4em] uppercase font-medium mb-4"
        >
          By The Numbers
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-black italic text-4xl md:text-6xl text-brand-900 uppercase mb-12"
        >
          Audience
        </motion.h2>

        {/* Spotify Listeners */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="text-brand-700 text-[9px] uppercase tracking-[0.2em] font-semibold mb-4"
        >
          Spotify Listeners
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="grid grid-cols-2 gap-4 mb-10"
        >
          {[
            { val: 69, suf: '%', label: 'Female' },
            { val: 51, suf: '%', label: 'Age 25–34' },
          ].map((d) => (
            <div key={d.label} className="bg-brand-800/80 backdrop-blur-sm p-5 text-center">
              <p className="text-3xl md:text-4xl font-light text-white tracking-tight">
                <Counter target={d.val} suffix={d.suf} inView={inView} />
              </p>
              <p className="text-white/40 text-[9px] mt-2 uppercase tracking-[0.2em]">{d.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Social Media Followers */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="text-brand-700 text-[9px] uppercase tracking-[0.2em] font-semibold mb-4"
        >
          Social Media Followers
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="grid grid-cols-2 gap-4 mb-14"
        >
          {[
            { val: 86.6, suf: '%', label: 'Women' },
            { val: 58.7, suf: '%', label: 'Age 25–34' },
          ].map((d) => (
            <div key={d.label} className="bg-brand-800/80 backdrop-blur-sm p-5 text-center">
              <p className="text-3xl md:text-4xl font-light text-white tracking-tight">
                {`${d.val}${d.suf}`}
              </p>
              <p className="text-white/40 text-[9px] mt-2 uppercase tracking-[0.2em]">{d.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Bar charts */}
        <div className="grid md:grid-cols-2 gap-12">
          {[
            { title: 'Spotify Listeners by Country', data: countries },
            { title: 'Top Cities', data: cities },
          ].map((section) => (
            <div key={section.title}>
              <motion.p
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.3 }}
                className="text-brand-700 text-[9px] uppercase tracking-[0.2em] font-semibold mb-6"
              >
                {section.title}
              </motion.p>
              <div className="space-y-4">
                {section.data.map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -15 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.08 }}
                  >
                    <div className="flex justify-between text-[10px] uppercase tracking-wider mb-1.5">
                      <span className="text-brand-800 font-medium">{item.name}</span>
                      <span className="text-brand-600">
                        <Counter target={item.val} inView={inView} />
                      </span>
                    </div>
                    <div className="h-1.5 bg-brand-800/20 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${item.pct}%` } : {}}
                        transition={{ duration: 1.2, delay: 0.5 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full bg-brand-700"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
