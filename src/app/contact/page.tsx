import { ContactLine } from '@/components/ui'
export const metadata = {
  title: 'Contact',
  description: 'Email Vansh Tandon, download his résumé or find him on LinkedIn and GitHub.',
}
export default function Contact() {
  return (
    <div className="page">
      <h1>
        Get in <em>touch</em>
      </h1>
      <ContactLine />
    </div>
  )
}
