import Link from 'next/link'
import {
  ArrowUpRight,
  MapPin,
  BadgeCheck,
  Mail,
  GraduationCap,
  Clock3,
  ArrowDown,
} from 'lucide-react'
import { Github } from '@/components/navigation'
import { ContactLine, ProjectList } from '@/components/ui'
import { Background, Skills } from '@/components/background'
import { Certificates } from '@/components/certificates'
import RequestPath from '@/components/request-path'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
const examples = [
  [
    'pantrypal',
    'backend/tests/test_reservations.py',
    'Testing two checkouts against the same stock',
    'pytest',
  ],
  [
    'research-paper-assistant',
    'backend/src/api/routes/query.py',
    'Handling questions about an uploaded paper',
    'FastAPI',
  ],
  [
    'banking',
    'client/src/pages/EmailTemplatesPage.tsx',
    'Building a complaint from an email template',
    'React',
  ],
  ['nfcorpus', 'src/evaluation.py', 'Measuring the quality of search results', 'Python'],
]

export default function Home() {
  return (
    <>
      <section id="home" className="profile">
        <div className="sky" aria-hidden="true" />
        <div className="identity">
          <svg
            className="avatar"
            viewBox="0 0 32 32"
            aria-hidden="true"
            shapeRendering="crispEdges"
          >
            <rect width="32" height="32" fill="#132453" />
            <path fill="#5786ff" d="M5 14h22v12H5zM14 6h2v6h-2zM3 16h26v6H3z" />
            <path fill="#e6f2ff" d="M7 11h18v2h2v11h-2v2H7v-2H5V13h2zM13 5h4v3h-4z" />
            <path fill="#142252" d="M8 15h16v8H8z" />
            <path fill="#7eeaff" d="M11 17h2v4h-2zM19 17h2v4h-2z" />
          </svg>
          <div>
            <h1>Vansh Tandon</h1>
            <p>Aspiring DevOps Engineer</p>
          </div>
          <a className="jump" href="#projects">
            Selected work <ArrowDown />
          </a>
        </div>
        <div className="facts">
          <span>
            <GraduationCap />
            Computer Science · Manipal University Jaipur
          </span>
          <span>
            <MapPin />
            India <Clock3 /> UTC +05:30
          </span>
          <a href="/certifications/">
            <BadgeCheck />
            AWS Certified Cloud Practitioner
          </a>
          <a href={'mailto:' + profile.email}>
            <Mail />
            {profile.email}
          </a>
        </div>
        <div className="social">
          <a href={profile.github}>
            <Github />
            GitHub
          </a>
          <a href={profile.linkedin}>
            LinkedIn <ArrowUpRight />
          </a>
          <a download href={profile.resume}>
            Resume <ArrowDown />
          </a>
        </div>
      </section>
      <section className="block bio">
        <h2>About me</h2>
        <p>
          I’m studying Computer Science and Engineering at Manipal University Jaipur. I build APIs
          with FastAPI and PostgreSQL. Deploying PantryPal on AWS got me interested in how networks,
          deployment pipelines and recovery procedures keep an application running.
        </p>
      </section>
      <section className="block">
        <div className="row">
          <h2>Technical stack</h2>
          <Link href="/stack/">
            View full stack <ArrowUpRight />
          </Link>
        </div>
        <Skills compact />
      </section>
      <section id="projects" className="block">
        <div className="row">
          <h2>Selected work</h2>
          <Link href="/projects/">
            All projects <ArrowUpRight />
          </Link>
        </div>
        <ProjectList />
      </section>
      <section id="engineering" className="spread">
        <div>
          <h2>Engineering approach</h2>
          <p>
            When something breaks, I follow one request from the browser to the database. When
            PantryPal loaded a blank page on Amazon EKS, I compared Chrome’s network requests with
            curl. The HTML arrived, but Chrome was requesting scripts over HTTPS from a load
            balancer that only accepted HTTP.
          </p>
          <p>
            I test the simplest workflow first, then look for ways it could fail. For PantryPal, I
            tested what happens when two cashiers try to sell the last item at the same time.
          </p>
          <div className="actions">
            <a href="/stack/">Technical stack →</a>
          </div>
        </div>
        <RequestPath />
      </section>
      <section className="spread" id="experience">
        <div>
          <h2>Experience &amp; education</h2>
          <p>My long-term focus is cloud architecture and infrastructure engineering.</p>
          <div className="actions">
            <a href="/about/">More about me →</a>
          </div>
        </div>
        <Background />
      </section>
      <section className="block">
        <div className="row">
          <h2>Certifications &amp; training</h2>
          <a href="/certifications/">All credentials ↗</a>
        </div>
        <div className="gallery">
          <Certificates />
          <Certificates training />
        </div>
      </section>
      <section className="block">
        <div className="row">
          <h2>Code samples</h2>
          <a href={profile.github}>@vansht24 ↗</a>
        </div>
        {examples.map(([slug, file, description, tool]) => {
          const project = projects.find((p) => p.slug === slug)
          if (!project?.repo) return null
          return (
            <div className="repo" key={slug}>
              <a href={profile.github + '/' + project.repo}>
                <b>{project.repo} ↗</b>
              </a>
              <div>
                <span>{description}</span>
                <a
                  className="source"
                  href={profile.github + '/' + project.repo + '/blob/HEAD/' + file}
                >
                  {file.split('/').pop()} ↗
                </a>
              </div>
              <small>{tool}</small>
            </div>
          )
        })}
      </section>
      <section className="spread">
        <h2>Engineering notes</h2>
        <div>
          {[
            'Moving PantryPal from Express to FastAPI',
            'Tracing a PostgreSQL connection through Docker Compose',
            'What CloudFront changed in my EKS deployment',
          ].map((t) => (
            <p className="draft" key={t}>
              <small>Draft</small>
              {t}
            </p>
          ))}
        </div>
      </section>
      <section className="block" id="contact">
        <h2>Have something interesting to build?</h2>
        <ContactLine />
      </section>
    </>
  )
}
