import JourneyNode from './JourneyNode'
import PaperSheet from './PaperSheet'
import { statusStyle } from '../utils/statusStyles'

const PATH = 'M-900 190H200a50 50 0 0 0 50-50V110a50 50 0 0 1 50-50H900'
const SCENES = {
  cv: { status: 'applied', glyph: 'apply' },
  job: { status: 'wishlist', glyph: 'save' },
  mail: { status: 'interview', glyph: 'key' },
}

export default function AuthScene({ name }) {
  const { status, glyph } = SCENES[name]

  return (
    <svg viewBox="0 0 640 250" className="mt-10 hidden w-full overflow-visible lg:block" aria-hidden="true">
      <path d={PATH} fill="none" className="stroke-band-line" strokeWidth="40" />
      <path d={PATH} fill="none" pathLength="1" strokeDasharray="1" className={`animate-draw [animation-duration:1400ms] ${statusStyle(status).stroke}`} strokeWidth="8" />
      {name === 'cv' && (
        <PaperSheet x={330} y={112} rotate={-6} width={82} height={106} title="CV" lines={[56, 56, 38, 50]} />
      )}
      {name === 'job' && (
        <PaperSheet x={320} y={116} rotate={-7} width={130} height={92} title="React Engineer" lines={[92, 70, 82]} />
      )}
      {name === 'mail' && (
        <g transform="translate(320 116) rotate(-5)">
          <path d="M0 0h126v82H0z" className="fill-paper" />
          <path d="M0 0l63 46L126 0" fill="none" className="stroke-paper-edge" strokeWidth="4" />
        </g>
      )}
      <JourneyNode x={110} y={190} status={status} glyph={glyph} delay={500} />
    </svg>
  )
}
