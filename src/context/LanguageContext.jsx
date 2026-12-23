import { Fragment, useEffect, useState } from 'react'
import { LanguageContext } from '../hooks/useLanguage'
import { getLanguage, setLanguage } from '../i18n'

export default function LanguageProvider({ children }) {
  const [language, setCurrent] = useState(getLanguage)

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  function changeLanguage(next) {
    setLanguage(next)
    setCurrent(next)
  }

  return (
    <LanguageContext.Provider value={{ language, changeLanguage }}>
      <Fragment key={language}>{children}</Fragment>
    </LanguageContext.Provider>
  )
}
