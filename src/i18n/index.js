import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import es from './locales/es.json'

const STORAGE_KEY = 'lablove-language'
const supported = ['es', 'en']

function getInitialLanguage() {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (supported.includes(fromUrl)) return fromUrl

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (supported.includes(stored)) return stored
  } catch {
    // Storage can be blocked by the browser; fall back to Spanish.
  }

  return 'es'
}

function rememberLanguage(language) {
  document.documentElement.lang = language

  try {
    window.localStorage.setItem(STORAGE_KEY, language)
  } catch {
    // The page still works without remembering the choice.
  }
}

i18n.on('languageChanged', rememberLanguage)

i18n.use(initReactI18next).init({
  resources: {
    es: { translation: es },
    en: { translation: en },
  },
  lng: getInitialLanguage(),
  fallbackLng: 'es',
  interpolation: {
    escapeValue: false,
  },
})

export default i18n
