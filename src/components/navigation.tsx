'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Moon, Sun, Menu, X, Search, Download } from 'lucide-react'
import { profile } from '@/data/profile'

const pages = ['Home', 'About', 'Stack', 'Projects', 'Engineering', 'Experience', 'Contact']
const links = [
  ...pages.map((name) => [
    name,
    ['About', 'Stack'].includes(name) ? '/' + name.toLowerCase() + '/' : '/#' + name.toLowerCase(),
  ]),
  ['GitHub', profile.github],
  ['LinkedIn', profile.linkedin],
  ['Download resume', profile.resume],
  ['Toggle theme', ''],
  ['Certifications', '/certifications/'],
]
function theme() {
  const root = document.documentElement
  const mode = root.dataset.theme === 'dark' ? 'light' : 'dark'
  root.dataset.theme = mode
  try {
    localStorage.setItem('portfolio-paper', mode)
  } catch {}
}
export function Github() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-2.05c-3.06.67-3.7-1.3-3.7-1.3-.5-1.28-1.23-1.62-1.23-1.62-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.57 1.2 3.2.92.1-.71.39-1.2.7-1.47-2.44-.28-5-1.22-5-5.44 0-1.2.42-2.19 1.13-2.96-.12-.28-.49-1.4.1-2.92 0 0 .92-.3 3.03 1.13a10.5 10.5 0 0 1 5.5 0c2.1-1.43 3.03-1.13 3.03-1.13.59 1.52.22 2.64.1 2.92.7.77 1.13 1.76 1.13 2.96 0 4.23-2.57 5.15-5.02 5.43.4.34.75 1.01.75 2.04v3.03c0 .29.2.64.76.53A11 11 0 0 0 12 1Z" />
    </svg>
  )
}
export function Navigation() {
  const path = usePathname()
  const dialog = useRef<HTMLDialogElement>(null),
    menu = useRef<HTMLButtonElement>(null),
    progress = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false),
    [query, search] = useState(''),
    [index, select] = useState(0),
    [active, setActive] = useState('Home')
  const results = links.filter(([name]) => name.toLowerCase().includes(query.trim().toLowerCase()))
  function show() {
    setOpen(false)
    search('')
    select(0)
    dialog.current?.showModal()
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (dialog.current?.open) dialog.current.close()
        else show()
      }
    }
    function scroll() {
      const max = document.documentElement.scrollHeight - innerHeight
      if (progress.current)
        progress.current.style.transform = 'scaleX(' + (max > 0 ? scrollY / max : 0) + ')'
      setActive(
        path === '/'
          ? scrollY >= max - 2
            ? 'Contact'
            : pages
                .filter(
                  (n) =>
                    n !== 'About' &&
                    (document.getElementById(n.toLowerCase())?.getBoundingClientRect().top ??
                      Infinity) < 150,
                )
                .pop() || 'Home'
          : pages.find((n) => path.startsWith('/' + n.toLowerCase() + '/')) || '',
      )
    }
    scroll()
    addEventListener('keydown', key)
    addEventListener('scroll', scroll)
    return () => {
      removeEventListener('keydown', key)
      removeEventListener('scroll', scroll)
    }
  }, [path])
  return (
    <header
      className="mast"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false)
          menu.current?.focus()
        }
      }}
    >
      <div className="wrap bar">
        <Link
          className="brand"
          href="/#home"
          aria-label="Vansh Tandon home"
          onClick={() => setOpen(false)}
        >
          <svg viewBox="0 0 46 30" fill="currentColor">
            <path d="M0 2h7l6 16L19 2h7L15 28h-5ZM28 2h18v6h-7v20h-7V8h-7Z" />
          </svg>
        </Link>
        <button
          ref={menu}
          className="menu"
          aria-controls="nav"
          aria-expanded={open}
          aria-label="Navigation menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" className={open ? 'open' : ''}>
          {links.slice(0, pages.length).map(([name, url]) => (
            <a
              key={name}
              href={url}
              aria-current={active === name ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {name}
            </a>
          ))}
        </nav>
        <button
          className="shortcut"
          aria-label="Command palette ⌘ K"
          aria-keyshortcuts="Meta+k Control+k"
          onClick={show}
        >
          <Search /> <kbd>⌘ K</kbd>
        </button>
        <a href={profile.github} aria-label="GitHub">
          <Github />
        </a>
        <button aria-label="Toggle theme" onClick={theme}>
          <Moon className="light" />
          <Sun className="dark" />
        </button>
        <a download href={profile.resume} className="download">
          <Download /> Resume
        </a>
      </div>
      {path.startsWith('/projects/') && path != '/projects/' && (
        <div ref={progress} className="progress" />
      )}
      <dialog
        className="palette"
        ref={dialog}
        aria-label="Command palette ⌘ K"
        aria-keyshortcuts="Meta+k Control+k"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close()
        }}
      >
        <div
          onClick={(e) => {
            if ((e.target as HTMLElement).closest('a,button')) dialog.current?.close()
          }}
        >
          <input
            aria-label="Search commands"
            aria-controls="commands"
            role="combobox"
            aria-expanded="true"
            aria-activedescendant={results.length ? 'cmd' + index : undefined}
            placeholder="Search commands…"
            value={query}
            onChange={(e) => {
              search(e.target.value)
              select(0)
            }}
            onKeyDown={(e) => {
              if (!results.length) return
              if (e.key === 'Enter')
                dialog.current?.querySelector<HTMLElement>('[data-picked=true]')?.click()
              if (['ArrowUp', 'ArrowDown'].includes(e.key)) {
                e.preventDefault()
                const i =
                  (index + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length
                select(i)
                document.getElementById('cmd' + i)?.scrollIntoView({ block: 'nearest' })
              }
            }}
          />
          {!results.length && <p>No matching commands</p>}
          <div role="listbox" aria-label="Commands" id="commands">
            {results.map(([name, url], i) =>
              url ? (
                <a
                  key={name}
                  role="option"
                  aria-selected={index === i}
                  tabIndex={-1}
                  id={'cmd' + i}
                  data-picked={i === index}
                  download={url === profile.resume}
                  href={url}
                >
                  {name}
                </a>
              ) : (
                <button
                  key={name}
                  role="option"
                  aria-selected={index === i}
                  tabIndex={-1}
                  id={'cmd' + i}
                  data-picked={i === index}
                  onClick={theme}
                >
                  {name}
                </button>
              ),
            )}
          </div>
        </div>
      </dialog>
    </header>
  )
}
