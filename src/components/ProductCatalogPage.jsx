import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getProductForm, productForms } from '../data/productForms'
import { normalizeText } from '../utils'
import PageHeader from './PageHeader'
import ProductCard from './ProductCard'
import ProductLineIcon from './ProductLineIcon'

const paramNames = { query: 'q', form: 'forma' }

// Filters live in the address, so they survive opening a product and going back.
function readFilters(categories) {
  const params = new URLSearchParams(window.location.search)
  const hash = window.location.hash.slice(1)
  const line = categories.some((category) => category.id === hash) ? hash : ''
  const form = params.get(paramNames.form)

  return {
    query: params.get(paramNames.query) ?? '',
    // The form filter only applies when looking at all lines.
    form: !line && productForms.includes(form) ? form : '',
    line,
  }
}

function writeFilters({ query, form, line }) {
  const params = new URLSearchParams(window.location.search)

  for (const [name, value] of [[paramNames.query, query.trim()], [paramNames.form, form]]) {
    if (value) params.set(name, value)
    else params.delete(name)
  }

  const search = params.toString()
  window.history.replaceState(null, '', `${window.location.pathname}${search ? `?${search}` : ''}${line ? `#${line}` : ''}`)
}

function toWords(value) {
  return normalizeText(value).split(/[^\p{L}\p{N}]+/u).filter(Boolean)
}

function getSearchWords(product, category) {
  const details = product.details
    .filter((detail) => !/^(posologia|dosage)/.test(normalizeText(detail.label)))
    .map((detail) => detail.value)

  return toWords(
    [product.name, product.focus, product.category, product.description, product.format, category.title, ...details].join(' '),
  )
}

function FilterButton({ isActive, onClick, children }) {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onClick}
      className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 font-semibold transition-colors ${
        isActive
          ? 'border-[#003F7D] bg-[#003F7D] text-white'
          : 'border-[#5C6F9E]/35 bg-white text-[#003F7D] hover:border-[#003F7D]'
      }`}
    >
      {children}
    </button>
  )
}

function ProductCatalogPage() {
  const { t } = useTranslation()
  const products = t('products.items', { returnObjects: true })
  const categories = t('products.categories', { returnObjects: true })
  const [filters, setFilters] = useState(() => readFilters(categories))
  const { query, form, line } = filters

  const updateFilters = (changes) => {
    const next = { ...filters, ...changes }
    setFilters(next)
    writeFilters(next)
  }

  // Footer links point to a line of this same page, which only changes the hash.
  useEffect(() => {
    const syncFromAddress = () => {
      setFilters(readFilters(categories))
      window.scrollTo({ top: 0 })
    }

    window.addEventListener('hashchange', syncFromAddress)
    return () => window.removeEventListener('hashchange', syncFromAddress)
  }, [categories])

  const catalog = useMemo(
    () =>
      categories.map((category) => ({
        category,
        entries: category.productSlugs
          .map((slug) => products.find((product) => product.slug === slug))
          .filter(Boolean)
          .map((product) => ({ product, words: getSearchWords(product, category) })),
      })),
    [categories, products],
  )

  const terms = toWords(query)
  const groups = catalog
    .filter(({ category }) => !line || category.id === line)
    .map(({ category, entries }) => ({
      category,
      products: entries
        .filter(({ product }) => !form || getProductForm(product.slug) === form)
        .filter(({ words }) => terms.every((term) => words.some((word) => word.startsWith(term))))
        .map(({ product }) => product),
    }))
    .filter((group) => group.products.length > 0)

  const total = groups.reduce((sum, group) => sum + group.products.length, 0)
  const hasFilters = Boolean(query || form || line)
  const clearFilters = () => updateFilters({ query: '', form: '', line: '' })

  return (
    <main className="bg-white">
      <PageHeader title={t('products.catalogTitle')} description={t('products.catalogDescription')} showEye />

      <section className="border-b border-[#5C6F9E]/25">
        <div className="mx-auto max-w-7xl px-6 pb-8 pt-8 md:pt-10 lg:px-8">
          <div role="search" className="grid gap-4 sm:grid-cols-[1fr_16rem]">
            <label className="grid gap-1.5 font-semibold">
              {t('products.filters.search')}
              <input
                type="search"
                value={query}
                onChange={(event) => updateFilters({ query: event.target.value })}
                placeholder={t('products.filters.placeholder')}
                className="h-12 w-full rounded-xl border border-[#5C6F9E]/50 bg-white px-4 text-lg font-normal placeholder:text-[#5C6F9E]"
              />
            </label>
            <label className="grid gap-1.5 font-semibold">
              {t('products.filters.form')}
              <select
                value={form}
                onChange={(event) => updateFilters({ form: event.target.value, line: '' })}
                className="h-12 w-full rounded-xl border border-[#5C6F9E]/50 bg-white px-3 text-lg font-normal"
              >
                <option value="">{t('products.filters.allForms')}</option>
                {productForms.map((item) => (
                  <option key={item} value={item}>{t(`products.filters.forms.${item}`)}</option>
                ))}
              </select>
            </label>
          </div>

          <div
            role="group"
            aria-label={t('products.filters.line')}
            className="-mx-6 mt-5 flex gap-2 overflow-x-auto px-6 py-1 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:px-0"
          >
            <FilterButton isActive={!line} onClick={() => updateFilters({ line: '' })}>
              {t('products.filters.all')}
            </FilterButton>
            {categories.map((category) => (
              <FilterButton
                key={category.id}
                isActive={line === category.id}
                onClick={() => updateFilters({ line: line === category.id ? '' : category.id, form: '' })}
              >
                {category.navLabel}
              </FilterButton>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 pb-20 pt-6 lg:px-8">
        <div className="flex min-h-11 items-center justify-between gap-4">
          <p role="status" className="font-semibold text-[#5C6F9E]">{t('products.filters.results', { count: total })}</p>
          {hasFilters && total > 0 && (
            <button type="button" onClick={clearFilters} className="min-h-11 font-bold text-[#003F7D] underline underline-offset-4">
              {t('products.filters.clear')}
            </button>
          )}
        </div>

        {groups.map(({ category, products: groupProducts }) => (
          <section key={category.id} className="border-t border-[#5C6F9E]/25 py-10 first-of-type:mt-4 lg:py-14">
            <div className="flex items-center gap-4 md:gap-6">
              <ProductLineIcon name={category.icon} className="h-10 w-10 shrink-0 self-start text-[#003F7D] md:h-16 md:w-16 md:self-center" />
              <div>
                <h2 className="text-3xl font-bold leading-tight tracking-tight md:text-4xl">{category.title}</h2>
                <p className="mt-2 max-w-2xl text-lg leading-7 text-[#5C6F9E]">{category.description}</p>
              </div>
            </div>
            <ul className="mt-6 grid gap-x-6 gap-y-2 sm:grid-cols-2 sm:gap-y-10 md:mt-8 lg:grid-cols-3 xl:grid-cols-4">
              {groupProducts.map((product) => (
                <li key={product.slug}>
                  <ProductCard product={product} />
                </li>
              ))}
            </ul>
          </section>
        ))}

        {total === 0 && (
          <div className="py-14">
            <h2 className="text-2xl font-bold">{t('products.filters.emptyTitle')}</h2>
            <p className="mt-3 max-w-xl text-lg leading-8 text-[#5C6F9E]">{t('products.filters.emptyDescription')}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={clearFilters} className="min-h-12 rounded-full bg-[#003F7D] px-6 font-bold text-white transition-colors hover:bg-[#002F63]">
                {t('products.filters.clear')}
              </button>
              <a href="/#contacto" className="inline-flex min-h-12 items-center rounded-full border border-[#5C6F9E]/50 bg-white px-6 font-bold text-[#003F7D] transition-colors hover:border-[#003F7D]">
                {t('products.filters.ask')}
              </a>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}

export default ProductCatalogPage
