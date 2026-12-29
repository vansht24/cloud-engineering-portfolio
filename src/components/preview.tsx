import Image from 'next/image'
import dashboard from '@/app/projects/pantrypal/dashboard.png'

function Plate({ slug }: { slug: string }) {
  if (slug === 'aws')
    return (
      <svg viewBox="0 0 600 380" aria-hidden="true">
        <g transform="translate(300 194)" fill="none" stroke="currentColor">
          {[-1, 1].map((sign) => (
            <g key={sign} transform={'scale(' + sign + ',1)'}>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <path
                  key={i}
                  opacity=".5"
                  d={'M0 ' + (30 + i * 9) + 'l220 -112v-80l110 -55 M0 ' + (40 + i * 9) + 'l300 154'}
                />
              ))}
              <path d="M0 130L248 4V-40L320 -77 M0 -124L320 39" strokeDasharray="5 6" />
            </g>
          ))}
          {[60, 0, -60].map((y) => (
            <g key={y} transform={'translate(0 ' + y + ')'} fill="var(--plate)">
              <path d="M-132 0L0 -67 132 0V32L0 99 -132 32Z" />
              <path d="M-132 0L0 67 132 0M0 67V99" />
              {Array.from({ length: 31 }, (_, i) => (
                <path key={i} d={'M' + (8 + 3.8 * i) + ' ' + (68 - i * 1.93) + 'v21'} />
              ))}
              {Array.from({ length: 4 }, (_, i) => (
                <circle key={i} cx={-116 + 10 * i} cy={24 + 5 * i} r="2.4" fill="currentColor" />
              ))}
            </g>
          ))}
          <g transform="translate(0 -60) scale(1 .64) rotate(35)" fill="currentColor" stroke="none">
            <text textAnchor="middle" y="10" fontSize="44" fontWeight="550">
              aws
            </text>
            <path d="M-40 13Q0 28 40 14Q0 38 -40 13" />
          </g>
        </g>
      </svg>
    )
  if (slug === 'banking')
    return (
      <svg viewBox="0 0 600 380" aria-hidden="true" fill="none" stroke="currentColor">
        <path
          d="M90 137L300 38L510 137ZM125 126L300 47L475 126Z"
          fill="currentColor"
          fillRule="evenodd"
        />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g transform={'translate(' + (122 + 63 * i) + ' 156)'} key={i}>
            {Array.from({ length: 10 }, (_, n) => (
              <path key={n} d={'M' + n * 4 + ' 0v139'} strokeWidth={n * 0.35 + 1} />
            ))}
            <path d="M-5 0H42M-3 6H40M-3 134H40M-5 140H42" strokeWidth="4" />
          </g>
        ))}
        {[144, 306, 315, 325].map((y, i) => (
          <path key={y} d={'M' + (110 - 7 * i) + ' ' + y + 'H' + (490 + 7 * i)} strokeWidth="5" />
        ))}
      </svg>
    )
  if (slug === 'research-paper-assistant')
    return (
      <svg viewBox="0 0 600 380" aria-hidden="true">
        {[-17, -6, 6].map((angle, i) => (
          <g key={angle} transform={'translate(' + (200 + i * 48) + ' 180) rotate(' + angle + ')'}>
            <rect x="-102" y="-134" width="204" height="268" fill="#faf7eb" stroke="#827f71" />
            <text x="-85" y="-104" fill="#2c322e" fontFamily="Georgia" fontSize="16">
              ResearchPaper
            </text>
            <text x="-85" y="-84" fill="#2c322e" fontFamily="Georgia" fontSize="16">
              Assistant
            </text>
            <path d="M-84 -72H84" stroke="#222" />
            <path d="M-84 -30h78M-84 -21h47" stroke="#d5de85" strokeWidth="8" />
            {[0, 1].map((k) =>
              Array.from({ length: 19 }, (_, n) => (
                <path
                  key={k * 20 + n}
                  d={'M' + (k * 91 - 84) + ' ' + (n * 9 - 57) + 'h' + (n % 5 === 4 ? 47 : 77)}
                  stroke="#555c52"
                  strokeWidth="2"
                />
              )),
            )}
          </g>
        ))}
      </svg>
    )
  if (slug === 'nfcorpus')
    return (
      <svg viewBox="0 0 600 380" aria-hidden="true" fill="currentColor">
        <text x="42" y="36" fontSize="16">
          nDCG@10 · No query expansion
        </text>
        {['TF-IDF', 'BM25', 'Dense', 'Hybrid'].map((label, i) => (
          <g key={i} transform={'translate(0 ' + (83 + i * 65) + ')'}>
            <text x="42" y="8" fontSize="16">
              {label}
            </text>
            <rect
              x="121"
              y="-9"
              width={[324, 328, 317, 352][i]}
              height="20"
              opacity={i === 3 ? 1 : 0.48}
            />
            <text x="491" y="8" fontSize="16">
              {['.3240', '.3283', '.3174', '.3520'][i]}
            </text>
          </g>
        ))}
      </svg>
    )
  return (
    <svg viewBox="0 0 600 380" aria-hidden="true" fill="none" stroke="currentColor">
      {Array.from({ length: 46 }, (_, i) => (
        <path
          key={i}
          transform={'translate(0 ' + i * 2.7 + ')'}
          d={
            'M-8 200C120 200 130 ' +
            (20 + i * 4) +
            ' 217 ' +
            (20 + i * 4) +
            'S357 200 608 200 M-8 200C215 200 267 ' +
            (160 - i * 3) +
            ' 392 ' +
            (160 - i * 3) +
            'S471 200 608 200'
          }
        />
      ))}
    </svg>
  )
}

export function Preview({ slug }: { slug: string }) {
  return (
    <div className={'plate ' + slug} aria-hidden="true">
      {slug === 'pantrypal' ? (
        <Image src={dashboard} alt="" sizes="(max-width: 720px) 90vw, 550px" />
      ) : (
        <Plate slug={slug} />
      )}
    </div>
  )
}
