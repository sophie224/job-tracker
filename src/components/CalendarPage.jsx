import { formatTime } from '../utils/dateTime'
import { getLocale, t } from '../i18n'

export default function CalendarPage({ date, circled = true, children }) {
  const day = new Date(date)

  return (
    <div className="relative my-3 w-full max-w-85 rotate-2 animate-rise text-band [animation-delay:200ms]">
      <div className="absolute inset-0 translate-x-2 translate-y-2.5 rotate-[1.6deg] rounded-md bg-paper-edge" aria-hidden="true" />
      <div className="relative overflow-hidden rounded-md bg-paper">
        <div className="flex justify-between gap-4 bg-brand px-6 py-3 text-xl font-bold text-white">
          <span>{day.toLocaleDateString(getLocale(), { month: 'long' })}</span>
          <h2>{t('interviews.next')}</h2>
        </div>
        <div className="px-6 pt-5 pb-6">
          <div className="flex items-center gap-5">
            <div className="relative flex h-36 w-42 shrink-0 items-center justify-center">
              <span className="text-[8.25rem] leading-none font-extrabold tracking-tighter">{day.getDate()}</span>
              {circled && (
                <svg viewBox="0 0 168 142" className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
                  <path
                    d="M31 27C62 -4 134 -6 158 38C181 86 140 138 82 139C26 140 -9 104 3 62C12 30 58 5 118 9"
                    fill="none"
                    pathLength="1"
                    strokeDasharray="1"
                    className="animate-draw stroke-brand [animation-delay:900ms]"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </div>
            <p className="text-xl leading-tight font-bold">
              {day.toLocaleDateString(getLocale(), { weekday: 'long' })}
              {circled && <span className="block">{formatTime(day)}</span>}
            </p>
          </div>
          <div className="mt-4 border-t-2 border-dashed border-paper-edge pt-3.5 leading-snug">{children}</div>
        </div>
      </div>
    </div>
  )
}
