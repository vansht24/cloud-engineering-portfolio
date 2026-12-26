import { PageTitle } from '@/components/ui'
import { ProjectDirectory } from '@/components/collections'

export const metadata = {title: 'Projects', description: 'Projects in full-stack engineering, cloud deployment, backend systems and information retrieval.'}

export default function Projects() {
  return <div className="shell inner"><PageTitle label="Project portfolio" title="Projects">Application development, deployment experiments and work in search and ranking.</PageTitle><ProjectDirectory/></div>
}
