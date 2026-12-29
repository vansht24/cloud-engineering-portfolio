import Link from 'next/link'
import { skills } from '@/data/skills'

export function Background() {
  return (
    <dl className="ledger">
      <div>
        <dt>
          2023 – 2027 <small>Expected</small>
        </dt>
        <dd>
          <h3>Manipal University Jaipur</h3>
          <p>B.Tech in Computer Science and Engineering</p>
        </dd>
      </div>
      <div>
        <dt>Coursework</dt>
        <dd>
          <h3>Cloud Automation Tools</h3>
          <p>
            I took a containerised version of PantryPal from a local build to a Kubernetes cluster
            on AWS.
          </p>
          <Link href="/projects/aws/">AWS case study →</Link>
        </dd>
      </div>
      <div>
        <dt>Research</dt>
        <dd>
          <h3>Fraud detection</h3>
          <p>
            I studied whether generating more examples of fraud could help a classifier learn from
            rare transactions.
          </p>
          <Link href="/projects/fraud-detection/">Research summary →</Link>
        </dd>
      </div>
    </dl>
  )
}
export function Skills() {
  return (
    <dl className="ledger">
      {skills.map(([title, detail]) => (
        <div key={title}>
          <dt>{title}</dt>
          <dd>{detail}</dd>
        </div>
      ))}
    </dl>
  )
}
