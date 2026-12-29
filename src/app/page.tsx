import Link from 'next/link'
import {Terminal} from '@/components/engineering'
import {ContactCallout, Tags} from '@/components/ui'
import {profile} from '@/data/profile'
import {architecture, projects} from '@/data/projects'
import {credentials, upcomingExam} from '@/data/certifications'

const pantryPal = projects[0]
const searchProject = projects[1]
const credential = credentials[0]

export default function Home() {
  return <>
    <section className="hero"><div className="shell home-intro">
      <div className="intro-copy">
        <p className="eyebrow">{profile.role}</p>
        <h1>{profile.name}<span>.</span></h1>
        <p className="hero-copy">{profile.introduction}</p>
        <div className="actions">
          <Link className="button primary" href="/projects/">Explore projects</Link>
          <a className="button" href={profile.resume}>View résumé</a>
          <a className="text-link" href={profile.linkedin}>LinkedIn</a>
        </div>
      </div>
      <article className="project-preview" aria-labelledby="home-case-study">
        <div className="preview-heading">
          <p className="eyebrow">Featured case study</p>
          <h2 id="home-case-study">{pantryPal.name}</h2>
          <p>{pantryPal.description}</p>
        </div>
        <ol className="preview-path" aria-label="PantryPal application architecture">
          {architecture.map(node => <li key={node.label}><strong>{node.label}</strong><span>{node.caption}</span></li>)}
        </ol>
        <div className="preview-footer">
          <span>Docker Compose · Nginx</span>
          <Link className="text-link" href={pantryPal.caseStudy!}>Read the case study</Link>
          <a className="text-link" href={pantryPal.repository}>View PantryPal on GitHub</a>
        </div>
      </article>
    </div></section>
    <div className="shell home-sections home-editorial">
      <section aria-labelledby="more-projects">
        <h2 id="more-projects">More project work</h2>
        <article className="home-project-row">
          <div><p className="eyebrow">{searchProject.label}</p><h3>{searchProject.name}</h3></div>
          <div><p>{searchProject.description}</p><a className="text-link" href={searchProject.repository}>View repository</a></div>
        </article>
      </section>
      <div className="home-pair">
        <section><h2>Technical stack</h2><Tags items={profile.snapshot}/><Link className="text-link" href="/stack/">Explore the stack</Link></section>
        <section>
          <h2>AWS credentials</h2>
          <p>{credential.name} · {credential.code}</p>
          <p>{upcomingExam.status} for {upcomingExam.name}.</p>
          <Link className="text-link" href="/certifications/">View credentials</Link>
        </section>
      </div>
      <section className="profile-section">
        <div>
          <h2>Engineering interests</h2>
          <dl className="focus-list">{profile.focus.map(([title, description]) => <div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}</dl>
        </div>
        <Terminal/>
      </section>
      <ContactCallout/>
    </div>
  </>
}
