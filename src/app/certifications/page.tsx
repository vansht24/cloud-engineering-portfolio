import { Certificates } from '@/components/certificates'
export const metadata = {
  title: 'Credentials',
  description: 'AWS and Oracle certifications, AWS Academy and Red Hat training.',
}
export default function Credentials() {
  return (
    <div className="page">
      <h1>Certifications &amp; training</h1>
      <h2 className="sr">Professional certifications</h2>
      <Certificates />
      <p className="note">
        The AWS and Oracle previews omit credential IDs. You can verify the training badges below on
        Credly.
      </p>
      <section className="block">
        <h2>Training</h2>
        <Certificates training />
      </section>
    </div>
  )
}
