import Link from 'next/link'
import { Architecture } from '@/components/engineering'
import { PageTitle, Tags } from '@/components/ui'
import { deployment, pantryNotes, projects } from '@/data/projects'

const pantryPal = projects[0]

export const metadata = {
  title: 'PantryPal case study',
  description: 'How PantryPal helps shops track stock, check expiry dates and keep billing customers when the internet goes down.',
}

export default function PantryPal() {
  return <article className="shell inner case-study">
    <Link className="text-link" href="/projects/">All projects</Link>
    <PageTitle label={pantryPal.label} title={pantryPal.name}>{pantryPal.description}</PageTitle>
    <Tags items={pantryPal.stack}/>
    <a className="text-link" href={pantryPal.repository}>View PantryPal on GitHub</a>
    <div className="card-grid">{pantryNotes.slice(0, 2).map(([heading, body]) => <section className="panel" key={heading}><h2>{heading}</h2><p>{body}</p></section>)}</div>
    <section><h2>System architecture</h2><Architecture/></section>
    <div className="card-grid">{pantryNotes.slice(2, 8).map(([heading, body]) => <section className="panel" key={heading}><h2>{heading}</h2><p>{body}</p></section>)}</div>
    <section><h2>Running PantryPal</h2><p>I tried a few ways to run PantryPal on AWS and took the infrastructure down when I finished testing.</p>
      <ol className="journey">{deployment.map(item => <li key={item.stage}><h3>{item.stage}</h3><span className="eyebrow">{item.status}</span><p>{item.text}</p></li>)}</ol>
    </section>
    <div className="card-grid">{pantryNotes.slice(8).map(([heading, body]) => <section className="panel" key={heading}><h2>{heading}</h2><p>{body}</p></section>)}</div>
  </article>
}
