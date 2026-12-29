import Link from 'next/link'
import { ArrowDownToLine, ArrowUpRight } from 'lucide-react'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { Preview } from './preview'

export function Resume() {
  return (
    <a className="btn primary" href={profile.resume} aria-label="Download resume (PDF)" download>
      Resume <ArrowDownToLine />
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
    <div className="work">
      {(all ? projects : [0, 2, 3, 5, 1].map((i) => projects[i])).map(
        ({ slug, name, field, summary, stack, repo }, i) => {
          const href = '/projects/' + slug + '/'
          return (
            <article key={slug}>
              <Preview slug={slug} />
              <div>
                <div className="legend">
                  {i === 0 ? 'Featured · ' : ''}
                  {field}
                </div>
                <Heading>{name}</Heading>
                <p>{summary}</p>
                <div className="tags">
                  {stack.split(', ').map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="actions">
                  <Link className="case" href={href} aria-label={'Case study — ' + name}>
                    Case study →
                  </Link>
                  {repo && <a href={profile.github + '/' + repo}>GitHub ↗</a>}
                </div>
              </div>
            </article>
          )
        },
      )}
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
