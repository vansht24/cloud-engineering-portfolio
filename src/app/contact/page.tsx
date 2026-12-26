import { PageTitle } from '@/components/ui'
import { profile } from '@/data/profile'

export const metadata = {title: 'Contact', description: 'Contact Vansh Tandon by email, GitHub or LinkedIn, and download his résumé.'}

export default function Contact() {
  const channels = [
    {title: 'Email', description: profile.email, href: profile.email && `mailto:${profile.email}`},
    {title: 'GitHub', description: 'Browse repositories', href: profile.github},
    {title: 'LinkedIn', description: 'Connect professionally', href: profile.linkedin},
    {title: 'Résumé', description: 'Download PDF', href: profile.resume, download: true},
  ].filter(channel => channel.href)

  return <div className="shell inner"><PageTitle label="Contact" title="Let’s connect.">I’m interested in early-career cloud, DevOps and backend opportunities.</PageTitle>
    <div className="card-grid">{channels.map(channel => <a className="panel channel" key={channel.title} href={channel.href} download={channel.download}><h2>{channel.title}</h2><p>{channel.description}</p></a>)}</div>
  </div>
}
