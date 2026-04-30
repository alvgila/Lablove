import { useTranslation } from 'react-i18next'

const languages = [
  { code: 'es', labelKey: 'language.spanish' },
  { code: 'en', labelKey: 'language.english' },
]

function LanguageSwitcher() {
  const { i18n, t } = useTranslation()

  return (
    <div className="flex items-center rounded-full border border-[#5C6F9E]/20 bg-[#F4F7FB] p-1 shadow-sm" aria-label={t('language.label')}>
      {languages.map((language) => {
        const isActive = i18n.resolvedLanguage === language.code

        return (
          <button
            key={language.code}
            type="button"
            onClick={() => i18n.changeLanguage(language.code)}
            className={`rounded-full px-3 py-2 text-xs font-semibold transition duration-300 ${
              isActive ? 'bg-[#003F7D] text-[#FFFFFF] shadow-sm' : 'text-[#5C6F9E] hover:text-[#003F7D]'
            }`}
            aria-pressed={isActive}
          >
            {t(language.labelKey)}
          </button>
        )
      })}
    </div>
  )
}

export default LanguageSwitcher
