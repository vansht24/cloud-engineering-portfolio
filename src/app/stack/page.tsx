import { Skills } from '@/components/background'
export const metadata = {
  title: 'Technical stack',
  description: 'Cloud services, application frameworks and testing tools used across my projects.',
}
export default function Stack() {
  return (
    <div className="page stack">
      <h1>Technical stack</h1>
      <p>Tools I’ve used in projects and coursework, grouped by what they do.</p>
      <Skills />
    </div>
  )
}
