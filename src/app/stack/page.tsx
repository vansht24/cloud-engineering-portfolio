import { PageTitle, Tags } from '@/components/ui'
import { skillGroups } from '@/data/skills'

export const metadata = {title: 'Technical stack', description: 'Tools and technologies across cloud infrastructure, web development and information retrieval.'}

export default function Stack() {
  return <div className="shell inner"><PageTitle label="Technical stack" title="Tools and technologies">What I’ve worked with in projects, studied and am currently exploring.</PageTitle>
    <div className="card-grid">{skillGroups.map(group => <section className="panel skill-group" key={group.title}><h2>{group.title}</h2>{Object.entries(group.levels).map(([level, tools]) => <div key={level}><h3 className="eyebrow">{level}</h3><Tags items={tools}/></div>)}</section>)}</div>
  </div>
}
