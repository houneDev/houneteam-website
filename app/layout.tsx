import type { Metadata, Viewport } from 'next'
import './globals.css'
import { I18nProvider } from '@/lib/i18n'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { LIVE_GAMES } from '@/lib/games'
import { EMAIL, LINKEDIN_URL, PLAY_DEV_URL } from '@/lib/site'

const DESCRIPTION =
  'HouneTeam is a small mobile game studio based in Japan. We make puzzle, arcade and idle games for iOS and Android: ' +
  LIVE_GAMES.map((g) => g.name).join(', ') +
  '.'

export const metadata: Metadata = {
  title: 'HouneTeam | Mobile game studio in Japan',
  description: DESCRIPTION,
  metadataBase: new URL('https://houneteam.com'),
  alternates: {
    canonical: 'https://houneteam.com/',
  },
  openGraph: {
    title: 'HouneTeam | Mobile game studio in Japan',
    description: 'Small mobile game studio based in Japan. Puzzle, arcade and idle games for iOS and Android.',
    siteName: 'HouneTeam',
    url: 'https://houneteam.com/',
    locale: 'en_US',
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'HouneTeam' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HouneTeam | Mobile game studio in Japan',
    description: 'Small mobile game studio based in Japan. Puzzle, arcade and idle games for iOS and Android.',
    images: ['/og.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: '/apple-touch-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0b0818',
}

// Structured data: who runs this site, and where the studio is listed
const ORG_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'HouneTeam',
  legalName: 'Houne Team',
  founder: { '@type': 'Person', name: 'Daniil Tulin' },
  url: 'https://houneteam.com/',
  logo: 'https://houneteam.com/icon-512.png',
  email: EMAIL,
  address: { '@type': 'PostalAddress', addressRegion: 'Hyogo', addressCountry: 'JP' },
  sameAs: [LINKEDIN_URL, PLAY_DEV_URL],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSON_LD) }}
        />
        <I18nProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </I18nProvider>
      </body>
    </html>
  )
}
