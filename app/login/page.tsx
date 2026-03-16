'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'

export default function LoginPage() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(false)

    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    })

    if (res.ok) {
      router.push('/')
      router.refresh()
    } else {
      setError(true)
      setLoading(false)
    }
  }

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

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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
            disabled={loading}
            className="w-full border border-white/20 text-white/60 text-[10px] tracking-[0.3em] uppercase py-3 hover:bg-white/5 hover:text-white transition-all disabled:opacity-30"
          >
            {loading ? 'Loading...' : 'Enter'}
          </button>
        </form>
      </div>
    </div>
  )
}
