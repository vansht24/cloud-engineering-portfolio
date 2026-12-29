'use client'

import { useState } from 'react'
import Image from 'next/image'
import dashboard from '@/app/projects/pantrypal/dashboard.png'
import analytics from '@/app/projects/pantrypal/analytics.png'
import { RotateCcw } from 'lucide-react'

export function Screens() {
  const [report, setReport] = useState(false)
  return (
    <div className="screens">
      <div className="switch">
        <button aria-pressed={!report} onClick={() => setReport(false)}>
          Dashboard
        </button>
        <button aria-pressed={report} onClick={() => setReport(true)}>
          Analytics
        </button>
      </div>
      <Image
        src={report ? analytics : dashboard}
        sizes="(max-width: 760px) 94vw, 580px"
        alt={'PantryPal ' + (report ? 'analytics' : 'inventory dashboard') + ' with demo data'}
      />
    </div>
  )
}

export function Checkout() {
  const [state, setState] = useState<'ready' | 'held' | 'sold' | 'blocked'>('ready')
  const held = state === 'held' || state === 'blocked'
  return (
    <aside className="example">
      <div className="row">
        <h3>Try the two-till example</h3>
        <button className="icon" aria-label="Reset example" onClick={() => setState('ready')}>
          <RotateCcw />
        </button>
      </div>
      <p>Simulation · One carton of milk</p>
      <dl>
        {[
          ['On hand', Number(state !== 'sold')],
          ['Reserved', Number(held)],
          ['Available', Number(state === 'ready')],
        ].map(([term, value]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p role="status">
        {
          {
            ready: 'Start a payment at till A, then try selling the carton at till B.',
            held: 'Till A is waiting for payment. The carton is reserved.',
            blocked: 'Till B can’t sell the carton while till A has it reserved.',
            sold: 'Payment complete. The carton has left stock.',
          }[state]
        }
      </p>
      <div className="actions">
        {state === 'ready' && (
          <button className="btn primary" onClick={() => setState('held')}>
            Reserve at till A
          </button>
        )}
        {held && (
          <>
            <button className="btn primary" onClick={() => setState('blocked')}>
              Try selling at till B
            </button>
            <button className="btn" onClick={() => setState('sold')}>
              Complete A
            </button>
            <button className="btn" onClick={() => setState('ready')}>
              Release hold
            </button>
          </>
        )}
        {state === 'sold' && (
          <button className="btn" onClick={() => setState('ready')}>
            Try again
          </button>
        )}
      </div>
    </aside>
  )
}
