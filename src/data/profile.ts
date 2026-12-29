export const profile = {
  name: 'Vansh Tandon',
  handle: 'vansh-tandon',
  role: 'Cloud & Backend Engineering',
  education: 'B.Tech in Computer Science and Engineering',
  university: 'Manipal University Jaipur',
  educationDates: '2023–2027 (expected)',
  introduction: 'I’m a Computer Science engineering student at Manipal University Jaipur. My recent work includes PantryPal, a retail inventory and point-of-sale system, AWS deployment experiments, and a medical search project.',
  focus: [
    ['Cloud Infrastructure', 'Exploring how identity, networks, compute and storage come together on AWS.'],
    ['DevOps & Automation', 'Learning repeatable build, release and deployment workflows.'],
    ['Backend Engineering', 'Designing APIs and data models around real application workflows.'],
    ['Containers & Orchestration', 'Packaging applications in Docker and experimenting with Kubernetes.'],
  ],
  snapshot: ['AWS', 'Docker', 'Kubernetes', 'Linux', 'Python', 'C++', 'TypeScript', 'React', 'FastAPI', 'PostgreSQL', 'Git'],
  story: [
    'Building web applications made me curious about what happens after the code leaves my laptop. At Manipal University Jaipur, I study computer science and use projects to explore the operating systems, networks and services behind software.',
    'PantryPal gave me a concrete reason to work through container builds, registries and cloud compute. Those experiments made Linux, networking and automation feel like parts of the same problem.',
    'I’m working toward an early-career role in cloud, DevOps or backend engineering. Over the next five to seven years, I’d like to grow into a cloud architect who understands both application design and the work of operating it.',
  ],
  github: 'https://github.com/vansht24',
  linkedin: 'https://www.linkedin.com/in/vansh-tandon-81159327a/',
  email: 'tandon.vansh2412@gmail.com',
  resume: '/resume/vansh-tandon.pdf',
}

export const siteOrigin = process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined
