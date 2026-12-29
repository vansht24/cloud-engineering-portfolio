import { Background, Skills } from '@/components/background'
import { ProfileLinks } from '@/components/ui'
export const metadata = {
  title: 'About',
  description:
    'Vansh Tandon’s studies at Manipal University Jaipur, cloud coursework and research.',
}
export default function About() {
  return (
    <div className="page">
      <h1>
        About <em>me</em>
      </h1>
      <p className="deck">
        I’m Vansh, a Computer Science student at Manipal University Jaipur. I got interested in
        infrastructure by trying to get the software I wrote on my laptop to run somewhere else.
      </p>
      <ProfileLinks />
      <section className="spread">
        <h2>
          Experience &amp; <em>education</em>
        </h2>
        <Background />
      </section>
      <section className="spread">
        <h2>
          Technical <em>stack</em>
        </h2>
        <Skills />
      </section>
    </div>
  )
}
