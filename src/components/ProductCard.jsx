import { productImages } from '../data/productImages'

// The product stands on the white of the page, as in the wheel of the home page.
function ProductCard({ product, headingLevel: Heading = 'h3' }) {
  return (
    <a
      href={`/productos/${product.slug}`}
      className="group grid h-full grid-cols-[7rem_1fr] items-center gap-4 sm:grid-cols-1 sm:grid-rows-[auto_1fr] sm:items-start sm:gap-3 sm:text-center"
    >
      <img
        src={productImages[product.slug]}
        alt=""
        width="800"
        height="600"
        loading="lazy"
        decoding="async"
        className="h-28 w-full object-cover transition-transform duration-300 group-hover:scale-105 sm:aspect-[4/3] sm:h-auto sm:scale-110 sm:object-contain sm:group-hover:scale-[1.16]"
      />
      <div className="py-3 sm:px-2 sm:py-0">
        <Heading className="sm:text-balance text-lg font-bold leading-snug text-[#002F63] group-hover:underline sm:text-xl">
          {product.name}
        </Heading>
        <p className="mt-1 sm:text-balance leading-snug text-[#002F63]">{product.focus}</p>
        <p className="mt-1.5 sm:text-balance text-sm text-[#5C6F9E]">{product.format}</p>
      </div>
    </a>
  )
}

export default ProductCard
