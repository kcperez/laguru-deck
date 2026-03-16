import type { Metadata } from 'next'
import { Inter, Barlow_Condensed } from 'next/font/google'
import './globals.css'

const body = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-body',
})

const display = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-display',
})

export const metadata: Metadata = {
  title: 'LA GURU — PEREKE',
  description:
    'La Guru presents PEREKE from "Agitese Bien Antes de Usar" — the Latin music of the future.',
  openGraph: {
    title: 'LA GURU — PEREKE',
    description: 'Colombian singer-songwriter La Guru presents her new single PEREKE.',
    images: ['/images/laguru-hero.jpg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  )
}
