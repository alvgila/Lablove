import { useTranslation } from 'react-i18next'
import { distributors } from '../data/distributors'
import PageHeader from './PageHeader'

const listedDistributors = distributors
  .map((country) => ({ ...country, zones: country.zones.filter((zone) => zone.companies.length > 0) }))
  .filter((country) => country.zones.length > 0)

function DistributorsPage() {
  const { t } = useTranslation()

  return (
    <main className="bg-white">
      <PageHeader title={t('distributors.title')} description={t('distributors.description')} showEye>
        {listedDistributors.length > 1 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {listedDistributors.map((country) => (
              <a
                key={country.id}
                href={`#${country.id}`}
                className="inline-flex min-h-11 items-center rounded-full border border-white/50 px-5 font-bold transition-colors hover:border-white hover:bg-white/10"
              >
                {country.country}
              </a>
            ))}
          </div>
        )}
      </PageHeader>

      <div className="mx-auto max-w-7xl px-6 py-14 md:py-20 lg:px-8">
        {listedDistributors.map((country) => (
          <section key={country.id} id={country.id} className="mb-16 scroll-mt-28">
            <h2 className="text-4xl font-bold tracking-tight md:text-5xl">{country.country}</h2>
            <div className="mt-8 md:mt-10">
              {country.zones.map((zone) => (
                <div key={zone.name} className="grid gap-5 border-t border-[#5C6F9E]/25 py-8 md:py-10 lg:grid-cols-[1fr_3fr] lg:gap-12">
                  <h3 className="text-2xl font-bold leading-tight">{zone.name}</h3>
                  <ul className="grid gap-x-12 gap-y-6 sm:grid-cols-2">
                    {zone.companies.map((company) => (
                      <li key={company.name}>
                        <p className="text-lg font-bold leading-snug">{company.name}</p>
                        <p className="mt-0.5 leading-snug text-[#5C6F9E]">{company.zone || zone.name}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ))}

        <section className="flex flex-col gap-7 border-t border-[#5C6F9E]/25 pt-14 lg:flex-row lg:items-center lg:justify-between lg:gap-20">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{t('distributors.export.title')}</h2>
            <p className="mt-4 text-lg leading-8 text-[#5C6F9E]">{t('distributors.export.description')}</p>
          </div>
          <a
            href="/comercio-exterior"
            className="inline-flex min-h-12 w-fit shrink-0 items-center rounded-full bg-[#003F7D] px-7 font-bold text-white transition-colors hover:bg-[#002F63]"
          >
            {t('distributors.export.cta')}
          </a>
        </section>
      </div>
    </main>
  )
}

export default DistributorsPage
