export const categories = ['Cloud', 'Backend', 'DevOps', 'Information Retrieval', 'Research'] as const
type Category = typeof categories[number]

export type Project = {
  name: string
  description: string
  label: string
  stack: string[]
  categories: Category[]
  repository?: string
  caseStudy?: string
  flow?: string[]
}

export const projects: Project[] = [
  {
    name: 'PantryPal',
    description: 'I built PantryPal to help shopkeepers track what’s on the shelf, spot items nearing expiry and bill customers at checkout.',
    label: 'Full-stack engineering / Retail POS',
    stack: ['React', 'TypeScript', 'Python 3.13', 'FastAPI', 'SQLAlchemy', 'PostgreSQL 16', 'Docker'],
    categories: ['Cloud', 'Backend', 'DevOps'],
    repository: 'https://github.com/vansht24/qr-pantry-pro',
    caseStudy: '/projects/pantrypal/',
    flow: ['React', 'FastAPI', 'PostgreSQL 16'],
  },
  {
    name: 'NFCorpus Medical Information Retrieval',
    description: 'An exploration of medical search. Expand the query, rank documents with sparse and dense retrieval, fuse the ranked lists with RRF, and evaluate the resulting rankings.',
    label: 'Search and ranking',
    stack: ['TF-IDF', 'BM25', 'Dense Retrieval', 'Query Expansion', 'RRF', 'Retrieval Evaluation'],
    categories: ['Information Retrieval', 'Research'],
    repository: 'https://github.com/vansht24/nf-corpus',
    flow: ['Query expansion', 'Sparse + dense ranking', 'Rank fusion', 'Evaluation'],
  },
  { name: 'Research Paper Assistant', description: 'A research assistance application for working with academic papers. The entry covers the confirmed stack.', label: 'Research tooling', stack: ['Python', 'FastAPI', 'Next.js'], categories: ['Backend', 'Research'] },
  { name: 'Banking Grievance and Awareness System', description: 'A grievance awareness project with a complaint portal, ticket lifecycle and an administration dashboard.', label: 'Backend application', stack: ['Node.js', 'MongoDB', 'REST APIs'], categories: ['Backend'] },
  { name: 'GAN-based Fraudulent Transaction Detection', description: 'Academic exploration of generative adversarial networks for fraudulent transaction detection.', label: 'Academic research', stack: ['Generative adversarial networks'], categories: ['Research'] },
]

export const architecture = [
  { label: 'Client', caption: 'Browser', detail: 'A cashier scans an item with the camera. If the shop loses its connection, the browser saves the bill in IndexedDB.' },
  { label: 'Frontend', caption: 'React · TypeScript', detail: 'I use TanStack Query to fetch stock levels and Zustand to keep track of the items in the current bill.' },
  { label: 'Backend API', caption: 'Python 3.13 · FastAPI', detail: 'Uvicorn runs the FastAPI app. Pydantic checks the data in each request, and the API checks what the signed-in user can do.' },
  { label: 'Database', caption: 'PostgreSQL 16', detail: 'I use SQLAlchemy and psycopg to read and write records in PostgreSQL. Alembic tracks changes to the database tables.' },
]

export const deployment = [
  { stage: 'Development', status: 'Implemented', text: 'I built the checkout screens in React and the API in FastAPI.' },
  { stage: 'Containers', status: 'Implemented', text: 'Docker Compose starts the services. Nginx handles incoming requests.' },
  { stage: 'Registry', status: 'Earlier version', text: 'I pushed the Docker images to Amazon ECR.' },
  { stage: 'Compute', status: 'Discontinued', text: 'I tried EC2 and ran an earlier version of PantryPal on EKS.' },
  { stage: 'CDN', status: 'Experimented', text: 'I tested CloudFront for serving the frontend.' },
]

export const pantryNotes = [
  ['One scan for a whole batch', 'Say a shop gets 24 cartons of milk in one delivery. Staff can scan the batch’s QR code once to check the quantity and expiry date for all 24 cartons.'],
  ['Stock and expiry', 'A shopkeeper can see how much stock came in, how much sold and what’s left. PantryPal blocks sales once a batch reaches the shop’s cutoff date.'],
  ['At the checkout', 'The cashier scans each product to add it to the bill. PantryPal reads QR codes and barcodes with ZXing and generates an invoice after checkout.'],
  ['Selling the last item', 'What if two cashiers try to sell the last carton of milk? PantryPal holds it for the first checkout so the second cashier can’t sell it too.'],
  ['Interrupted payments', 'If checkout stops halfway through, the cashier can check whether the payment went through and pick up where they left off. The demo uses mock Razorpay payments.'],
  ['Bills without internet', 'If the internet goes down, the cashier can keep billing customers. PantryPal saves the bills in the browser and sends them to the server when the connection returns.'],
  ['Staff access', 'Each shop can only see its own records. A staff member’s role determines what they can change. I use JWTs to identify signed-in users.'],
  ['Sales reports', 'Shopkeepers can compare sales across different dates. I used Recharts to plot the figures.'],
  ['Building the interface', 'I used Tailwind CSS for the inventory and checkout screens and Vite to build the frontend.'],
  ['Testing checkout', 'I use Pytest for the Python API and Playwright to test the steps a cashier takes in the browser.'],
]
