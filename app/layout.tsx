// app/layout.tsx
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Rubik } from 'next/font/google'
import './globals.css'
import { AudioProvider } from './components/AudioProvider'

const rubik = Rubik({
  variable: '--font-rubik',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
})

export const metadata: Metadata = {
  title: 'Des petites images pour imager ce que je pense',
  description: 'Un carousel plein écran avec une ambiance musicale.',
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="fr" className={rubik.variable}>
      <body>
        <AudioProvider>{children}</AudioProvider>
      </body>
    </html>
  )
}