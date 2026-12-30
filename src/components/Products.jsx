import { useTranslation } from 'react-i18next'
import ProductLineIcon from './ProductLineIcon'
import RowArrow from './RowArrow'

function Products() {
  const { t } = useTranslation()
  const categories = t('products.categories', { returnObjects: true })

  return (
    <section id="productos" className="bg-[#002F63] py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[2fr_3fr] lg:gap-20 lg:px-8">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="text-balance text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-4xl xl:text-5xl">
            {t('products.homeTitle')}
          </h2>
          <a
            href="/productos"
            className="btn btn-white mt-8"
          >
            {t('products.viewAll')}
          </a>
        </div>

        <ul className="border-b border-white/20">
          {categories.map((category) => (
            <li key={category.id} className="border-t border-white/20">
              <a href={category.href} className="group flex items-center gap-6 py-6 text-white md:py-7">
                <div className="min-w-0 flex-1">
                  <h3 className="text-2xl font-bold leading-tight text-white max-[21.25rem]:text-xl md:text-3xl">{category.title}</h3>
                  <p className="mt-2 text-balance leading-7 text-[#D5DFF2]">{category.description}</p>
                </div>
                <div className="shrink-0 text-center sm:w-24">
                  <ProductLineIcon name={category.icon} className="mx-auto h-12 w-12 text-white md:h-14 md:w-14" />
                  <span className="mt-2 hidden text-[#D5DFF2] sm:block">
                    {t('products.filters.results', { count: category.productSlugs.length })}
                  </span>
                </div>
                <RowArrow />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Products
