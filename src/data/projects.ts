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
    description: 'An inventory and food-expiration management platform for consumers and retailers, with QR-based tracking.',
    label: 'Full-stack engineering / Cloud deployment',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'Drizzle ORM', 'PostgreSQL', 'Neon', 'Docker', 'AWS'],
    categories: ['Cloud', 'Backend', 'DevOps'],
    caseStudy: '/projects/pantrypal/',
    flow: ['React', 'Express API', 'Neon PostgreSQL'],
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
  { label: 'Client', caption: 'Browser', detail: 'Consumers and retailers access the appropriate inventory workflows through the browser.' },
  { label: 'Frontend', caption: 'React · TypeScript', detail: 'The React interface presents inventory, expiry information and QR-linked workflows.' },
  { label: 'Backend API', caption: 'Node.js · Express', detail: 'The API handles requests and uses Drizzle ORM to access the relational data layer.' },
  { label: 'Database', caption: 'Neon PostgreSQL', detail: 'PostgreSQL is the managed data layer for the architecture shown here.' },
]

export const deployment = [
  { stage: 'Development', status: 'Implemented', text: 'React frontend and Express backend with PostgreSQL.' },
  { stage: 'Containerization', status: 'Implemented', text: 'Docker packaging for repeatable runtime experiments.' },
  { stage: 'Registry', status: 'Experimented', text: 'Explored Amazon ECR for container image distribution.' },
  { stage: 'Compute', status: 'Discontinued', text: 'EC2 and EKS were explored. Earlier AWS infrastructure was removed.' },
  { stage: 'CDN', status: 'Experimented', text: 'Explored CloudFront for delivery during the AWS deployment journey.' },
]

export const pantryNotes = [
  ['Problem', 'Consumers need to track food before it expires, while retailers need to track quantities and batches across stock. PantryPal brings those inventory workflows together.'],
  ['Product', 'The application organizes product inventory and expiry information for consumer and retailer workflows. Retail views account for stock quantities.'],
  ['Frontend', 'React and TypeScript structure the interface, with Tailwind CSS used by the application for styling.'],
  ['Backend', 'Node.js and Express provide the API boundary. Drizzle ORM connects the backend to PostgreSQL.'],
  ['Data model', 'The workflows involve products, inventory quantities, expiry dates and batch-level concepts. The public diagram describes those relationships at the application level.'],
  ['QR workflow', 'A product’s QR reference connects a scan to its inventory record. Batch codes were explored as a way to group units and track them together for retail workflows.'],
  ['Technical challenges', 'The QR workflow has to connect product identity to the right inventory context. Deployment adds a separate set of concerns around packaging, image distribution, network access and database connectivity.'],
  ['Lessons learned', 'A working local app is the start of a deployment. Packaging and infrastructure choices affect how easily you can run, diagnose and remove a system.'],
]
