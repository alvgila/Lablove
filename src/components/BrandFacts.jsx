import { useTranslation } from 'react-i18next'

// In the same order as the facts: factory, approved document, globe.
const icons = [
  <>
    <path d="M5 43V24l11 7v-7l11 7v-7l5 3.2V6h8v37Z" />
    <path d="M2 43h44M12 37v-1M21 37v-1M30 37v-1" />
  </>,
  <>
    <path d="M9 4h19l10 10v30H9Z" />
    <path d="M28 4v10h10M16 29l5.5 5.5L32 23" />
  </>,
  <>
    <circle cx="24" cy="24" r="20" />
    <ellipse cx="24" cy="24" rx="8.5" ry="20" />
    <path d="M4 24h40M7 14h34M7 34h34" />
  </>,
]

function BrandFacts() {
  const { t } = useTranslation()
  const facts = t('hero.facts', { returnObjects: true })

  return (
    <div className="mt-12 border-t border-[#5C6F9E]/25 lg:mt-14">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 text-center gap-x-6 gap-y-9 px-6 py-12 lg:grid-cols-4 lg:gap-x-10 lg:px-8 lg:py-14">
        <li>
          <p className="flex h-14 items-center justify-center whitespace-nowrap text-[3.5rem] font-bold leading-none tracking-tight">
            {t('hero.yearsNumber')}
          </p>
          <p className="mt-3 font-bold leading-snug lg:text-lg">{t('hero.yearsCaption')}</p>
          <p className="mx-auto mt-0.5 max-w-[17rem] text-balance leading-snug text-[#5C6F9E]">{t('hero.yearsDetail')}</p>
        </li>
        {facts.map((fact, index) => (
          <li key={fact.value}>
            <svg
              viewBox="0 0 48 48"
              className="mx-auto h-14 w-14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {icons[index]}
            </svg>
            <p className="mt-3 font-bold leading-snug lg:text-lg">{fact.value}</p>
            <p className="mx-auto mt-0.5 max-w-[17rem] text-balance leading-snug text-[#5C6F9E]">{fact.label}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default BrandFacts
