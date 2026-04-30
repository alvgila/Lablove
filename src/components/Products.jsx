import { useTranslation } from 'react-i18next'

function Products() {
  const { t } = useTranslation()
  const products = t('products.items', { returnObjects: true })

  return (
    <section id="productos" className="border-t border-[#5C6F9E]/20 bg-[#F4F7FB] py-28 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#5C6F9E]">{t('products.eyebrow')}</p>
          <h2 className="mt-5 text-4xl font-bold tracking-tight text-[#002F63] md:text-5xl lg:text-6xl">
            {t('products.title')}
          </h2>
        </div>
        <div className="mt-16 grid gap-7 md:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.name}
              className="rounded-2xl border border-[#5C6F9E]/20 bg-[#FFFFFF] p-8 shadow-[0_18px_50px_#002F6314] transition duration-300 hover:-translate-y-1.5 hover:scale-[1.01] hover:shadow-[0_24px_70px_#002F6324]"
            >
              <div className="mb-8 h-1.5 w-16 rounded-full bg-[#003F7D]" />
              <h3 className="text-2xl font-bold text-[#002F63]">{product.name}</h3>
              <p className="mt-5 leading-7 text-[#5C6F9E]">{product.description}</p>
              <div className="mt-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5C6F9E]">
                  {t('products.speciesLabel')}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.species.map((species) => (
                    <span
                      key={species}
                      className="rounded-full border border-[#5C6F9E]/25 bg-[#F4F7FB] px-3 py-1 text-xs font-bold text-[#003F7D]"
                    >
                      {species}
                    </span>
                  ))}
                </div>
              </div>
              <a href="#contacto" className="mt-8 inline-flex text-sm font-bold text-[#003F7D] transition duration-300 hover:text-[#002F63]">
                {t('products.cta')}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Products
