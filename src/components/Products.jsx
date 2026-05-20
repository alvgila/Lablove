import { useTranslation } from 'react-i18next'
import CategoryIcon from './CategoryIcon'

function Products() {
  const { t } = useTranslation()
  const categories = t('products.categories', { returnObjects: true })

  return (
    <section id="productos" className="border-t border-[#5C6F9E]/20 bg-[#F4F7FB] py-28 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-4xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#5C6F9E]">{t('products.eyebrow')}</p>
            <h2 className="mt-5 text-4xl font-bold tracking-tight text-[#002F63] md:text-5xl lg:text-6xl">
              {t('products.homeTitle')}
            </h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[#5C6F9E] md:text-xl md:leading-9">
              {t('products.homeDescription')}
            </p>
          </div>
          <a
            href="/productos"
            className="inline-flex w-fit items-center rounded-full bg-[#003F7D] px-6 py-3 text-sm font-bold text-[#FFFFFF] shadow-lg shadow-[#003F7D]/20 transition duration-300 hover:-translate-y-0.5 hover:bg-[#002F63] hover:shadow-xl hover:shadow-[#003F7D]/25"
          >
            {t('products.viewAll')}
            <span className="ml-3" aria-hidden="true">→</span>
          </a>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => (
            <a
              key={category.id}
              href={category.href}
              className="group flex min-h-[220px] flex-col rounded-xl border border-[#5C6F9E]/18 bg-[#FFFFFF] p-6 shadow-[0_14px_36px_#002F630F] transition duration-300 hover:-translate-y-1.5 hover:border-[#003F7D]/35 hover:shadow-[0_24px_64px_#002F6320]"
            >
              <div className="flex items-center gap-4">
                <div className="shrink-0 transition duration-300 group-hover:scale-105">
                  <CategoryIcon type={category.icon} size="xs" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xl font-bold leading-6 text-[#002F63]">{category.title}</h3>
                </div>
              </div>
              <p className="mt-5 text-base leading-7 text-[#5C6F9E]">{category.description}</p>
              <span className="mt-auto inline-flex w-fit items-center rounded-full px-0 pt-6 text-sm font-bold text-[#003F7D] transition duration-300 group-hover:text-[#002F63]">
                {t('products.categoryCta')}
                <span className="ml-2 transition duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Products
