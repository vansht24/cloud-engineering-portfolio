import type { Metadata } from 'next'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { profile, siteOrigin } from '@/data/profile'
import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'
import './styles.css'

const description = 'Cloud infrastructure, backend engineering and hands-on deployment projects by Vansh Tandon.'

export const metadata: Metadata = {
  metadataBase: siteOrigin,
  title: {default: `${profile.name} · ${profile.role}`, template: `%s · ${profile.name}`},
  description,
  openGraph: {type: 'website', siteName: profile.name, title: `${profile.name} · ${profile.role}`, description, ...(siteOrigin ? {images: [{url: '/social.png', width: 1200, height: 630, alt: 'Vansh Tandon, Cloud & Backend Engineering'}]} : {})},
  icons: {icon: '/favicon.png'},
}

const themeScript = "try { if (localStorage.getItem('portfolio-theme') === 'light') document.documentElement.dataset.theme = 'light' } catch {}"

export default function Layout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html: themeScript}}/></head><body>
    <a className="skip" href="#content">Skip to content</a>
    <Navigation/>
    <main id="content">{children}</main>
    <footer className="site-footer"><div className="shell"><Link className="brand" href="/"><span className="brand-mark" aria-hidden="true">vt<span>.</span></span>{profile.name}</Link><span className="mono">{profile.role}</span></div></footer>
  </body></html>
}
