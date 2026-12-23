import en from './en.js'
import ka from './ka.js'

const STORAGE_KEY = 'job-tracker-language'
const DICTIONARIES = { en, ka }

export const LANGUAGES = Object.keys(DICTIONARIES)

function readLanguage() {
  if (typeof localStorage === 'undefined') return 'en'
  const saved = localStorage.getItem(STORAGE_KEY)
  if (LANGUAGES.includes(saved)) return saved
  return navigator.language?.toLowerCase().startsWith('ka') ? 'ka' : 'en'
}

let language = readLanguage()

export function getLanguage() {
  return language
}

export function setLanguage(next) {
  language = next
  if (typeof localStorage !== 'undefined') localStorage.setItem(STORAGE_KEY, next)
}

export function getLocale() {
  if (language === 'ka') return 'ka-GE'
  const browser = typeof navigator === 'undefined' ? '' : navigator.language
  return browser?.toLowerCase().startsWith('en') ? browser : 'en-US'
}

export function hasText(key) {
  return key in DICTIONARIES[language] || key in en
}

export function t(key, values = {}) {
  const entry = DICTIONARIES[language][key] ?? en[key] ?? key
  const text = typeof entry === 'string' ? entry : values.count === 1 ? entry.one : entry.other
  return text.replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match)
}
