import { t } from '../i18n'

export default function RememberCheckbox({ checked, onChange }) {
  return (
    <label className="mb-5 flex cursor-pointer items-start gap-3">
      <input
        type="checkbox"
        className="mt-0.5 size-5 shrink-0 cursor-pointer accent-band"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span>
        <span className="block leading-tight font-semibold">{t('auth.remember')}</span>
        <span className="block text-sm text-muted">{t('auth.rememberHint')}</span>
      </span>
    </label>
  )
}
