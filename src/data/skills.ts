type Level = 'Hands-on' | 'Working knowledge' | 'Exploring'

export const skillGroups: {title: string; levels: Partial<Record<Level, string[]>>}[] = [
  { title: 'Cloud', levels: { 'Hands-on': ['AWS', 'EC2', 'ECR', 'EKS', 'CloudFront'], 'Working knowledge': ['IAM', 'S3', 'VPC', 'EBS'] } },
  { title: 'DevOps & Infrastructure', levels: { 'Hands-on': ['Docker', 'Docker Compose', 'Nginx', 'Linux', 'Git', 'GitHub', 'Infrastructure deployment'], 'Exploring': ['Kubernetes', 'CI/CD fundamentals'] } },
  { title: 'Languages', levels: { 'Hands-on': ['Python', 'C++', 'JavaScript', 'TypeScript', 'SQL'] } },
  { title: 'Backend', levels: { 'Hands-on': ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'Pydantic', 'JWT authentication', 'RBAC'], 'Working knowledge': ['MySQL'] } },
  { title: 'Frontend', levels: { 'Hands-on': ['React', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite', 'TanStack Query', 'Zustand'] } },
  { title: 'Testing', levels: { 'Hands-on': ['Pytest', 'Playwright'] } },
  { title: 'Data & Information Retrieval', levels: { 'Hands-on': ['TF-IDF', 'BM25', 'Dense Retrieval', 'Query Expansion', 'RRF', 'Search Evaluation'], 'Working knowledge': ['Pandas'] } },
]
