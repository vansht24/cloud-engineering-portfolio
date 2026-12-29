export function CloudStack() {
  return (
    <svg
      className="cloudArt"
      viewBox="0 0 500 375"
      role="img"
      aria-label="Isometric cloud above three connected infrastructure layers"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinejoin="round"
      fill="none"
    >
      <defs>
        <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r=".95" fill="currentColor" stroke="none" />
        </pattern>
        <radialGradient id="fade">
          <stop offset=".52" stopColor="white" />
          <stop offset="1" stopColor="black" />
        </radialGradient>
        <mask id="edge">
          <ellipse cx="250" cy="193" rx="270" ry="200" fill="url(#fade)" />
        </mask>
        <pattern
          id="hatch"
          width="4"
          height="4"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(28)"
        >
          <path d="M0 0V4" strokeWidth="1.3" />
        </pattern>
        <path
          id="cloud"
          d="M-58 0C-100 0 -104 -58 -66 -64C-57 -116 17 -122 30 -69C54 -77 70 -62 72 -44C106 -36 96 0 72 0Z"
        />
        <g id="cube">
          <path fill="var(--wash)" d="M-16 0l16 -9 16 9v19l-16 9 -16 -9Z" />
          <path fill="var(--sage)" d="M0 9l16 -9v19L0 28Z" />
          <path d="M-16 0L0 9" />
        </g>
      </defs>
      <rect
        width="500"
        height="375"
        mask="url(#edge)"
        fill="url(#dots)"
        opacity=".42"
        stroke="none"
      />
      <g strokeWidth="1.2">
        <path d="M187 244l-80 42 -68 -35M299 245l88 46 72 -37M148 211l-74 -38v-48M348 212l74 -39v-49M250 277v65" />
        <path
          strokeDasharray="4 5"
          d="M30 202l178 93 37 -19 76 40 155 -81M230 214L99 146l69 -36M290 202l103 -54 -68 -35M77 308l94 -49M428 312l-94 -49"
        />
        {[
          [39, 251],
          [459, 254],
          [250, 342],
          [107, 286],
          [387, 291],
          [168, 110],
          [325, 113],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="4" fill="var(--surface)" />
        ))}
      </g>
      <use href="#cube" x="74" y="112" />
      <use href="#cube" x="422" y="112" />
      <path d="M134 255l116 60 116 -60 -116 -60Z" fill="var(--sage)" opacity=".32" stroke="none" />
      {[218, 175, 132].map((y, i) => (
        <g key={y} transform={'translate(250 ' + y + ')'}>
          <path
            fill={i === 1 ? 'var(--sage)' : 'var(--surface)'}
            d="M-114 0L0 -58 114 0V28L0 86 -114 28Z"
          />
          <path fill={i === 1 ? 'var(--green)' : 'var(--wash)'} d="M0 58L114 0V28L0 86Z" />
          <path fill="url(#hatch)" d="M0 58L114 0V28L0 86Z" />
          <path fill="var(--wash)" d="M-114 0L0 58 114 0 0 -58Z" />
          <path d="M-96 0L0 49 96 0 0 -49Z" strokeDasharray="3 4" opacity=".55" />
          {[0, 1, 2].map((j) => (
            <ellipse
              key={j}
              cx={-101 + j * 9}
              cy={20 + j * 4.6}
              rx="2"
              ry="2.6"
              fill="currentColor"
            />
          ))}
          <path d="M-58 41l42 21" strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
      <g transform="translate(251 148) skewY(-12) scale(.9 .94)">
        {Array.from({ length: 18 }, (_, i) => (
          <use
            key={i}
            href="#cloud"
            x={9 - i}
            y={-9 + i * 0.53}
            fill="var(--sage)"
            strokeWidth=".9"
          />
        ))}
        <use href="#cloud" x="-9" fill="var(--surface)" strokeWidth="2" />
        <path
          d="M-29 -31l-15 -10 15 -11M10 -31l15 -10 -15 -11M-2 -60l-15 38"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>
      {[
        [110, 62],
        [383, 70],
        [52, 290],
        [453, 300],
        [181, 327],
        [335, 28],
      ].map(([x, y]) => (
        <path key={x} d={'M' + x + ' ' + y + 'h10m-5 -5v10'} />
      ))}
    </svg>
  )
}
