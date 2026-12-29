import Image from 'next/image'
import metric from '../metric.png'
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
      <div className="contents" role="navigation" aria-label="Case study sections">
        {project.sections.map(([title], i) => (
          <a key={title} href={'#part-' + i}>
            {title}
          </a>
        ))}
      </div>
      {project.slug === 'nfcorpus' ? (
        <figure>
          <Image
            src={metric}
            sizes="(max-width:900px) 90vw,830px"
            style={{ width: '100%', height: 'auto' }}
            alt="Retrieval comparison across four metrics. Rank fusion leads on all four in the expanded run."
          />
          <figcaption>
            Results with query expansion, rounded to three decimal places.{' '}
            <a href={profile.github + '/nf-corpus/blob/HEAD/results/metrics.csv'}>
              View the full results ↗
            </a>
          </figcaption>
        </figure>
      ) : (
        <Preview slug={project.slug} />
      )}
      {project.sections.map(([title, body], i) => (
        <section key={title} id={'part-' + i}>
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
