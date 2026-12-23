import { getLocale } from '../i18n'

export default function CalendarLeaf({ date, muted = false }) {
  const day = new Date(date)

  return (
    <span
      className={`block w-14.5 shrink-0 self-start overflow-hidden rounded bg-paper text-center text-band shadow-[3px_3px_0_var(--color-paper-edge)] ${
        muted ? 'saturate-[0.15]' : ''
      }`}
    >
      <span className="block bg-brand text-sm leading-5 font-bold text-white">
        {day.toLocaleDateString(getLocale(), { month: 'short' })}
      </span>
      <span className="block text-3xl leading-9.5 font-extrabold">{day.getDate()}</span>
    </span>
  )
}
