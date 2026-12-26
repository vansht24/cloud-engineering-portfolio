'use client'

import Link from 'next/link'
import {useState, type ReactNode} from 'react'
import { categories, projects, type Project } from '@/data/projects'
import { credentials } from '@/data/certifications'
import { Tags } from '@/components/ui'

function FilterBar<T extends string>({choices, selection, choose, label}: {choices: readonly T[]; selection: T; choose: (value: T) => void; label: string}) {
  return <div className="filters filter-bar" role="group" aria-label={label}>{choices.map(choice => <button type="button" key={choice} aria-pressed={choice === selection} onClick={() => choose(choice)}>{choice}</button>)}</div>
}

export function ProjectFlow({steps}: {steps: string[]}) {
  return <ol className="mini-flow" aria-label="Project workflow">{steps.map(step => <li key={step}>{step}</li>)}</ol>
}

function ProjectCard({ project }: {project: Project}) {
  return <article className="panel project-card">
    <p className="eyebrow">{project.label}</p>
    <h2>{project.name}</h2>
    <p>{project.description}</p>
    {project.flow && <ProjectFlow steps={project.flow}/>}
    <Tags items={project.stack}/>
    {(project.repository || project.caseStudy) && <div className="actions">
      {project.repository && <a className="text-link" href={project.repository}>View repository</a>}
      {project.caseStudy && <Link className="text-link" href={project.caseStudy}>Read case study</Link>}
    </div>}
  </article>
}

export function ProjectDirectory() {
  const choices = ['All projects', ...categories] as const
  const [selected, setSelected] = useState<typeof choices[number]>('All projects')

  return <>
    <FilterBar choices={choices} selection={selected} choose={setSelected} label="Project categories"/>
    <div className="card-grid">{projects.filter(project => selected === 'All projects' || project.categories.includes(selected)).map(project => <ProjectCard key={project.name} project={project}/>)}</div>
  </>
}

export function CredentialGallery() {
  const choices = ['All credentials', 'Certification', 'Training'] as const
  const [selected, setSelected] = useState<typeof choices[number]>('All credentials')

  return <>
    <FilterBar choices={choices} selection={selected} choose={setSelected} label="Credential types"/>
    <div className="credential-list">{credentials.filter(item => selected === 'All credentials' || item.kind === selected).map(item => {
      const links: ReactNode = <div className="actions">
        {item.url && <a className="text-link" href={item.url}>View issuer badge</a>}
        {item.document && <a className="text-link" href={item.document}>View certificate PDF</a>}
      </div>
      return <details className="panel credential" key={item.name}>
        <summary><span><span className="eyebrow">{item.issuer} / {item.kind}</span><strong>{item.name}</strong></span></summary>
        <div className="credential-detail">
          <p>{item.kind === 'Certification' ? 'Certified' : 'Training completed'} · Issued {item.issued}{item.expires && ` · Expires ${item.expires}`}</p>
          {item.code && <p className="mono">{item.code}</p>}
          <Tags items={item.skills}/>
          {(item.url || item.document) && links}
        </div>
      </details>
    })}</div>
  </>
}
