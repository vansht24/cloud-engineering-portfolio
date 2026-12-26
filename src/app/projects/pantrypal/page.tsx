import Link from 'next/link'
import { Architecture } from '@/components/engineering'
import { PageTitle, Tags } from '@/components/ui'
import { deployment, pantryNotes, projects } from '@/data/projects'

export const metadata = {title: 'PantryPal case study', description: 'PantryPal application architecture, QR-based inventory and AWS deployment experiments.'}

export default function PantryPal() {
  return <article className="shell inner case-study">
    <Link className="text-link" href="/projects/">All projects</Link>
    <PageTitle label="Full-stack engineering / Cloud deployment" title="PantryPal">{projects[0].description}</PageTitle>
    <Tags items={projects[0].stack}/>
    <div className="card-grid">{pantryNotes.slice(0, 2).map(([heading, body]) => <section className="panel" key={heading}><h2>{heading}</h2><p>{body}</p></section>)}</div>
    <section><h2>System architecture</h2><Architecture/></section>
    <div className="card-grid">{pantryNotes.slice(2, 6).map(([heading, body]) => <section className="panel" key={heading}><h2>{heading}</h2><p>{body}</p></section>)}</div>
    <section><h2>Deployment journey</h2><p>The earlier AWS infrastructure was removed after the experiments.</p>
      <ol className="journey">{deployment.map(item => <li key={item.stage}><h3>{item.stage}</h3><span className="eyebrow">{item.status}</span><p>{item.text}</p></li>)}</ol>
    </section>
    <div className="card-grid">{pantryNotes.slice(6).map(([heading, body]) => <section className="panel" key={heading}><h2>{heading}</h2><p>{body}</p></section>)}</div>
  </article>
}
