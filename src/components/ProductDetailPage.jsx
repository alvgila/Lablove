import { useTranslation } from 'react-i18next'
import { productImages } from '../data/productImages'

function normalizeText(value) {
  return value.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}

function findDetail(product, target) {
  return product.details?.find((detail) => normalizeText(detail.label).includes(normalizeText(target)))
}

function findAnyDetail(product, targets) {
  return targets.map((target) => findDetail(product, target)).find(Boolean)
}

const smallAnimalSpecies = new Set(['Caninos', 'Felinos', 'Canines', 'Felines'])
const largeAnimalSpecies = new Set(['Equinos', 'Bovinos', 'Equines', 'Bovines'])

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
      <p className="text-sm font-bold text-[#002F63]">{labels.ciclocellVariantsTitle}</p>
      <div className="mt-3 overflow-hidden rounded-xl border border-[#5C6F9E]/20">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-[#F4F7FB] text-[#002F63]">
            <tr>
              <th className="px-4 py-3 font-bold">{labels.variantConcentration}</th>
              <th className="px-4 py-3 font-bold">{labels.variantBottle1}</th>
              <th className="px-4 py-3 font-bold">{labels.variantBottle2}</th>
              <th className="px-4 py-3 font-bold">{labels.variantPack}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#5C6F9E]/15 bg-[#FFFFFF]">
            {variants.map((variant) => (
              <tr key={variant.concentration}>
                <td className="px-4 py-4 font-bold text-[#003F7D]">{variant.concentration}</td>
                <td className="px-4 py-4 text-[#5C6F9E]">{variant.bottle1}</td>
                <td className="px-4 py-4 text-[#5C6F9E]">{variant.bottle2}</td>
                <td className="px-4 py-4 text-[#5C6F9E]">{labels.variantPackValue}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function SheetField({ label, children }) {
  return (
    <div className="border-b border-[#5C6F9E]/15 py-5 last:border-b-0">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#5C6F9E]">{label}</p>
      <div className="mt-2 text-sm font-semibold leading-6 text-[#002F63]">{children}</div>
    </div>
  )
}

function SheetTextBlock({ detail }) {
  return (
    <section className="border-t border-[#5C6F9E]/15 pt-7">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5C6F9E]">{detail.label}</p>
      <p className="mt-3 leading-7 text-[#002F63]">{detail.value}</p>
    </section>
  )
}

function SheetFormula({ product, formula, formulaRows, labels }) {
  const hasFormulaTable = formulaRows.length > 0 && formulaRows.some((row) => row.detail)

  return (
    <section>
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5C6F9E]">{labels.formula}</p>
      {hasFormulaTable ? (
        <div className="mt-4 overflow-hidden rounded-xl border border-[#5C6F9E]/20">
          <table className="w-full border-collapse text-left text-sm">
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
        <p className="mt-3 leading-7 text-[#002F63]">{formula?.value || labels.noFormula}</p>
      )}
      <VariantTable variants={product.variants} labels={labels} />
    </section>
  )
}

function ProductSheetPrototype({
  product,
  labels,
  metaLabels,
  formula,
  indications,
  dosage,
  formulaRows,
  remainingDetails,
  animalGroups,
}) {
  return (
    <main className="bg-[#F4F7FB]">
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20 lg:px-8">
        <a href="/productos" className="text-sm font-bold text-[#003F7D] transition duration-300 hover:text-[#002F63]">
          {labels.backToCatalog}
        </a>

        <article className="mt-8 overflow-hidden rounded-2xl border border-[#5C6F9E]/20 bg-[#FFFFFF] shadow-[0_24px_80px_#002F6314]">
          <header className="grid gap-8 border-b border-[#5C6F9E]/15 p-6 md:p-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#5C6F9E]">
                {labels.technicalSheet}
              </p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#002F63] md:text-5xl">
                {product.name}
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-[#5C6F9E]">
                {product.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-lg border border-[#5C6F9E]/25 bg-[#F4F7FB] px-3 py-1.5 text-sm font-bold text-[#003F7D]">
                  {product.focus}
                </span>
                <span className="rounded-lg border border-[#5C6F9E]/25 bg-[#F4F7FB] px-3 py-1.5 text-sm font-bold text-[#003F7D]">
                  {product.format}
                </span>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              {productImages[product.slug] ? (
                <img
                  src={productImages[product.slug]}
                  alt={product.imageAlt}
                  className="max-h-72 w-full max-w-[300px] object-contain"
                />
              ) : (
                <div className="grid h-56 w-full max-w-[280px] place-items-center rounded-xl bg-[#F4F7FB]">
                  <p className="text-4xl font-bold text-[#003F7D]">{product.shortName}</p>
                </div>
              )}
            </div>
          </header>

          <div className="grid lg:grid-cols-[0.36fr_0.64fr]">
            <aside className="border-b border-[#5C6F9E]/15 bg-[#F4F7FB]/70 p-6 md:p-8 lg:border-b-0 lg:border-r">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5C6F9E]">
                {labels.summaryTitle}
              </p>
              <div className="mt-3">
                <SheetField label={metaLabels.focus}>{product.focus}</SheetField>
                <SheetField label={metaLabels.format}>{product.format}</SheetField>
                <SheetField label={metaLabels.presentation}>{product.presentation}</SheetField>
                <SheetField label={labels.species}>
                  <div className="flex flex-wrap gap-2">
                    {animalGroups.map((group) => (
                      <span
                        key={group}
                        className="rounded-full border border-[#5C6F9E]/25 bg-[#FFFFFF] px-3 py-1 text-xs font-bold text-[#003F7D]"
                      >
                        {group}
                      </span>
                    ))}
                  </div>
                </SheetField>
              </div>
            </aside>

            <div className="grid gap-7 p-6 md:p-8">
              <SheetFormula product={product} formula={formula} formulaRows={formulaRows} labels={labels} />
              {indications && <SheetTextBlock detail={indications} />}
              {dosage && <SheetTextBlock detail={dosage} />}
              {remainingDetails.map((detail) => (
                <SheetTextBlock key={detail.label} detail={detail} />
              ))}
            </div>
          </div>
        </article>
      </section>
    </main>
  )
}

function ProductDetailPage({ slug }) {
  const { t } = useTranslation()
  const products = t('products.items', { returnObjects: true })
  const product = products.find((item) => item.slug === slug)
  const labels = t('products.detailPage', { returnObjects: true })
  const metaLabels = t('products.metaLabels', { returnObjects: true })
  const animalGroupLabels = t('products.animalGroups', { returnObjects: true })

  if (!product) {
    return (
      <main className="bg-[#F4F7FB]">
        <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <a href="/productos" className="text-sm font-bold text-[#003F7D]">
            {labels.backToCatalog}
          </a>
          <h1 className="mt-8 text-4xl font-bold text-[#002F63]">{labels.notFoundTitle}</h1>
          <p className="mt-4 text-lg text-[#5C6F9E]">{labels.notFoundDescription}</p>
        </section>
      </main>
    )
  }

  const formula = findDetail(product, 'fórmula') || findDetail(product, 'formula')
  const indications = findAnyDetail(product, ['indicaciones', 'indications'])
  const dosage = findAnyDetail(product, ['posología', 'dosage'])
  const formulaRows = getFormulaRows(formula?.value)
  const animalGroups = getAnimalGroups(product.species, animalGroupLabels)
  const remainingDetails =
    product.details?.filter((detail) => {
      const label = normalizeText(detail.label)
      return (
        detail.label !== formula?.label &&
        detail.label !== indications?.label &&
        detail.label !== dosage?.label &&
        !label.includes('descripcion') &&
        !label.includes('description')
      )
    }) || []

  return (
    <ProductSheetPrototype
      product={product}
      labels={labels}
      metaLabels={metaLabels}
      formula={formula}
      indications={indications}
      dosage={dosage}
      formulaRows={formulaRows}
      remainingDetails={remainingDetails}
      animalGroups={animalGroups}
    />
  )
}

export default ProductDetailPage
