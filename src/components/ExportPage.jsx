import { useTranslation } from 'react-i18next'
import worldRoutes from '../assets/world-routes.svg'
import Contact from './Contact'
import PageHeader from './PageHeader'

function ExportPage() {
  const { t } = useTranslation()
  const totals = {
    products: t('products.items', { returnObjects: true }).length,
    lines: t('products.categories', { returnObjects: true }).length,
  }
  const reasons = t('export.reasons.items', { returnObjects: true, ...totals })

  return (
    <main className="bg-white">
      <PageHeader
        title={t('export.title')}
        description={t('export.description')}
        picture={
          <img
            src={worldRoutes}
            alt={t('export.pictureAlt')}
            width="684"
            height="364"
            className="mx-auto w-full max-w-2xl pb-14 lg:max-w-none lg:pb-24"
          />
        }
      >
        <div className="mt-8 flex flex-wrap gap-3 lg:mt-10 lg:text-lg">
          <a href="#contacto" className="btn btn-white">
            {t('export.primaryCta')}
          </a>
          <a href="/productos" className="btn btn-white btn-soft">
            {t('export.catalogCta')}
          </a>
        </div>
      </PageHeader>

      <section>
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:py-28 lg:grid-cols-[2fr_3fr] lg:gap-20 lg:px-8">
          <div>
            <h2 className="text-balance text-4xl font-bold tracking-tight md:text-5xl lg:text-4xl xl:text-5xl">{t('export.reasons.title')}</h2>
            <p className="mt-6 text-balance text-lg leading-8 text-[#5C6F9E]">{t('export.reasons.description')}</p>
          </div>
          <ul className="self-start border-b border-[#5C6F9E]/25">
            {reasons.map((item) => (
              <li key={item.title} className="border-t border-[#5C6F9E]/25 py-6 md:py-7">
                <h3 className="text-2xl font-bold leading-tight md:text-3xl">{item.title}</h3>
                <p className="mt-2 text-balance text-lg leading-7 text-[#5C6F9E]">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Contact isExport />
    </main>
  )
}

export default ExportPage
