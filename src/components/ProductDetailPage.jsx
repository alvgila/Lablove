import { useTranslation } from 'react-i18next'
import { productImages } from '../data/productImages'
import { normalizeText } from '../utils'
import ProductCard from './ProductCard'

function findDetail(product, target) {
  return product.details?.find((detail) => normalizeText(detail.label).includes(normalizeText(target)))
}

function findAnyDetail(product, targets) {
  return targets.map((target) => findDetail(product, target)).find(Boolean)
}

const smallAnimalSpecies = new Set(['Caninos', 'Felinos', 'Canine', 'Feline'])
const largeAnimalSpecies = new Set(['Equinos', 'Bovinos', 'Equine', 'Bovine'])

function getAnimalGroups(species, labels) {
  const groups = []

  if (species.some((item) => smallAnimalSpecies.has(item))) {
    groups.push(labels.small)
  }

  if (species.some((item) => largeAnimalSpecies.has(item))) {
    groups.push(labels.large)
  }

  return groups
}

function getFormulaRows(value) {
  if (!value) return []

  const separator = value.includes(' - ') ? ' - ' : ', '

  return value
    .split(separator)
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => {
      const parts = item.split(/\s{2,}|:\s/)
      const amountMatch = item.match(/^(.+?)\s+(\d+(?:,\d+)?(?:\.\d+)?\s*(?:%|g|mg|mcg|ml|UI|U\.I\.)(?:.*)?)$/i)

      if (parts.length > 1) {
        return {
          component: parts[0].trim(),
          detail: parts.slice(1).join(' ').trim(),
        }
      }

      if (amountMatch) {
        return {
          component: amountMatch[1].trim(),
          detail: amountMatch[2].trim(),
        }
      }

      return {
        component: item,
        detail: '',
      }
    })
}

function VariantTable({ variants, labels }) {
  if (!variants?.length) return null

  return (
    <div className="mt-6">
      <p className="font-bold text-[#002F63]">{labels.ciclocellVariantsTitle}</p>
      <div className="mt-3 overflow-x-auto rounded-xl border border-[#5C6F9E]/20">
        <table className="w-full border-collapse text-left text-base">
          <thead className="bg-[#F4F7FB] text-[#002F63]">
            <tr>
              <th className="px-2.5 sm:px-4 py-3 font-bold">{labels.variantConcentration}</th>
              <th className="px-2.5 sm:px-4 py-3 font-bold">{labels.variantBottle1}</th>
              <th className="px-2.5 sm:px-4 py-3 font-bold">{labels.variantBottle2}</th>
              <th className="hidden px-4 py-3 font-bold sm:table-cell">{labels.variantPack}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#5C6F9E]/15 bg-[#FFFFFF]">
            {variants.map((variant) => (
              <tr key={variant.concentration}>
                <td className="px-2.5 sm:px-4 py-4 font-bold text-[#003F7D]">{variant.concentration}</td>
                <td className="px-2.5 sm:px-4 py-4 text-[#5C6F9E]">{variant.bottle1}</td>
                <td className="px-2.5 sm:px-4 py-4 text-[#5C6F9E]">{variant.bottle2}</td>
                <td className="hidden px-4 py-4 text-[#5C6F9E] sm:table-cell">{labels.variantPackValue}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function SheetSection({ title, children }) {
  return (
    <section className="grid gap-3 border-t border-[#5C6F9E]/20 py-8 lg:grid-cols-[14rem_1fr] lg:gap-10">
      <h2 className="text-xl font-bold">{title}</h2>
      <div className="max-w-3xl text-lg leading-8">{children}</div>
    </section>
  )
}

function SheetFormula({ product, formula, formulaRows, labels }) {
  const hasFormulaTable = formulaRows.length > 0 && formulaRows.some((row) => row.detail)

  return (
    <SheetSection title={labels.formula}>
      {hasFormulaTable ? (
        <div className="overflow-hidden rounded-xl border border-[#5C6F9E]/20">
          <table className="w-full border-collapse text-left text-base">
            <thead className="bg-[#F4F7FB] text-[#002F63]">
              <tr>
                <th className="px-4 py-3 font-bold">{labels.component}</th>
                <th className="px-4 py-3 font-bold">{labels.detail}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#5C6F9E]/15 bg-[#FFFFFF]">
              {formulaRows.map((row) => (
                <tr key={`${row.component}-${row.detail}`}>
                  <td className="px-4 py-4 font-bold text-[#002F63]">{row.component}</td>
                  <td className="px-4 py-4 text-[#5C6F9E]">{row.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>{formula?.value || labels.noFormula}</p>
      )}
      <VariantTable variants={product.variants} labels={labels} />
    </SheetSection>
  )
}

function ProductDetailPage({ slug }) {
  const { t } = useTranslation()
  const products = t('products.items', { returnObjects: true })
  const categories = t('products.categories', { returnObjects: true })
  const product = products.find((item) => item.slug === slug)
  const labels = t('products.detailPage', { returnObjects: true })
  const metaLabels = t('products.metaLabels', { returnObjects: true })
  const animalGroupLabels = t('products.animalGroups', { returnObjects: true })

  if (!product) {
    return (
      <main className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <h1 className="text-4xl font-bold">{labels.notFoundTitle}</h1>
        <p className="mt-4 text-lg text-[#5C6F9E]">{labels.notFoundDescription}</p>
        <a href="/productos" className="mt-8 inline-flex rounded-full bg-[#003F7D] px-7 py-3.5 font-bold text-white">
          {labels.backToCatalog}
        </a>
      </main>
    )
  }

  const category = categories.find((item) => item.productSlugs.includes(slug))
  const related = category.productSlugs
    .filter((item) => item !== slug)
    .map((item) => products.find((candidate) => candidate.slug === item))
    .slice(0, 4)
  const formula = findAnyDetail(product, ['formula'])
  const indications = findAnyDetail(product, ['indicaciones', 'indications'])
  const dosage = findAnyDetail(product, ['posologia', 'dosage'])
  const facts = [
    { label: metaLabels.focus, value: product.focus },
    { label: metaLabels.format, value: product.format },
    { label: metaLabels.presentation, value: product.presentation },
    { label: labels.species, value: getAnimalGroups(product.species, animalGroupLabels).join(', ') },
  ]

  return (
    <main className="bg-white">
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-6 lg:px-8 lg:pt-8">
        <nav className="flex flex-wrap items-center gap-x-2 font-semibold text-[#5C6F9E]" aria-label={labels.backToCatalog}>
          <a href="/productos" className="py-2 text-[#003F7D] hover:underline">{t('nav.products')}</a>
          <span aria-hidden="true">/</span>
          <a href={category.href} className="py-2 text-[#003F7D] hover:underline">{category.title}</a>
        </nav>

        <div className="mt-4 grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div className="overflow-hidden rounded-3xl bg-[#EAEFF8]">
            <img
              src={productImages[product.slug]}
              alt={product.imageAlt}
              width="800"
              height="600"
              className="aspect-[4/3] w-full scale-110 object-contain"
            />
          </div>

          <div>
            <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight md:text-5xl">{product.name}</h1>
            <p className="mt-4 text-lg leading-8 text-[#5C6F9E]">{product.description}</p>
            <dl className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-[#5C6F9E]">{fact.label}</dt>
                  <dd className="mt-0.5 font-semibold leading-snug">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <a
              href={`/?producto=${product.slug}#contacto`}
              className="mt-8 inline-flex min-h-12 items-center rounded-full bg-[#003F7D] px-7 font-bold text-white transition-colors hover:bg-[#002F63]"
            >
              {labels.askCta}
            </a>
          </div>
        </div>

        <div className="mt-12">
          {indications && <SheetSection title={indications.label}>{indications.value}</SheetSection>}
          {dosage && <SheetSection title={dosage.label}>{dosage.value}</SheetSection>}
          <SheetFormula product={product} formula={formula} formulaRows={getFormulaRows(formula?.value)} labels={labels} />
        </div>
      </div>

      {related.length > 0 && (
        <section className="border-t border-[#5C6F9E]/25">
          <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{labels.related}</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
              {related.map((item) => (
                <li key={item.slug}><ProductCard product={item} /></li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </main>
  )
}

export default ProductDetailPage
