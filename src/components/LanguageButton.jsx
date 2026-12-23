import { useLanguage } from '../hooks/useLanguage'

const OTHER = {
  en: { language: 'ka', short: 'ქარ', label: 'ქართულად გადართვა' },
  ka: { language: 'en', short: 'EN', label: 'Switch to English' },
}

export default function LanguageButton() {
  const { language, changeLanguage } = useLanguage()
  const other = OTHER[language]

  return (
    <button
      type="button"
      lang={other.language}
      onClick={() => changeLanguage(other.language)}
      className="flex size-11 cursor-pointer items-center justify-center rounded-lg text-base font-bold text-band-ink hover:bg-band-soft"
      aria-label={other.label}
    >
      {other.short}
    </button>
  )
}
