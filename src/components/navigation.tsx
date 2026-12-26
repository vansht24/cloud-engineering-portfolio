'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { profile } from '@/data/profile'

const pages = [['Projects', '/projects/'], ['Credentials', '/certifications/'], ['Stack', '/stack/'], ['About', '/about/'], ['Contact', '/contact/']]

export function Navigation() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  function toggleTheme() {
    const theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('portfolio-theme', theme) } catch { /* Theme still applies for this visit. */ }
  }

  return <header className="site-header"><div className="shell nav-wrap">
    <Link href="/" className="brand" onClick={() => setOpen(false)}><span className="brand-mark" aria-hidden="true">vt<span>.</span></span>{profile.name}</Link>
    <div className="nav-controls">
      <button className="theme-toggle" type="button" aria-label="Toggle color theme" title="Toggle color theme" onClick={toggleTheme}>◐</button>
      <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>Menu</button>
    </div>
    <nav id="site-navigation" className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
      {pages.map(([name, href]) => <Link key={href} href={href} aria-current={pathname === href ? 'page' : pathname.startsWith(href) ? 'location' : undefined} onClick={() => setOpen(false)}>{name}</Link>)}
    </nav>
  </div></header>
}
