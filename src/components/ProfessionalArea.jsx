import { useTranslation } from 'react-i18next'

function ProfessionalArea() {
  const { t } = useTranslation()
  const resources = t('professionalArea.resources', { returnObjects: true })

  return (
    <section id="area-profesional" className="bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[2fr_3fr] lg:gap-20 lg:px-8">
        <div>
          <h2 className="text-balance text-4xl font-bold tracking-tight md:text-5xl">{t('professionalArea.title')}</h2>
          <p className="mt-6 text-lg leading-8 text-[#5C6F9E]">{t('professionalArea.description')}</p>
          <a
            href="#contacto"
            className="mt-8 inline-flex min-h-12 items-center rounded-full bg-[#003F7D] px-7 font-bold text-white transition-colors hover:bg-[#002F63]"
          >
            {t('professionalArea.cta')}
          </a>
        </div>
        <ul className="self-start border-b border-[#5C6F9E]/25">
          {resources.map((resource) => (
            <li key={resource} className="border-t border-[#5C6F9E]/25 py-6 text-xl font-bold leading-snug">
              {resource}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default ProfessionalArea
