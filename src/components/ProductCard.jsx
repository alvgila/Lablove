import { productImages } from '../data/productImages'

function ProductCard({ product, labels }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-[#5C6F9E]/20 bg-[#FFFFFF] shadow-[0_18px_50px_#002F6314] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_70px_#002F6324]">
      <a href={`/productos/${product.slug}`} className="grid aspect-[4/3] place-items-center border-b border-[#5C6F9E]/20 bg-[#F4F7FB] p-6">
        {productImages[product.slug] ? (
          <img
            src={productImages[product.slug]}
            alt={product.imageAlt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="grid h-full w-full place-items-center rounded-xl border border-dashed border-[#5C6F9E]/35 bg-[#FFFFFF]/70">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5C6F9E]">
                {labels.imagePlaceholder}
              </p>
              <p className="mt-2 text-3xl font-bold text-[#003F7D]">{product.shortName}</p>
            </div>
          </div>
        )}
      </a>

      <div className="p-7">
        <div className="mb-5 flex flex-wrap gap-2">
          <span className="rounded-full border border-[#5C6F9E]/25 bg-[#F4F7FB] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#003F7D]">
            {product.category}
          </span>
        </div>
        <h3 className="text-2xl font-bold text-[#002F63]">
          <a href={`/productos/${product.slug}`} className="transition duration-300 hover:text-[#003F7D]">
            {product.name}
          </a>
        </h3>
        <p className="mt-4 leading-7 text-[#5C6F9E]">{product.description}</p>

        <div className="mt-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5C6F9E]">
            {labels.speciesLabel}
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

        <a href={`/productos/${product.slug}`} className="mt-8 inline-flex text-sm font-bold text-[#003F7D] transition duration-300 hover:text-[#002F63]">
          {labels.cta}
        </a>
      </div>
    </article>
  )
}

export default ProductCard
