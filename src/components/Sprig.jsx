// A mirrored pair of stems, with buds giving way to flowers and fruit.
export default function Sprig({ stage = 3 }) {
  return (
    <svg className="sprig" viewBox="0 0 360 180" aria-hidden="true" fill="none">
      {[-1, 1].map((side) => (
        <g key={side} transform={side === 1 ? '' : 'translate(360 0) scale(-1 1)'}>
          <path
            d="M172 150 Q46 151 37 42 M76 123 Q30 115 20 83 M53 92 Q73 72 63 45"
            stroke="#857237"
            strokeWidth="1.4"
          />
          {[
            [43, 69, -33],
            [52, 89, -63],
            [64, 109, 18],
            [82, 126, -76],
            [98, 135, 3],
            [123, 143, -74],
            [36, 105, -84],
            [64, 69, 34],
            [39, 56, 19],
          ].map(([x, y, r], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${r + (stage % 3) * 5})`}>
              <path d="M0 0Q-16 -15 2 -34Q11 -12 0 0" fill={['#819b7d', '#657f65', '#b0b586'][i % 3]} />
              <path d="M0 0L1 -27" stroke="#ebe7c5" strokeWidth=".9" />
            </g>
          ))}
          {[
            [36, 39],
            [18, 79],
            [62, 41],
            [81, 112],
            [105, 152],
          ]
            .slice(0, Math.min(5, 2 + stage))
            .map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y}) rotate(${i * 29})`}>
                {stage > i && (
                  <path
                    fill={stage > 3 ? '#c98174' : '#dbab58'}
                    d="M0 -3C-14 -20 14 -20 0 -3C17 -15 20 6 3 1C17 14 -3 20 0 4C-8 21 -19 2 -3 1C-20 3 -14 -15 0 -3"
                  />
                )}
                <circle r={i === 0 ? 5 : 3.7} fill={stage > 4 ? '#a95439' : '#bc8425'} />
              </g>
            ))}
        </g>
      ))}
    </svg>
  )
}
