import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy | HouneTeam',
  description: 'How HouneTeam games collect, use and share data, the SDKs we use, your rights and how to request data deletion.',
  alternates: {
    canonical: 'https://houneteam.com/privacy/',
  },
  openGraph: {
    title: 'Privacy Policy | HouneTeam',
    description: 'How HouneTeam games collect, use and share data, the SDKs we use, your rights and how to request data deletion.',
    url: 'https://houneteam.com/privacy/',
    type: 'website',
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
