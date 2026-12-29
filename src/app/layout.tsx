import type { Metadata } from 'next'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { profile, siteOrigin } from '@/data/profile'
import '@fontsource-variable/geist'
import '@fontsource/ibm-plex-mono/400.css'

import './styles.css'
import './portfolio.css'
import './journal.css'

const description =
  'Vansh Tandon is a Computer Science and Engineering student at Manipal University Jaipur. Explore his projects in cloud infrastructure, backend development and search.'

export const metadata: Metadata = {
  metadataBase: siteOrigin,
  title: { default: profile.name + ' · ' + profile.role, template: '%s · Vansh Tandon' },
  description,
  openGraph: {
    type: 'website',
    siteName: profile.name,
    title: profile.name + ' · ' + profile.role,
    description,
    ...(siteOrigin
      ? {
          images: [
            {
              url: '/social.png',
              width: 1200,
              height: 630,
              alt: 'Vansh Tandon, Aspiring DevOps Engineer',
            },
          ],
        }
      : {}),
  },
  icons: { icon: '/favicon.png' },
}

const themeScript =
  "try { if ((localStorage.getItem('portfolio-paper') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark') document.documentElement.dataset.theme = 'dark' } catch {}"

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body id="top">
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Navigation />
        <main className="wrap" id="content">
          {children}
        </main>
        <footer className="wrap">
          <Link href="/">Vansh Tandon</Link>
          <a href="#top">Back to top ↑</a>
        </footer>
      </body>
    </html>
  )
}
