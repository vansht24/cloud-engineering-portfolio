import Link from 'next/link'
import { PageTitle } from '@/components/ui'

export default function NotFound() {
  return <div className="shell inner"><PageTitle label="404 / Route unavailable" title="Page not found.">Return home or browse the project portfolio.</PageTitle><div className="actions"><Link className="button primary" href="/">Back home</Link><Link className="button" href="/projects/">Explore projects</Link></div></div>
}
