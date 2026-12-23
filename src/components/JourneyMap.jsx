import { Fragment } from 'react'
import Reveal from './Reveal'
import JourneyNode from './JourneyNode'
import { STAGES } from '../utils/statuses'
import { statusStyle } from '../utils/statusStyles'

const POINTS = [
  { x: 110, y: 225 },
  { x: 450, y: 85 },
  { x: 790, y: 225 },
  { x: 1130, y: 85 },
]
const SEGMENTS = [
  'M110 225H230a50 50 0 0 0 50-50V135a50 50 0 0 1 50-50H450',
  'M450 85H570a50 50 0 0 1 50 50V175a50 50 0 0 0 50 50H790',
  'M790 225H910a50 50 0 0 0 50-50V135a50 50 0 0 1 50-50H1130',
]
const STEP = 450
const BRANCH = 'M790 225V270a50 50 0 0 0 50 50H1130'

function Tube({ d }) {
  return <path d={d} fill="none" className="stroke-band-line" strokeWidth="40" strokeLinecap="round" />
}

function Core({ d, status, delay }) {
  return (
    <path
      d={d}
      fill="none"
      pathLength="1"
      strokeDasharray="1"
      strokeWidth="8"
      className={`animate-draw in-data-[shown=false]:paused ${statusStyle(status).stroke}`}
      style={{ animationDelay: `${delay}ms` }}
    />
  )
}

function Label({ x, y, anchor = 'middle', children }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize="22" fontWeight="700" className="fill-band-ink [font-stretch:62.5%]">
      {children}
    </text>
  )
}

export default function JourneyMap({ stops, branch, label, children }) {
  const all = branch ? [...stops, branch] : stops

  return (
    <Reveal>
      <svg viewBox={`0 0 1240 ${branch ? 380 : 315}`} className="hidden w-full lg:block" role="img" aria-label={label}>
        {branch && <Tube d={BRANCH} />}
        {branch && <Core d={BRANCH} status="rejected" delay={2 * STEP + 250} />}
        {SEGMENTS.map((d) => <Tube key={d} d={d} />)}
        {SEGMENTS.map((d, index) => <Core key={d} d={d} status={STAGES[index]} delay={index * STEP + 250} />)}
        {children}
        {stops.map((stop, index) => {
          const { x, y } = POINTS[index]
          const besideNode = branch && index === 2
          return (
            <Fragment key={stop.label}>
              <JourneyNode x={x} y={y} status={STAGES[index]} glyph={stop.glyph} count={stop.count} delay={index * STEP} />
              <Label x={besideNode ? x - 50 : x} y={y + 74} anchor={besideNode ? 'end' : 'middle'}>
                {stop.label}
              </Label>
            </Fragment>
          )
        })}
        {branch && <JourneyNode x={1130} y={320} status="rejected" count={branch.count} delay={3 * STEP} />}
        {branch && <Label x={1070} y={284} anchor="end">{branch.label}</Label>}
      </svg>

      <ol className="flex flex-col lg:hidden">
        {all.map((stop, index) => {
          const status = STAGES[index] ?? 'rejected'
          const connected = index < STAGES.length - 1
          return (
            <li key={stop.label} className="relative flex h-22 items-center gap-4 text-xl font-bold">
              {connected && <span className="absolute top-11 left-3.5 h-22 w-7.5 bg-band-line" aria-hidden="true" />}
              {connected && (
                <span className={`absolute top-11 left-[25px] h-22 w-2 ${statusStyle(status).solid}`} aria-hidden="true" />
              )}
              <svg viewBox="-45 -45 90 90" className="relative z-1 size-14.5 shrink-0" aria-hidden="true">
                <JourneyNode status={status} glyph={stop.glyph} count={stop.count} delay={index * 150} />
              </svg>
              {stop.label}
              {stop.count != null && <span className="sr-only">: {stop.count}</span>}
            </li>
          )
        })}
      </ol>
    </Reveal>
  )
}
