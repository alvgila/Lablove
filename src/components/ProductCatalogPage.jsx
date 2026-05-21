import { useTranslation } from 'react-i18next'
import CategoryIcon from './CategoryIcon'
import ProductCard from './ProductCard'

function getProductsBySlug(products, slugs) {
  return slugs.map((slug) => products.find((product) => product.slug === slug)).filter(Boolean)
}

function ProductCategorySection({ category, products, labels }) {
  return (
    <section id={category.id} className="scroll-mt-32 border-t border-[#5C6F9E]/20 py-20 first:border-t-0 first:pt-0 md:py-24">
      <div className="flex max-w-4xl gap-5">
        <div className="shrink-0">
          <CategoryIcon type={category.icon} size="sm" />
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#5C6F9E]">{category.title}</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight text-[#002F63] md:text-5xl">
            {category.catalogTitle}
          </h2>
          <p className="mt-5 text-lg leading-8 text-[#5C6F9E]">{category.description}</p>
        </div>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={`${category.id}-${product.slug}`} product={product} labels={labels} />
        ))}
      </div>
    </section>
  )
}

function ProductCatalogPage() {
  const { t } = useTranslation()
  const products = t('products.items', { returnObjects: true })
  const categories = t('products.categories', { returnObjects: true })
  const labels = {
    cta: t('products.cta'),
    imagePlaceholder: t('products.imagePlaceholder'),
    speciesLabel: t('products.speciesLabel'),
    animalGroups: t('products.animalGroups', { returnObjects: true }),
  }

  return (
    <main className="bg-[#F4F7FB]">
      <section className="relative overflow-hidden bg-[#FFFFFF]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_14%_18%,#5C6F9E24,transparent_32%),linear-gradient(135deg,#FFFFFF_0%,#F4F7FB_62%,#FFFFFF_100%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#5C6F9E]">
            {t('products.catalogEyebrow')}
          </p>
          <h1 className="mt-5 max-w-5xl text-5xl font-bold tracking-tight text-[#002F63] md:text-6xl lg:text-7xl">
            {t('products.catalogTitle')}
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-[#5C6F9E] md:text-xl md:leading-9">
            {t('products.catalogDescription')}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            {categories.map((category) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#5C6F9E]/25 bg-[#FFFFFF] px-3 py-2 text-sm font-bold text-[#003F7D] shadow-sm shadow-[#002F63]/5 transition duration-300 hover:-translate-y-0.5 hover:border-[#003F7D] hover:shadow-md"
              >
                <CategoryIcon type={category.icon} size="2xs" />
                <span>{category.navLabel || category.title}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        {categories.map((category) => (
          <ProductCategorySection
            key={category.id}
            category={category}
            products={getProductsBySlug(products, category.productSlugs)}
            labels={labels}
          />
        ))}
      </div>
    </main>
  )
}

export default ProductCatalogPage
