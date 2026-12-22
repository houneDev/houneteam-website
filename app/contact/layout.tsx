import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact | HouneTeam',
  description: 'Contact HouneTeam about publishing, partnerships, advertising, press or one of our games.',
  alternates: {
    canonical: 'https://houneteam.com/contact/',
  },
  openGraph: {
    title: 'Contact | HouneTeam',
    description: 'Contact HouneTeam about publishing, partnerships, advertising, press or one of our games.',
    url: 'https://houneteam.com/contact/',
    type: 'website',
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
