import { statusStyle } from '../utils/statusStyles'

const GLYPHS = {
  save: 'M-10 -15H10V15L0 6L-10 15Z',
  apply: 'M-15 0L15 -14L6 15L-1 4ZM-1 4L15 -14',
  talk: 'M-16 -13H16V8H0L-9 16V8H-16ZM-7 -3H7',
  done: 'M-14 1L-4 12L15 -11',
  key: 'M-15 0a8 8 0 1 0 16 0a8 8 0 1 0 -16 0M1 0H17V8M10 0V6',
  stop: 'M-10 -10L10 10M10 -10L-10 10',
}

export default function JourneyNode({ x = 0, y = 0, radius = 36, status, glyph, count, delay = 0 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="origin-center animate-pop transform-fill in-data-[shown=false]:paused" style={{ animationDelay: `${delay}ms` }}>
        <circle r={radius + 9} className="fill-band-line" />
        <circle r={radius} className={statusStyle(status).fill} />
        {count != null ? (
          <text y="15" textAnchor="middle" fontSize="44" fontWeight="800" className="fill-band">{count}</text>
        ) : (
          <path
            d={GLYPHS[glyph]}
            fill="none"
            className="stroke-band"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </g>
    </g>
  )
}
