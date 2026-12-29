'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { credentials } from '@/data/certifications'

function Certificate({ item }: { item: (typeof credentials)[number] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const url = '/credentials/' + item.id + '.webp'
  const alt = item.name + ' certificate issued to Vansh Tandon'
  return (
    <figure>
      <button
        aria-haspopup="dialog"
        aria-label={'Enlarge ' + item.name}
        onClick={() => dialog.current?.showModal()}
      >
        <Image src={url} width="792" height="612" sizes="(max-width:760px) 90vw, 475px" alt={alt} />
      </button>
      <figcaption>
        <h3>{item.name}</h3>
        <p>
          {item.issuer} · {item.issued}
        </p>
        {item.url && (
          <a href={item.url} aria-label={'Verify badge for ' + item.name}>
            Verify badge ↗
          </a>
        )}
      </figcaption>
      <dialog
        ref={dialog}
        aria-label={alt}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close()
        }}
      >
        <button onClick={() => dialog.current?.close()}>Close ×</button>
        <a href={url} aria-label={'Open full size ' + alt}>
          <Image src={url} alt={alt} width="1584" height="1224" unoptimized />
        </a>
      </dialog>
    </figure>
  )
}
export function Certificates({ training = false }: { training?: boolean }) {
  return (
    <div className={training ? 'certificates training' : 'certificates'}>
      {credentials.slice(training ? 2 : 0, training ? undefined : 2).map((item) => (
        <Certificate key={item.id} item={item} />
      ))}
    </div>
  )
}
