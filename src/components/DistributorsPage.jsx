import { useTranslation } from 'react-i18next'
import { distributors } from '../data/distributors'

function CompanyCard({ company, labels, zoneName }) {
  return (
    <article className="rounded-xl border border-[#5C6F9E]/20 bg-[#FFFFFF] p-5 shadow-sm">
      <h4 className="text-lg font-bold text-[#002F63]">{company.name}</h4>
      <p className="mt-3 text-sm font-semibold leading-6 text-[#5C6F9E]">
        {labels.zone}: {company.zone || zoneName}
      </p>
    </article>
  )
}

function ZoneCard({ zone, labels }) {
  return (
    <div className="rounded-2xl border border-[#5C6F9E]/20 bg-[#F4F7FB] p-6">
      <div className="border-b border-[#5C6F9E]/15 pb-5">
        <h3 className="text-2xl font-bold text-[#002F63]">{zone.name}</h3>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {zone.companies.map((company) => (
          <CompanyCard key={company.name} company={company} labels={labels} zoneName={zone.name} />
        ))}
      </div>
    </div>
  )
}

function DistributorsPage() {
  const { t } = useTranslation()
  const labels = t('distributors.labels', { returnObjects: true })
  const listedDistributors = distributors
    .map((country) => ({
      ...country,
      zones: country.zones.filter((zone) => zone.companies.length > 0),
    }))
    .filter((country) => country.zones.length > 0)

  return (
    <main className="bg-[#F4F7FB]">
      <section className="relative overflow-hidden bg-[#FFFFFF]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_14%_18%,#5C6F9E24,transparent_32%),linear-gradient(135deg,#FFFFFF_0%,#F4F7FB_62%,#FFFFFF_100%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-14 md:py-18 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#5C6F9E]">
            {t('distributors.eyebrow')}
          </p>
          <h1 className="mt-4 max-w-5xl text-4xl font-bold tracking-tight text-[#002F63] md:text-5xl lg:text-6xl">
            {t('distributors.title')}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[#5C6F9E]">
            {t('distributors.description')}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            {listedDistributors.map((country) => (
              <a
                key={country.country}
                href={`#${country.id}`}
                className="rounded-full border border-[#5C6F9E]/30 bg-[#FFFFFF] px-4 py-2 text-sm font-bold text-[#003F7D] transition duration-300 hover:-translate-y-0.5 hover:border-[#003F7D]"
              >
                {country.country}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <div className="grid gap-8">
          {listedDistributors.map((country) => (
            <article
              id={country.id}
              key={country.country}
              className="scroll-mt-32 rounded-2xl border border-[#5C6F9E]/20 bg-[#FFFFFF] p-6 shadow-[0_18px_50px_#002F6310] md:p-8"
            >
              <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5C6F9E]">
                    {labels.country}
                  </p>
                  <h2 className="mt-2 text-4xl font-bold tracking-tight text-[#002F63]">
                    {country.country}
                  </h2>
                </div>
                <p className="text-sm font-semibold text-[#5C6F9E]">
                  {t('distributors.zoneCount', { count: country.zones.length })}
                </p>
              </div>

              <div className="grid gap-5">
                {country.zones.map((zone) => (
                  <ZoneCard key={zone.name} zone={zone} labels={labels} />
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default DistributorsPage
