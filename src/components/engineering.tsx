'use client'

import { useRef, useState } from 'react'
import { architecture } from '@/data/projects'
import { credentials } from '@/data/certifications'
import { profile } from '@/data/profile'

const commands = [
  { label: 'Identity', command: 'whoami', output: [profile.handle] },
  { label: 'Focus', command: "printf '%s\\n' 'AWS infrastructure' 'Docker & Kubernetes' 'Linux & Networking' 'Backend Systems'", output: ['AWS infrastructure', 'Docker & Kubernetes', 'Linux & Networking', 'Backend Systems'] },
  { label: 'Credential', command: "printf '%s\\n' 'AWS Certified Cloud Practitioner' CLF-C02", output: [credentials[0].name, credentials[0].code ?? ''] },
  { label: 'Status', command: "printf '%s\\n' 'Building. Learning. Deploying.'", output: ['Building. Learning. Deploying.'] },
]

export function Terminal() {
  const [index, setIndex] = useState(0)
  const [message, setMessage] = useState('')
  const selection = commands[index]
  const commandText = useRef<HTMLElement>(null)

  function copy() {
    const node = commandText.current
    const selectedText = window.getSelection()
    if (!node || !selectedText) return

    const range = document.createRange()
    range.selectNodeContents(node)
    selectedText.removeAllRanges()
    selectedText.addRange(range)

    try {
      if (document.execCommand('copy')) {
        selectedText.removeAllRanges()
        setMessage('Copied')
        return
      }
    } catch {
      // Keep the command selected for manual copy.
    }

    setMessage('Command selected. Press Ctrl+C or ⌘C to copy.')
  }

  return <section className="terminal" aria-label="Interactive profile terminal">
    <div className="terminal-top"><span className="terminal-lights" aria-hidden="true"><i/><i/><i/></span><span>profile.sh</span><span>READ ONLY</span></div>
    <div className="terminal-body" aria-live="polite">
      <p className="command"><span>$</span> <code ref={commandText}>{selection.command}</code></p>
      {selection.output.map(line => <p className="terminal-output" key={line}>{line}</p>)}
      <p className="command" aria-hidden="true"><span>$</span> <i className="cursor"/></p>
    </div>
    <div className="terminal-bottom">
      <div className="filters" aria-label="Profile commands">{commands.map((item, position) => <button type="button" key={item.label} aria-pressed={index === position} onClick={() => {setIndex(position); setMessage('')}}>{item.label}</button>)}</div>
      <button type="button" className="copy" onClick={copy}>Copy</button>
      <span role="status">{message}</span>
    </div>
  </section>
}

export function Architecture() {
  const [index, setIndex] = useState(0)
  return <section className="architecture grid-surface" aria-label="PantryPal application architecture">
    <ol className="architecture-nodes">{architecture.map((node, i) => <li key={node.label}><button type="button" aria-pressed={index === i} onClick={() => setIndex(i)}><strong>{node.label}</strong><small>{node.caption}</small></button></li>)}</ol>
    <p className="architecture-detail" aria-live="polite">{architecture[index].detail}</p>
    <div className="deployment-note"><span>Deployment experiments</span><span>Docker → ECR → EC2 / EKS · CloudFront explored for delivery</span></div>
  </section>
}
