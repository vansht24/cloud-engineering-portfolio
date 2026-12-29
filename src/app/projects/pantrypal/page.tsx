import Link from 'next/link'
import { Checkout, Screens } from '@/components/demo'
import { profile } from '@/data/profile'

export const metadata = {
  title: 'PantryPal',
  description: 'How PantryPal tracks stock, expiry dates and payments across two tills.',
}

const repo = profile.github + '/qr-pantry-pro'
const stages = [
  [
    'POST /api/bills',
    'The client sends a cart with a unique local_id. Repeating the same request returns the existing bill. Changing the payload while reusing the ID returns 409 Conflict.',
  ],
  [
    'PostgreSQL transaction',
    'The service combines repeated product lines, locks the rows and subtracts active holds from stock. An unavailable quantity returns 409 Conflict.',
  ],
  [
    'POST /api/bills/{bid}/order',
    'The payment order belongs to the bill. The cashier can leave the screen while the reservation stays in PostgreSQL.',
  ],
  [
    'POST /api/bills/{bid}/payment',
    'After recording payment, the service tries to complete the sale. A successful sale reduces stock once, even if confirmation arrives twice.',
  ],
]
export default function PantryPal() {
  return (
    <article className="page story">
      <Link href="/projects/">← All projects</Link>
      <div>
        <h1 className="name">PantryPal</h1>
        <p>
          How do you stop two cashiers from selling the last carton of milk while one customer is
          still paying?
        </p>
        <div className="byline">
          React · TypeScript · FastAPI · PostgreSQL · Docker Compose · Nginx
        </div>
        <div className="links">
          <a href={profile.github + '/qr-pantry-pro'}>View code</a>
        </div>
      </div>
      <div className="contents" role="navigation" aria-label="Case study sections">
        <a href="#stock">Stock model</a>
        <a href="#backend">Migration</a>
        <a href="#request">API flow</a>
        <a href="#recovery">Recovery</a>
        <a href="#tests">Tests</a>
        <a href="#aws">AWS deployment</a>
      </div>
      <figure className="wide">
        <Screens />
        <figcaption>Inventory and sales in the local demo. Payments are simulated.</figcaption>
      </figure>
      <section id="stock">
        <h2>One item, two tills</h2>
        <p>
          A payment can take longer than a database transaction. If both tills read one item in
          stock before either payment finishes, both could accept the sale. Deducting stock
          immediately creates a different problem. If payment fails, the system has to add the item
          back.
        </p>
        <p>
          I separated physical stock from what a cashier can sell. A pending payment holds the item
          without changing the shelf count.
        </p>
        <code className="formula">available = on hand − active reservations</code>
        <Checkout />
      </section>
      <section id="backend">
        <h2>What I changed in the backend</h2>
        <p>
          I migrated the Express API to FastAPI and kept the React and TypeScript client and
          PostgreSQL data model. The same inventory records support expiry alerts, checkout and
          reports. A finalised bill and its stock movement can commit together in one SQLAlchemy
          transaction.
        </p>
        <p>
          Docker Compose runs the local stack. Only Nginx publishes a port on the host. It serves
          the built client and forwards requests under <code>/api</code> to FastAPI. Alembic applies
          schema changes to PostgreSQL.
        </p>
      </section>
      <section id="request">
        <h2>How a Razorpay checkout works</h2>
        <ol className="trace">
          {stages.map(([label, detail]) => (
            <li key={label}>
              <code>{label}</code>
              <p>{detail}</p>
            </li>
          ))}
        </ol>
        <a href={repo + '/blob/HEAD/backend/services/reservations.py'}>
          Read the reservation service ↗
        </a>
      </section>
      <section id="recovery">
        <h2>What if the browser closes?</h2>
        <p>
          Closing the browser leaves the reservation in place. After 15 minutes, the system checks
          the payment status. Releasing the hold automatically could put a paid item back on sale if
          the confirmation went missing. Instead, a recovery task checks expired holds and pauses
          for 30 seconds between passes.
        </p>
        <p>
          For an external order, an uncertain response keeps the hold in place. To investigate, I’d
          read <code>GET /api/bills/{'{bid}'}/payments</code> and request a fresh check with{' '}
          <code>POST /api/bills/{'{bid}'}/refresh</code> before changing stock.
        </p>
        <p>
          Payment can also succeed while checkout fails. The service uses a database savepoint so it
          can undo a failed stock update and keep the payment record for review.
        </p>
      </section>
      <section id="tests">
        <h2>Testing two checkouts at once</h2>
        <p>
          The concurrency tests use two worker threads and simulated payments. Each cart requests
          all ten units of the same product. The tests check three outcomes.
        </p>
        <dl className="checks">
          <div>
            <dt>Two independent carts</dt>
            <dd>One 201 Created, one 409 Conflict</dd>
          </div>
          <div>
            <dt>Two identical requests with the same ID</dt>
            <dd>Both responses identify the same bill</dd>
          </div>
          <div>
            <dt>Two payment confirmations</dt>
            <dd>Zero units left, one stock deduction</dd>
          </div>
        </dl>
        <a href={repo + '/blob/HEAD/backend/tests/test_reservations.py'}>
          Inspect the pytest cases ↗
        </a>
      </section>
      <section id="aws">
        <h2>An earlier deployment on AWS</h2>
        <p>
          An earlier React and Express deployment on EKS returned HTTP 200 but showed a white
          screen. Chrome was upgrading requests for scripts and styles to HTTPS. The load balancer
          only accepted HTTP. Serving the site through CloudFront fixed the browser connection.
        </p>
        <Link href="/projects/aws/">Read the AWS case study →</Link>
      </section>
      <section id="next">
        <h2>Making pending payments easier to investigate</h2>
        <p>
          I’d give the cashier a view of unresolved holds with the last check time and the next
          retry. That would help explain why an item on the shelf is unavailable at checkout.
        </p>
      </section>
    </article>
  )
}
