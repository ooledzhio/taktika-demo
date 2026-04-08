import type { Metadata } from 'next'
import { Unbounded, Inter_Tight, DM_Sans } from 'next/font/google'
import './globals.css'

const unbounded = Unbounded({
  subsets: ['cyrillic', 'latin'],
  variable: '--font-unbounded',
  display: 'swap',
})

const interTight = Inter_Tight({
  subsets: ['cyrillic', 'latin'],
  variable: '--font-inter-tight',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Тактика — брокерское агентство',
  description:
    'Брокер, который доводит сделки до конца. Жилая и коммерческая недвижимость, земельные участки.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ru"
      className={`${unbounded.variable} ${interTight.variable} ${dmSans.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
