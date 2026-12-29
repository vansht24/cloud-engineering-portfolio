import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ContactLine, ProfileLinks, ProjectList } from '@/components/ui'
import { Background, Skills } from '@/components/background'
import { Certificates } from '@/components/certificates'
import RequestPath from '@/components/request-path'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="intro">
          <div className="eyebrow">Cloud &amp; backend engineering</div>
          <h1>
            Vansh <span>Tandon</span>
          </h1>
          <p>
            I study Computer Science at Manipal University Jaipur. I build backend systems and work
            on the AWS infrastructure that runs them.
          </p>
          <ProfileLinks />
        </div>
        <RequestPath />
      </section>
      <section className="block">
        <div className="row">
          <h2>
            Selected <em>work</em>
          </h2>
          <Link href="/projects/">
            All projects <ArrowRight />
          </Link>
        </div>
        <ProjectList />
      </section>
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
      <section className="block">
        <div className="row">
          <h2>
            Cloud <em>credentials</em>
          </h2>
          <Link href="/certifications/">
            All credentials <ArrowRight />
          </Link>
        </div>
        <Certificates />
      </section>
      <section className="block">
        <h2>
          Get in <em>touch</em>
        </h2>
        <ContactLine />
      </section>
    </>
  )
}
