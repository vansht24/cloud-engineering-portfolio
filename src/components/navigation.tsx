'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Moon, Sun, Menu, X } from 'lucide-react'
import { useRef, useState } from 'react'

const pages = [
  ['/projects/', 'Work'],
  ['/about/', 'About'],
  ['/stack/', 'Stack'],
  ['/certifications/', 'Credentials'],
  ['/contact/', 'Contact'],
]

function toggleTheme() {
  const root = document.documentElement
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
  root.dataset.theme = theme
  try {
    localStorage.setItem('portfolio-paper', theme)
  } catch {}
}

export function Navigation() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  return (
    <header
      className="wrap bar"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false)
          toggle.current?.focus()
        }
      }}
    >
      <Link
        className="brand"
        href="/"
        aria-label="Vansh Tandon home"
        onClick={() => setOpen(false)}
      >
        <svg viewBox="0 0 48 36" width="48" height="36" aria-hidden="true">
          <path fill="currentColor" d="M0 2h11l9 17-5.5 10.5zM36 2h11L30 34H19z" />
          <path fill="currentColor" opacity=".58" d="M22 2h10L22 20.7l-5-9.4z" />
        </svg>
      </Link>
      <button
        ref={toggle}
        className="menu"
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        aria-controls="nav"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav id="nav" className={open ? 'open' : ''} aria-label="Main">
        {pages.map(([url, name]) => (
          <Link
            key={url}
            onClick={() => setOpen(false)}
            href={url}
            aria-current={path.startsWith(url) ? 'page' : undefined}
          >
            {name}
          </Link>
        ))}
      </nav>
      <button className="theme" onClick={toggleTheme}>
        <span className="dark">
          <Sun />
          <span className="sr">Light mode</span>
        </span>
        <span className="light">
          <Moon />
          <span className="sr">Dark mode</span>
        </span>
      </button>
    </header>
  )
}
