import { CredentialGallery } from '@/components/collections'
import { PageTitle } from '@/components/ui'
import { upcomingExam } from '@/data/certifications'

export const metadata = {title: 'Credentials', description: 'Cloud certifications and training completed with AWS, Oracle and Red Hat.'}

export default function Certifications() {
  return <div className="shell inner"><PageTitle label="Certifications & training" title="Credentials">Professional cloud certifications and training in AWS operations and Linux administration.</PageTitle><CredentialGallery/>
    <section className="upcoming-exam" aria-labelledby="upcoming-exam-title">
      <p className="eyebrow">Upcoming exam</p>
      <h2 id="upcoming-exam-title">{upcomingExam.name}</h2>
      <p>{upcomingExam.status}.</p>
    </section>
  </div>
}
