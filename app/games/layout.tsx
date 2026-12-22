import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Games | HouneTeam',
  description:
    'Games by HouneTeam: Lumo Idle Park and Lumo Snow Rush on iOS and Android; Jellyjam, Sortery and Arrow Nights on Android.',
  alternates: {
    canonical: 'https://houneteam.com/games/',
  },
  openGraph: {
    title: 'Games | HouneTeam',
    description:
      'Puzzle, arcade and idle games by HouneTeam for iOS and Android.',
    url: 'https://houneteam.com/games/',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Games | HouneTeam',
    description: 'Puzzle, arcade and idle games by HouneTeam.',
  },
}

export default function GamesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
