import { useTranslation } from 'react-i18next'
import { productImages } from '../data/productImages'

function normalizeText(value) {
  return value.toLocaleLowerCase()
}

function findDetail(product, target) {
  return product.details?.find((detail) => normalizeText(detail.label).includes(target))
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

function ProductDetailBlock({ detail }) {
  return (
    <section className="rounded-2xl border border-[#5C6F9E]/20 bg-[#FFFFFF] p-6 shadow-[0_18px_50px_#002F6310]">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5C6F9E]">{detail.label}</p>
      <p className="mt-3 leading-7 text-[#002F63]">{detail.value}</p>
    </section>
  )
}

function ProductDetailPage({ slug }) {
  const { t } = useTranslation()
  const products = t('products.items', { returnObjects: true })
  const product = products.find((item) => item.slug === slug)
  const labels = t('products.detailPage', { returnObjects: true })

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
  const formulaRows = getFormulaRows(formula?.value)
  const remainingDetails =
    product.details?.filter((detail) => detail.label !== formula?.label && !normalizeText(detail.label).includes('descripción') && !normalizeText(detail.label).includes('description')) || []

  return (
    <main className="bg-[#F4F7FB]">
      <section className="relative overflow-hidden bg-[#FFFFFF]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,#5C6F9E24,transparent_34%),linear-gradient(135deg,#FFFFFF_0%,#F4F7FB_68%,#FFFFFF_100%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 md:py-28 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:px-8">
          <div>
            <a href="/productos" className="text-sm font-bold text-[#003F7D] transition duration-300 hover:text-[#002F63]">
              {labels.backToCatalog}
            </a>
            <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-[#5C6F9E]">
              {labels.eyebrow}
            </p>
            <h1 className="mt-5 text-5xl font-bold tracking-tight text-[#002F63] md:text-6xl">
              {product.name}
            </h1>
            <p className="mt-4 text-lg font-bold text-[#003F7D]">{product.category}</p>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5C6F9E] md:text-xl md:leading-9">
              {product.description}
            </p>

            <div className="mt-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5C6F9E]">
                {labels.species}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.species.map((species) => (
                  <span
                    key={species}
                    className="rounded-full border border-[#5C6F9E]/25 bg-[#FFFFFF] px-3 py-1 text-xs font-bold text-[#003F7D]"
                  >
                    {species}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-[#5C6F9E]/20 bg-[#FFFFFF] p-6 shadow-[0_30px_90px_#002F631c]">
            {productImages[product.slug] ? (
              <img
                src={productImages[product.slug]}
                alt={product.imageAlt}
                className="aspect-[4/3] h-full w-full object-contain"
              />
            ) : (
              <div className="grid aspect-[4/3] place-items-center rounded-2xl bg-[#F4F7FB]">
                <p className="text-5xl font-bold text-[#003F7D]">{product.shortName}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <section className="rounded-2xl border border-[#5C6F9E]/20 bg-[#FFFFFF] p-6 shadow-[0_18px_50px_#002F6310]">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5C6F9E]">
              {labels.formula}
            </p>
            <div className="mt-5 overflow-hidden rounded-xl border border-[#5C6F9E]/20">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-[#003F7D] text-[#FFFFFF]">
                  <tr>
                    <th className="px-4 py-3 font-bold">{labels.component}</th>
                    <th className="px-4 py-3 font-bold">{labels.detail}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#5C6F9E]/15">
                  {formulaRows.map((row) => (
                    <tr key={`${row.component}-${row.detail}`}>
                      <td className="px-4 py-4 font-bold text-[#002F63]">{row.component}</td>
                      <td className="px-4 py-4 text-[#5C6F9E]">{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="space-y-5">
            {remainingDetails.map((detail) => (
              <ProductDetailBlock key={detail.label} detail={detail} />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default ProductDetailPage
