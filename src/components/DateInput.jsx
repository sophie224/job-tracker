import { t } from '../i18n'

export default function DateInput({ type = 'date', empty, ...props }) {
  return (
    <span className="relative block">
      <input className="input" type={type} {...props} />
      {empty && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-4 hidden items-center text-base font-normal text-faint supports-[-webkit-touch-callout:none]:flex"
        >
          {t(type === 'date' ? 'form.chooseDate' : 'form.chooseDateTime')}
        </span>
      )}
    </span>
  )
}
