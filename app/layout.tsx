import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin", "cyrillic"],
  variable: '--font-sans'
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin", "cyrillic"],
  variable: '--font-mono'
});

export const metadata: Metadata = {
  title: 'prince | Code x Play',
  description: 'Developer & Gamer Portfolio - Anton from Novosibirsk. 5800 MMR Dota 2 Player & Full-Stack Developer.',
  generator: 'v0.app',
  keywords: ['developer', 'gamer', 'portfolio', 'dota 2', 'react', 'next.js', 'prince'],
  authors: [{ name: 'Anton (prince)' }],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0c0c0f',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru" className="dark">
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased bg-[#0c0c0f] text-white selection:bg-white/20`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
