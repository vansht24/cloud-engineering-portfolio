export type Credential = {
  name: string
  issuer: string
  kind: 'Certification' | 'Training'
  issued: string
  expires?: string
  code?: string
  skills: string[]
  url?: string
  document?: string
}

export const credentials: Credential[] = [
  { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', kind: 'Certification', issued: 'April 13, 2026', expires: 'April 13, 2029', code: 'CLF-C02', skills: ['Cloud concepts', 'Security and compliance', 'AWS services', 'Billing and pricing'] },
  { name: 'Oracle Cloud Infrastructure Certified Foundations Associate', issuer: 'Oracle', kind: 'Certification', issued: 'October 13, 2026', expires: 'October 13, 2028', skills: ['OCI fundamentals', 'Cloud infrastructure'] },
  { name: 'AWS Academy Graduate – Cloud Operations', issuer: 'AWS Academy', kind: 'Training', issued: 'October 13, 2026', code: '40 hours', skills: ['Cloud operations', 'AWS infrastructure'], url: 'https://www.credly.com/go/CtSyFx9S' },
  { name: 'Red Hat System Administration II', issuer: 'Red Hat', kind: 'Training', issued: 'April 2, 2025', code: 'RH134 · RHA · v9.3', skills: ['Linux system administration'], url: 'https://www.credly.com/go/Bp1tzqeQ' },
]

export const credentialsToVerify = ['AWS Academy Cloud Foundations', 'Red Hat System Administration I', 'Other Linux credentials', 'RDBMS/database credentials']

export const upcomingExam = {
  name: 'AWS Certified Solutions Architect – Associate',
  status: 'Preparing for the exam',
}
