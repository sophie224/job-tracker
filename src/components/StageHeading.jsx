import { STAGES } from '../utils/statuses'
import { statusStyle } from '../utils/statusStyles'

export default function StageHeading({ status, label, count, as: Heading = 'h2' }) {
  const { solid } = statusStyle(status)
  const leadsOn = STAGES.includes(status) && status !== STAGES.at(-1)

  return (
    <header className="relative">
      {leadsOn && <span className={`absolute top-3.5 left-0 h-2 w-[calc(100%+1.25rem)] ${solid}`} aria-hidden="true" />}
      <span className={`relative flex h-9 w-fit min-w-9 items-center justify-center rounded-full px-2 text-xl font-extrabold text-band tabular-nums ${solid}`}>
        {count}
      </span>
      <Heading className="mt-2.5 text-xl font-bold">{label}</Heading>
    </header>
  )
}
