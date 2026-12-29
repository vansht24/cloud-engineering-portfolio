import type { Metadata } from 'next'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { profile, siteOrigin } from '@/data/profile'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import '@fontsource-variable/newsreader/wght-italic.css'
import './styles.css'

const description =
  'Vansh Tandon’s cloud and backend engineering projects at Manipal University Jaipur. Case studies on retail software, AWS infrastructure and search.'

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
              alt: 'Vansh Tandon, Cloud and backend engineering',
            },
          ],
        }
      : {}),
  },
  icons: { icon: '/favicon.png' },
}

const themeScript =
  "try { if (localStorage.getItem('portfolio-paper') === 'dark') document.documentElement.dataset.theme = 'dark' } catch {}"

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
