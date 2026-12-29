import { Skills } from '@/components/background'
export const metadata = {
  title: 'Stack',
  description: 'The infrastructure, development and search tools I use.',
}
export default function Stack() {
  return (
    <div className="page">
      <h1>
        Technical <em>stack</em>
      </h1>
      <Skills />
    </div>
  )
}
