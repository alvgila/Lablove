import { useTranslation } from 'react-i18next'
import { distributors } from '../data/distributors'

function CompanyCard({ company, labels }) {
  return (
    <article className="rounded-xl border border-[#5C6F9E]/20 bg-[#FFFFFF] p-5 shadow-sm">
      <h4 className="text-lg font-bold text-[#002F63]">{company.name}</h4>
      {company.address && (
        <p className="mt-3 text-sm leading-6 text-[#5C6F9E]">{company.address}</p>
      )}
      {company.contact && (
        <p className="mt-3 text-sm font-semibold leading-6 text-[#5C6F9E]">{company.contact}</p>
      )}
      <div className="mt-4 grid gap-2 text-sm font-semibold text-[#003F7D]">
        {company.phone && <a href={`tel:${company.phone}`}>{company.phone}</a>}
        {company.email && <a href={`mailto:${company.email}`}>{company.email}</a>}
        {company.website && <a href={company.website}>{labels.website}</a>}
      </div>
    </article>
  )
}

function ZoneCard({ zone, labels }) {
  const hasCompanies = zone.companies.length > 0

  return (
    <div className="rounded-2xl border border-[#5C6F9E]/20 bg-[#F4F7FB] p-6">
      <div className="flex flex-col gap-3 border-b border-[#5C6F9E]/15 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-2xl font-bold text-[#002F63]">{zone.name}</h3>
        <span className="w-fit rounded-full border border-[#5C6F9E]/25 bg-[#FFFFFF] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#003F7D]">
          {hasCompanies ? labels.available : labels.askAvailability}
        </span>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {hasCompanies ? (
          zone.companies.map((company) => (
            <CompanyCard key={company.name} company={company} labels={labels} />
          ))
        ) : (
          <div className="rounded-xl border border-dashed border-[#5C6F9E]/35 bg-[#FFFFFF]/70 p-5">
            <p className="text-base font-semibold leading-7 text-[#5C6F9E]">
              {labels.emptyZone}
            </p>
            <a
              href="/#contacto"
              className="mt-4 inline-flex text-sm font-bold text-[#003F7D] transition duration-300 hover:text-[#002F63]"
            >
              {labels.contactCta}
              <span className="ml-2" aria-hidden="true">→</span>
            </a>
          </div>
        )}
      </div>
    </div>
  )
}

function DistributorsPage() {
  const { t } = useTranslation()
  const labels = t('distributors.labels', { returnObjects: true })

  return (
    <main className="bg-[#F4F7FB]">
      <section className="relative overflow-hidden bg-[#FFFFFF]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_14%_18%,#5C6F9E24,transparent_32%),linear-gradient(135deg,#FFFFFF_0%,#F4F7FB_62%,#FFFFFF_100%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#5C6F9E]">
            {t('distributors.eyebrow')}
          </p>
          <h1 className="mt-5 max-w-5xl text-5xl font-bold tracking-tight text-[#002F63] md:text-6xl lg:text-7xl">
            {t('distributors.title')}
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-[#5C6F9E] md:text-xl md:leading-9">
            {t('distributors.description')}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            {distributors.map((country) => (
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

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <aside className="mb-10 rounded-2xl border border-[#5C6F9E]/20 bg-[#002F63] p-8 text-[#FFFFFF] shadow-[0_20px_60px_#002F6320] md:flex md:items-center md:justify-between md:gap-10 md:p-10">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FFFFFF]/75">
              {t('distributors.export.eyebrow')}
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              {t('distributors.export.title')}
            </h2>
            <p className="mt-4 text-base leading-7 text-[#FFFFFF]/82 md:text-lg md:leading-8">
              {t('distributors.export.description')}
            </p>
          </div>
          <a
            href="/comercio-exterior"
            className="mt-7 inline-flex shrink-0 rounded-full bg-[#FFFFFF] px-7 py-4 text-sm font-bold text-[#003F7D] shadow-lg shadow-[#002F63]/20 transition duration-300 hover:-translate-y-0.5 hover:bg-[#F4F7FB] md:mt-0"
          >
            {t('distributors.export.cta')}
          </a>
        </aside>

        <div className="grid gap-8">
          {distributors.map((country) => (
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
