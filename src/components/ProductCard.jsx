import { productImages } from '../data/productImages'

function ProductCard({ product, headingLevel: Heading = 'h3' }) {
  return (
    <a
      href={`/productos/${product.slug}`}
      className="group grid h-full grid-cols-[7rem_1fr] items-center overflow-hidden rounded-2xl border border-[#5C6F9E]/20 bg-white transition-colors hover:border-[#003F7D] sm:grid-cols-1 sm:grid-rows-[auto_1fr] sm:items-stretch"
    >
      <div className="grid h-full place-items-center overflow-hidden bg-[#EAEFF8] sm:aspect-[4/3] sm:h-auto">
        <img
          src={productImages[product.slug]}
          alt=""
          width="800"
          height="600"
          loading="lazy"
          decoding="async"
          className="h-28 w-full scale-105 object-cover transition-transform duration-300 group-hover:scale-110 sm:h-full sm:scale-110 sm:object-contain sm:group-hover:scale-[1.16]"
        />
      </div>
      <div className="px-4 py-3 sm:p-5">
        <Heading className="text-lg font-bold leading-snug text-[#002F63] group-hover:underline sm:text-xl">
          {product.name}
        </Heading>
        <p className="mt-1 leading-snug text-[#002F63]">{product.focus}</p>
        <p className="mt-1.5 text-sm text-[#5C6F9E]">{product.format}</p>
      </div>
    </a>
  )
}

export default ProductCard
