import { ContactCallout, PageTitle } from '@/components/ui'
import { profile } from '@/data/profile'
import { credentials } from '@/data/certifications'

export const metadata = {title: 'About', description: 'Vansh Tandon’s engineering journey at Manipal University Jaipur and path toward cloud architecture.'}

export default function About() {
  return <div className="shell inner"><PageTitle label={profile.name} title="About me">From application development to the systems that run it.</PageTitle>
    <div className="about-grid"><section className="prose" aria-label="Engineering story">{profile.story.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</section>
    <section className="panel"><h2>Timeline</h2><ol className="timeline"><li><span className="eyebrow">{profile.educationDates}</span><p>{profile.education}<br/>{profile.university}</p></li>{[credentials[3], ...credentials.slice(0, 3)].map(item => <li key={item.name}><span className="eyebrow">{item.issued}</span><p>{item.name}</p></li>)}</ol></section></div>
    <ContactCallout/>
  </div>
}
