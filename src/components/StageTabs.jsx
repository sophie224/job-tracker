import { t } from '../i18n'
import { STAGES, STATUSES, statusLabel } from '../utils/statuses'
import { statusStyle } from '../utils/statusStyles'

export default function StageTabs({ active, counts, onSelect }) {
  return (
    <div className="grid grid-cols-5" role="group" aria-label={t('board.stages')}>
      {STATUSES.map((status) => {
        const { solid } = statusStyle(status)
        const leadsOn = STAGES.includes(status) && status !== STAGES.at(-1)
        const selected = status === active

        return (
          <button
            key={status}
            type="button"
            onClick={() => onSelect(status)}
            aria-pressed={selected}
            className={`relative flex cursor-pointer flex-col items-center gap-2 rounded-lg pt-2 pb-1.5 text-[0.8125rem] leading-tight font-bold [font-stretch:62.5%] ${
              selected ? 'text-band-ink' : 'text-band-muted'
            }`}
          >
            {leadsOn && <span className={`absolute top-6.5 left-1/2 h-2 w-full ${solid}`} aria-hidden="true" />}
            <span
              className={`relative z-1 flex size-11 items-center justify-center rounded-full border-4 text-xl font-extrabold text-band tabular-nums ${solid} ${
                selected ? 'border-band-ink' : 'border-band'
              }`}
            >
              {counts[status]}
            </span>
            <span className={`border-b-3 pb-0.5 ${selected ? 'border-coral' : 'border-transparent'}`}>
              {statusLabel(status)}
            </span>
          </button>
        )
      })}
    </div>
  )
}
