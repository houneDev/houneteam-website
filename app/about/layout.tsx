import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About | HouneTeam',
  description:
    'HouneTeam is a small mobile game studio based in Japan. Company profile, history and contact.',
  alternates: {
    canonical: 'https://houneteam.com/about/',
  },
  openGraph: {
    title: 'About | HouneTeam',
    description:
      'Small mobile game studio based in Japan. Company profile, history and contact.',
    url: 'https://houneteam.com/about/',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'About | HouneTeam',
    description: 'Small mobile game studio based in Japan.',
  },
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
