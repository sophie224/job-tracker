import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'

const STORAGE_KEY = 'job-tracker-theme'

function readTheme() {
  return localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState(readTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'

    function apply() {
      document.documentElement.dataset.theme = next
      flushSync(() => setTheme(next))
    }

    if (document.startViewTransition) document.startViewTransition(apply)
    else apply()
  }

  return { theme, toggleTheme }
}
