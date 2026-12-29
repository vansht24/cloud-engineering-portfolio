import Link from 'next/link'
import { skills } from '@/data/skills'

export function Background() {
  return (
    <dl className="ledger">
      <div>
        <dt>
          2023–2027 <small>(expected)</small>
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
            I deployed an earlier version of PantryPal on Amazon EKS and used CloudFront to serve it
            over HTTPS.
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
export function Skills({ compact = false }: { compact?: boolean }) {
  return (
    <div className="tools">
      {skills.slice(0, compact ? 4 : undefined).map(({ group, tools, use, project }) => (
        <div className="toolrow" key={group}>
          <strong>{group}</strong>
          <div className="toolset">
            {tools.map((t) =>
              typeof t === 'string' ? (
                <span key={t}>{t}</span>
              ) : (
                <span key={t.slug}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    aria-hidden="true"
                    fill={t.hex === '000000' ? 'currentColor' : '#' + t.hex}
                  >
                    <path d={t.path} />
                  </svg>
                  {t.title}
                </span>
              ),
            )}
          </div>
          {!compact && (
            <p>
              {use} <Link href={'/projects/' + project + '/'}>Case study ↗</Link>
            </p>
          )}
        </div>
      ))}
    </div>
  )
}
