import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service | HouneTeam',
  description: 'Terms of Service for all games and services published by HouneTeam.',
  alternates: {
    canonical: 'https://houneteam.com/terms/',
  },
  openGraph: {
    title: 'Terms of Service | HouneTeam',
    description: 'Terms of Service for all games and services published by HouneTeam.',
    url: 'https://houneteam.com/terms/',
    type: 'website',
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
