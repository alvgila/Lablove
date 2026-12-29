import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

const images = import.meta.glob('../assets/shelf/*.webp', { eager: true, import: 'default' })

// These go first, with the middle one in front; the rest of the catalog follows.
const featured = ['lubricell', 'tobra', 'pinkeye-con', 'ciclocell', 'ofloxacina', 'vistasedan', 'gentamicina']
const startIndex = 3

const stepAngle = 27
const maxAngle = 105
const renderedSteps = 6
const dragThreshold = 6

function getOrder(slug) {
  const position = featured.indexOf(slug)
  return position === -1 ? featured.length : position
}

// Shortest way around the circle, so the arc never ends.
function getOffset(index, position, total) {
  const offset = (((index - position) % total) + total) % total
  return offset > total / 2 ? offset - total : offset
}

function getItemStyle(offset) {
  const angle = Math.max(-maxAngle, Math.min(maxAngle, offset * stepAngle)) * (Math.PI / 180)
  const depth = Math.cos(angle)
  const opacity = Math.max(0, Math.min(1, 1 - (Math.abs(offset) - 2)))

  return {
    transform: `translate3d(calc(-50% + var(--arc-radius) * ${Math.sin(angle).toFixed(4)}), calc(var(--arc-rise) * ${(depth - 1).toFixed(4)}), 0) scale(${(0.35 + 0.65 * depth).toFixed(4)})`,
    zIndex: Math.round(depth * 100) + 100,
    opacity,
    pointerEvents: opacity > 0.2 ? 'auto' : 'none',
  }
}

function ArrowButton({ direction, label, onClick }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[#5C6F9E]/40 bg-white text-[#003F7D] transition-colors hover:border-[#003F7D] hover:bg-[#003F7D] hover:text-white"
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={direction === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
      </svg>
    </button>
  )
}

function ProductArc() {
  const { t } = useTranslation()
  const products = [...t('products.items', { returnObjects: true })].sort((a, b) => getOrder(a.slug) - getOrder(b.slug))
  const [position, setPosition] = useState(startIndex)
  const [dragSteps, setDragSteps] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const drag = useRef({ startX: null, moved: false })

  const current = products.find((_, index) => getOffset(index, position, products.length) === 0)

  const handlePointerDown = (event) => {
    if (event.button !== 0) return
    drag.current = { startX: event.clientX, moved: false }
  }

  const handlePointerMove = (event) => {
    const { startX, moved } = drag.current
    if (startX === null) return

    const distance = event.clientX - startX

    if (!moved) {
      if (Math.abs(distance) < dragThreshold) return
      drag.current.moved = true
      event.currentTarget.setPointerCapture(event.pointerId)
      setIsDragging(true)
    }

    const stepWidth = Math.min(240, event.currentTarget.clientWidth * 0.25)
    setDragSteps(Math.max(-3, Math.min(3, -distance / stepWidth)))
  }

  const finishDrag = () => {
    if (drag.current.startX === null) return
    drag.current.startX = null

    if (drag.current.moved) {
      // A short swipe is enough to move one product.
      const steps = Math.abs(dragSteps) > 0.15 ? Math.sign(dragSteps) * Math.max(1, Math.round(Math.abs(dragSteps))) : 0
      setPosition((value) => value + steps)
    }

    setDragSteps(0)
    setIsDragging(false)
  }

  const handleItemClick = (event, offset) => {
    if (drag.current.moved) {
      event.preventDefault()
      drag.current.moved = false
      return
    }

    if (offset !== 0) {
      event.preventDefault()
      setPosition((value) => value + offset)
    }
  }

  return (
    <div role="group" aria-roledescription="carousel" aria-label={t('hero.shelfLabel')} className="relative isolate overflow-x-clip">
      <div
        className="absolute inset-x-0 -top-1 h-[108px] bg-[#002F63] sm:h-[132px] lg:h-[168px]"
        style={{ borderRadius: '0 0 50% 50% / 0 0 100% 100%' }}
      />

      {/* The link under the arc gives the same access without repeating every product. */}
      <div
        aria-hidden="true"
        className={`relative mx-auto h-[176px] max-w-7xl touch-pan-y select-none [--arc-radius:78cqw] [--arc-rise:64px] [container-type:inline-size] sm:h-[216px] sm:[--arc-radius:56cqw] sm:[--arc-rise:88px] lg:h-[272px] lg:[--arc-radius:43cqw] lg:[--arc-rise:128px] ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onPointerLeave={() => {
          if (!drag.current.moved) drag.current.startX = null
        }}
      >
        {products.map((product, index) => {
          const offset = getOffset(index, position, products.length)
          if (Math.abs(offset) > renderedSteps) return null

          return (
            <a
              key={product.slug}
              href={`/productos/${product.slug}`}
              tabIndex={-1}
              draggable={false}
              onClick={(event) => handleItemClick(event, offset)}
              style={getItemStyle(offset - dragSteps)}
              className={`absolute bottom-0 left-1/2 origin-bottom ${
                isDragging ? '' : 'transition-[transform,opacity] duration-500 ease-out'
              }`}
            >
              <img
                src={images[`../assets/shelf/${product.slug}.webp`]}
                alt=""
                width="448"
                height="560"
                draggable={false}
                className="h-40 w-auto max-w-none sm:h-48 lg:h-60"
              />
            </a>
          )
        })}
      </div>

      <div className="relative mx-auto mt-6 flex lg:mt-10 max-w-lg items-center justify-between gap-3 px-6">
        <ArrowButton direction="left" label={t('hero.shelfPrevious')} onClick={() => setPosition((value) => value - 1)} />
        <div aria-live="polite" className="grid min-h-[5.5rem] place-content-center text-center">
          <a href={`/productos/${current.slug}`} className="text-balance text-xl font-bold leading-tight hover:underline sm:text-2xl">
            {current.name}
          </a>
          <p className="mt-1 text-balance leading-snug text-[#5C6F9E]">{current.focus}</p>
        </div>
        <ArrowButton direction="right" label={t('hero.shelfNext')} onClick={() => setPosition((value) => value + 1)} />
      </div>
    </div>
  )
}

export default ProductArc
