import { notFound } from 'next/navigation'
import Link from 'next/link'
import { projects } from '@/data/projects'
import { profile } from '@/data/profile'
import { Preview } from '@/components/preview'

type Props = { params: Promise<{ slug: string }> }
export function generateStaticParams() {
  return projects.slice(1).map(({ slug }) => ({ slug }))
}
async function getProject({ params }: Props) {
  const { slug } = await params
  return projects.find((p) => p.slug === slug) ?? notFound()
}
export async function generateMetadata(props: Props) {
  const project = await getProject(props)
  return { title: project.name, description: project.summary }
}
export default async function Project(props: Props) {
  const project = await getProject(props)
  return (
    <article className="story page">
      <Link href="/projects/">← All projects</Link>
      <h1>{project.name}</h1>
      <p className="deck">{project.summary}</p>
      <div className="byline">{project.stack}</div>
      <Preview slug={project.slug} />
      {project.sections.map(([title, body]) => (
        <section key={title}>
          <h2>{title}</h2>
          <p>{body}</p>
        </section>
      ))}
      <div className="actions">
        {project.repo && <a href={profile.github + '/' + project.repo}>View code ↗</a>}
        {project.slug === 'aws' && (
          <Link href="/projects/pantrypal/">Current PantryPal build →</Link>
        )}
        <Link href="/projects/">All projects →</Link>
      </div>
    </article>
  )
}
