import Link from 'next/link'
import type { ReactNode } from 'react'

export function PageTitle({label, title, children}: {label: string; title: string; children: ReactNode}) {
  return <header className="page-title"><p className="eyebrow">{label}</p><h1>{title}</h1><p>{children}</p></header>
}

export function Tags({items}: {items: string[]}) {
  return <ul className="tags" aria-label="Technologies and topics">{items.map(item => <li key={item}>{item}</li>)}</ul>
}

export function ContactCallout() {
  return <section className="callout"><div><p className="eyebrow">Contact</p><h2>Let’s talk engineering.</h2></div><Link className="button primary" href="/contact/">Let’s connect</Link></section>
}
