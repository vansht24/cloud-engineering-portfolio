import Link from 'next/link'
import { Checkout, Screens } from '@/components/demo'
import { profile } from '@/data/profile'

export const metadata = {
  title: 'PantryPal',
  description: 'How PantryPal tracks stock, expiry dates and payments across two tills.',
}

function Architecture() {
  return (
    <figure>
      <ol className="diagram" aria-label="Path of a checkout request">
        <li>
          <strong>React</strong>Cashier enters the sale
        </li>
        <li>
          <strong>Nginx</strong>Forwards the API request
        </li>
        <li>
          <strong>FastAPI</strong>Checks stock and prices
        </li>
        <li>
          <strong>PostgreSQL</strong>Stores the bill and stock changes
        </li>
      </ol>
      <figcaption>
        How a cash sale reaches the database. Nginx also serves the React app.
      </figcaption>
    </figure>
  )
}

export default function PantryPal() {
  return (
    <article className="page story">
      <Link href="/projects/">← All projects</Link>
      <div>
        <h1 className="name">PantryPal</h1>
        <p>Inventory and checkout for a shop with more than one till.</p>
        <div className="byline">
          React · TypeScript · FastAPI · PostgreSQL · Docker Compose · Nginx
        </div>
        <div className="links">
          <a href={profile.github + '/qr-pantry-pro'}>View code</a>
        </div>
      </div>
      <section>
        <h2>The problem</h2>
        <p>
          There’s one carton of milk left. A customer at the first till is paying online. Can the
          cashier at the second till still sell it?
        </p>
        <p className="note">TODO — Who first raised this problem, and how did I learn about it?</p>
      </section>
      <section>
        <h2>What I built</h2>
        <p>
          The app covers stock, expiry and checkout. A shopkeeper can see which batches expire soon.
          At the till, a cashier can scan items, apply a discount and generate a PDF invoice.
        </p>
        <figure className="wide">
          <Screens />
          <figcaption>PantryPal’s dashboard and analytics with demo data.</figcaption>
        </figure>
        <p>
          I run the React and TypeScript client alongside a FastAPI backend and PostgreSQL using
          Docker Compose. The browser connects to Nginx, the only service that exposes a port on my
          machine.
        </p>
        <Architecture />
      </section>
      <section>
        <h2>A decision I made</h2>
        <p className="note">TODO — Review this draft and confirm why I chose reservations.</p>
        <p>
          I chose to reserve the milk while payment is pending. If I waited for payment before
          checking stock, both cashiers could promise the same carton. If I deducted it straight
          away, I’d have to put it back after a failed payment.
        </p>
        <p>
          FastAPI checks the requested quantities against stock on hand minus existing holds. The
          service locks the product rows during the check so a competing transaction can’t reserve
          the same unit.
        </p>
        <p>
          With a reservation, the shop still has one carton on hand and zero available to sell. Once
          payment succeeds and checkout finishes, the stock count drops to zero.
        </p>
        <p>
          The trade-off is that closing the payment tab leaves the carton tied up. After 15 minutes,
          PantryPal checks the payment status. If the payment provider can’t give a clear answer,
          the hold stays in place until another check.
        </p>
        <Checkout />
      </section>
      <section>
        <h2>What broke</h2>
        <p>
          An earlier React and Express deployment on EKS returned HTTP 200 but showed a white
          screen. Chrome was upgrading requests for scripts and styles to HTTPS. The load balancer
          only accepted HTTP. Serving the site through CloudFront fixed the browser connection.
        </p>
        <Link href="/projects/aws/">Read the AWS case study →</Link>
      </section>
      <section>
        <h2>What I’d change</h2>
        <p className="note">TODO — Pick one change I’d make next and explain who it would help.</p>
      </section>
    </article>
  )
}
