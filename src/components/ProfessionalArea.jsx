import { useTranslation } from 'react-i18next'

function ProfessionalArea() {
  const { t } = useTranslation()
  const resources = t('professionalArea.resources', { returnObjects: true })

  return (
    <section id="area-profesional" className="border-t border-[#5C6F9E]/20 bg-[#FFFFFF] py-28 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#5C6F9E]">{t('professionalArea.eyebrow')}</p>
          <h2 className="mt-5 text-4xl font-bold tracking-tight text-[#002F63] md:text-5xl lg:text-6xl">
            {t('professionalArea.title')}
          </h2>
          <p className="mt-7 text-lg leading-8 text-[#5C6F9E] md:text-xl md:leading-9">
            {t('professionalArea.description')}
          </p>
        </div>
        <div className="rounded-2xl border border-[#5C6F9E]/20 bg-[#F4F7FB] p-8 shadow-[0_18px_50px_#002F6314] md:p-10">
          <div className="grid gap-4">
            {resources.map((resource) => (
              <a key={resource} href="#contacto" className="group flex items-center justify-between gap-5 rounded-xl border border-[#5C6F9E]/20 bg-[#FFFFFF] p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#003F7D]/35 hover:shadow-[0_14px_36px_#002F6314]">
                <p className="font-semibold leading-7 text-[#002F63]">{resource}</p>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#F4F7FB] text-sm font-bold text-[#003F7D] transition duration-300 group-hover:bg-[#003F7D] group-hover:text-[#FFFFFF] group-hover:translate-x-1" aria-hidden="true">
                  →
                </span>
              </a>
            ))}
          </div>
          <a
            href="#contacto"
            className="mt-9 inline-flex rounded-full bg-[#003F7D] px-7 py-4 text-sm font-bold text-[#FFFFFF] shadow-lg shadow-[#003F7D]/20 transition duration-300 hover:-translate-y-0.5 hover:bg-[#002F63] hover:shadow-xl"
          >
            {t('professionalArea.cta')}
          </a>
        </div>
      </div>
    </section>
  )
}

export default ProfessionalArea
