'use client'

import { useState } from 'react'
import Image from 'next/image'
import Hero from '@/components/Hero'
import About from '@/components/About'
import SingleSpotlight from '@/components/SingleSpotlight'
import Album from '@/components/Album'
import AudienceStats from '@/components/AudienceStats'
import Manifesto from '@/components/Manifesto'
import LiveShows from '@/components/LiveShows'
import Press from '@/components/Press'
import Contact from '@/components/Contact'

const PASSWORD = 'agitese'

export default function Home() {
  const [unlocked, setUnlocked] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)

  if (!unlocked) {
    return (
      <div className="min-h-screen bg-brand-900 flex items-center justify-center px-6">
        <div className="text-center max-w-xs w-full">
          <Image
            src="/images/laguru-logo-white.png"
            alt="LA GURU"
            width={200}
            height={70}
            className="w-[160px] h-auto mx-auto mb-12 opacity-80"
          />
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (password === PASSWORD) {
                setUnlocked(true)
              } else {
                setError(true)
              }
            }}
            className="space-y-4"
          >
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(false) }}
              placeholder="Enter password"
              className="w-full bg-transparent border border-white/20 text-white text-center text-xs tracking-[0.2em] uppercase px-4 py-3 focus:outline-none focus:border-white/50 placeholder:text-white/20"
              autoFocus
            />
            {error && (
              <p className="text-red-400/70 text-[10px] tracking-[0.15em] uppercase">
                Incorrect password
              </p>
            )}
            <button
              type="submit"
              className="w-full border border-white/20 text-white/60 text-[10px] tracking-[0.3em] uppercase py-3 hover:bg-white/5 hover:text-white transition-all"
            >
              Enter
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <main>
      <Hero />
      <About />
      <SingleSpotlight />
      <Album />
      <AudienceStats />
      <Manifesto />
      <LiveShows />
      <Press />
      <Contact />
    </main>
  )
}
