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
          </div>
          <a
            href="/productos"
            className="inline-flex w-fit items-center rounded-lg border border-[#5C6F9E]/25 bg-[#FFFFFF] px-5 py-3 text-sm font-bold text-[#003F7D] shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#003F7D]"
          >
            {t('products.viewAll')}
            <span className="ml-3" aria-hidden="true">→</span>
          </a>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {categories.map((category) => (
            <a
              key={category.id}
              href={category.href}
              className="group flex min-h-[260px] flex-col rounded-xl border border-[#5C6F9E]/18 bg-[#FFFFFF] p-4 shadow-[0_14px_36px_#002F630F] transition duration-300 hover:-translate-y-1 hover:border-[#5C6F9E]/30 hover:shadow-[0_20px_50px_#002F6318]"
            >
              <div className="flex items-center gap-4 xl:block">
                <div className="shrink-0 transition duration-300 group-hover:scale-105">
                  <CategoryIcon type={category.icon} size="xs" />
                </div>
                <div className="min-w-0 xl:mt-4">
                  <h3 className="text-base font-bold leading-5 text-[#002F63]">{category.title}</h3>
                </div>
              </div>
              <p className="mt-5 text-sm leading-6 text-[#5C6F9E]">{category.description}</p>
              <span className="mt-auto inline-flex pt-6 text-sm font-bold text-[#003F7D] transition duration-300 group-hover:text-[#002F63]">
                {t('products.categoryCta')}
                <span className="ml-2" aria-hidden="true">→</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Products
