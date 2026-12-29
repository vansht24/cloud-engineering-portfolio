'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

function Edge() {
  return (
    <g>
      <g transform="rotate(-18)">
        <circle r="134" fill="var(--paper)" strokeWidth="1.6" />
        {Array.from({ length: 15 }, (_, i) => (
          <ellipse key={i} rx={134 * Math.sin(((i + 1) * Math.PI) / 32)} ry="134" />
        ))}
        {Array.from({ length: 27 }, (_, i) => {
          const a = ((i - 13) * Math.PI) / 28
          return (
            <ellipse key={i} cy={129 * Math.sin(a)} rx={134 * Math.cos(a)} ry={36 * Math.cos(a)} />
          )
        })}
      </g>
      <g strokeWidth="1.5">
        <ellipse rx="235" ry="56" transform="rotate(-18)" strokeDasharray="5 5" />
        <path d="M-220 80 Q-137 -200 103 -65 Q175 -36 219 -112" />
        <path d="M-155 -110 Q42 -174 92 62 Q104 111 200 112" />
      </g>
      {[
        [-220, 80],
        [103, -65],
        [219, -112],
        [-155, -110],
        [92, 62],
        [200, 112],
      ].map(([x, y]) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r="6"
          fill="currentColor"
          stroke="var(--paper)"
          strokeWidth="2"
        />
      ))}
    </g>
  )
}

function Balancer() {
  return (
    <g>
      {Array.from({ length: 19 }, (_, i) => {
        const y = (i - 9) * 5
        return (
          <path
            key={i}
            d={`M-236 ${y} H-100 C30 ${y} -5 ${-108 + y * 0.54} 125 ${-108 + y * 0.54} H212 M-100 ${y} C30 ${y} -5 ${108 + y * 0.54} 125 ${108 + y * 0.54} H212 M-100 ${y} L125 ${y * 0.54} H212`}
          />
        )
      })}
      {[0, -108, 108].map((y) => (
        <circle key={y} cx="212" cy={y} r="25" fill="var(--paper)" strokeWidth="2" />
      ))}
      <circle cx="212" r="16" fill="currentColor" />
    </g>
  )
}

function Cluster() {
  return (
    <g>
      {[68, 0, -68].map((y) => (
        <g key={y} transform={'translate(0 ' + y + ')'} fill="var(--paper)" strokeWidth="1.3">
          <path d="M-163 -20L0 -91L163 -20V15L0 86L-163 15Z" />
          <path d="M-163 -20L0 51L163 -20M0 51V86" fill="none" />
          {Array.from({ length: 38 }, (_, i) => (
            <path key={i} d={'M' + (6 + 4 * i) + ' ' + (52 - 1.745 * i) + 'v27'} />
          ))}
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={-144 + i * 15} cy={6 + i * 6.55} r="3" fill="currentColor" />
          ))}
          {y === -68 && (
            <g transform="translate(0 -20) scale(1 .48) rotate(45)">
              {Array.from({ length: 25 }, (_, i) => (
                <path
                  key={i}
                  d={'M-104 ' + (i * 8 - 96) + 'h208 M' + (i * 8 - 96) + ' -104v208'}
                  opacity=".45"
                />
              ))}
              <rect x="-48" y="-48" width="96" height="96" fill="currentColor" />
            </g>
          )}
        </g>
      ))}
    </g>
  )
}

const stages = [
  {
    name: 'CloudFront',
    Drawing: Edge,
    text: 'CloudFront accepted HTTPS requests from the browser and forwarded them to the HTTP load balancer.',
  },
  {
    name: 'Load balancer',
    Drawing: Balancer,
    text: 'A Kubernetes Service exposed the app through a load balancer, which routed traffic to the running pod.',
  },
  {
    name: 'Amazon EKS',
    Drawing: Cluster,
    text: 'The pod ran the React and Express build on an ARM-based EC2 worker using a Docker image from Amazon ECR.',
  },
]

export default function RequestPath() {
  const [active, setActive] = useState(0)
  const { Drawing, text } = stages[active]
  return (
    <figure className="request">
      <figcaption>
        <Link href="/projects/aws/">
          PantryPal on AWS <ArrowUpRight />
        </Link>
        <span>Request path</span>
      </figcaption>
      <svg viewBox="-300 -172 600 344" fill="none" stroke="currentColor" aria-hidden="true">
        <path
          d="M-276 -164V164M0 -164V164M276 -164V164M-290 -145H290M-290 0H290M-290 145H290"
          opacity=".32"
          strokeDasharray="2 5"
        />
        {[-276, 276].map((x) =>
          [-145, 145].map((y) => (
            <path key={y} transform={'translate(' + x + ' ' + y + ')'} d="M-6 0H6M0 -6V6" />
          )),
        )}
        <Drawing />
      </svg>
      <div role="group" aria-label="Explore the earlier AWS deployment">
        {stages.map(({ name }, i) => (
          <button key={name} aria-pressed={i === active} onClick={() => setActive(i)}>
            <span>0{i + 1}</span> {name}
          </button>
        ))}
      </div>
      <p aria-live="polite">{text}</p>
    </figure>
  )
}
