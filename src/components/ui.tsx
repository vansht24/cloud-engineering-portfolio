import Link from 'next/link'
import { ArrowDownToLine, ArrowUpRight } from 'lucide-react'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { Preview } from './preview'

export function Resume() {
  return (
    <a className="btn primary" href={profile.resume} aria-label="Download résumé (PDF)" download>
      Résumé <ArrowDownToLine />
    </a>
  )
}
export function ProfileLinks() {
  return (
    <div className="actions">
      <Resume />
      <a href={profile.github}>
        GitHub <ArrowUpRight />
      </a>
      <a href={profile.linkedin}>
        LinkedIn <ArrowUpRight />
      </a>
    </div>
  )
}
export function ProjectList({ all = false }: { all?: boolean }) {
  const Heading = all ? 'h2' : 'h3'
  return (
    <div className="portfolio">
      {projects.slice(0, all ? 6 : 4).map(({ slug, name, summary, field }, i) => (
        <Link href={'/projects/' + slug + '/'} key={slug}>
          <Preview slug={slug} />
          <div className="legend">
            0{i + 1} &nbsp; / &nbsp; {field}
          </div>
          <Heading>
            {name}
            <ArrowUpRight />
          </Heading>
          <p>{summary}</p>
        </Link>
      ))}
    </div>
  )
}
export function ContactLine() {
  return (
    <div className="contact">
      <p>I’m open to internships in cloud engineering and backend development.</p>
      <a className="email" href={'mailto:' + profile.email}>
        {profile.email} <ArrowUpRight />
      </a>
      <ProfileLinks />
    </div>
  )
}
