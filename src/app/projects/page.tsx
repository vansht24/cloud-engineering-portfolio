import { ProjectList } from '@/components/ui'
export const metadata = {
  title: 'Projects',
  description:
    'Six projects in software engineering, cloud infrastructure and information retrieval.',
}
export default function Projects() {
  return (
    <div className="page">
      <h1>
        Project <em>index</em>
      </h1>
      <ProjectList all />
    </div>
  )
}
