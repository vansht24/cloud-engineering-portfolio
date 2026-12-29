import { Certificates } from '@/components/certificates'
export const metadata = {
  title: 'Credentials',
  description: 'AWS and Oracle certifications, AWS Academy and Red Hat training.',
}
export default function Credentials() {
  return (
    <div className="page">
      <h1>
        Cloud <em>credentials</em>
      </h1>
      <p>I’m currently preparing for AWS Certified Solutions Architect – Associate.</p>
      <Certificates />
      <p className="note">
        Certificate identifiers are hidden in these previews. TODO — Add public AWS and Oracle
        verification links.
      </p>
      <section className="block">
        <h2>Training</h2>
        <Certificates training />
      </section>
    </div>
  )
}
