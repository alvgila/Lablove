import { useTranslation } from 'react-i18next'

const exportEmailHref = 'mailto:comex@lablove.com.ar'

function ExportPage() {
  const { t } = useTranslation()
  const highlights = t('export.highlights.items', { returnObjects: true })
  const contacts = t('export.contactBox.items', { returnObjects: true })

  return (
    <main className="bg-[#F4F7FB]">
      <section className="relative overflow-hidden bg-[#FFFFFF]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_14%_18%,#5C6F9E24,transparent_32%),linear-gradient(135deg,#FFFFFF_0%,#F4F7FB_58%,#FFFFFF_100%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-24 md:py-32 lg:grid-cols-[1fr_0.78fr] lg:items-center lg:px-8">
          <div>
            <p className="inline-flex rounded-full border border-[#5C6F9E]/25 bg-[#FFFFFF]/90 px-4 py-2 text-sm font-bold uppercase tracking-[0.18em] text-[#5C6F9E] shadow-sm">
              {t('export.eyebrow')}
            </p>
            <h1 className="mt-5 max-w-5xl text-5xl font-bold tracking-tight text-[#002F63] md:text-6xl lg:text-7xl">
              {t('export.title')}
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-[#5C6F9E] md:text-xl md:leading-9">
              {t('export.description')}
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href={exportEmailHref}
                className="inline-flex justify-center rounded-full bg-[#003F7D] px-8 py-4 text-sm font-bold text-[#FFFFFF] shadow-xl shadow-[#003F7D]/25 transition duration-300 hover:-translate-y-0.5 hover:bg-[#002F63]"
              >
                {t('export.primaryCta')}
              </a>
              <a
                href="/distribuidores"
                className="inline-flex justify-center rounded-full border border-[#5C6F9E]/40 bg-[#FFFFFF] px-8 py-4 text-sm font-bold text-[#003F7D] shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#003F7D]"
              >
                {t('export.secondaryCta')}
              </a>
            </div>
          </div>

          <div className="relative rounded-2xl border border-[#002F63]/10 bg-[#002F63] p-7 text-[#FFFFFF] shadow-[0_28px_80px_#002F6328] md:p-9">
            <div className="absolute right-6 top-6 h-16 w-16 rounded-full border border-[#FFFFFF]/15" />
            <div className="absolute right-12 top-12 h-10 w-10 rounded-full border border-[#FFFFFF]/10" />
            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FFFFFF]/70">
                {t('export.contactBox.eyebrow')}
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
                {t('export.contactBox.title')}
              </h2>
              <p className="mt-4 text-base leading-7 text-[#FFFFFF]/78">
                {t('export.contactBox.description')}
              </p>
            </div>
            <div className="relative mt-7 grid gap-3">
              {contacts.map((item) => (
                <div key={item} className="flex gap-3 rounded-xl border border-[#FFFFFF]/14 bg-[#FFFFFF]/10 p-4 text-base font-semibold leading-7 text-[#FFFFFF] backdrop-blur">
                  <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#FFFFFF]" />
                  {item}
                </div>
              ))}
            </div>
            <a
              href={exportEmailHref}
              className="relative mt-7 inline-flex rounded-full bg-[#FFFFFF] px-6 py-3 text-sm font-bold text-[#003F7D] shadow-lg shadow-[#002F63]/20 transition duration-300 hover:-translate-y-0.5 hover:bg-[#F4F7FB]"
            >
              {t('export.contactBox.cta')}
            </a>
          </div>
        </div>
      </section>

      <section className="border-t border-[#5C6F9E]/20 bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#5C6F9E]">
                {t('export.approach.eyebrow')}
              </p>
              <h2 className="mt-5 text-4xl font-bold tracking-tight text-[#002F63] md:text-5xl">
                {t('export.approach.title')}
              </h2>
              <p className="mt-6 text-lg leading-8 text-[#5C6F9E]">
                {t('export.approach.description')}
              </p>
            </div>
            <div className="rounded-2xl border border-[#5C6F9E]/20 bg-[#F4F7FB] p-8 shadow-[0_14px_36px_#002F630F]">
              <p className="text-2xl font-bold leading-9 text-[#002F63]">
                {t('export.approach.quote')}
              </p>
              <a
                href={exportEmailHref}
                className="mt-7 inline-flex rounded-full bg-[#003F7D] px-7 py-4 text-sm font-bold text-[#FFFFFF] shadow-lg shadow-[#003F7D]/20 transition duration-300 hover:-translate-y-0.5 hover:bg-[#002F63]"
              >
                {t('export.approach.cta')}
              </a>
            </div>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {highlights.map((item) => (
              <article key={item.title} className="rounded-xl border border-[#5C6F9E]/20 bg-[#FFFFFF] p-6 shadow-[0_14px_36px_#002F630F] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_#002F6318]">
                <h3 className="text-xl font-bold text-[#002F63]">{item.title}</h3>
                <p className="mt-3 text-base leading-7 text-[#5C6F9E]">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default ExportPage
