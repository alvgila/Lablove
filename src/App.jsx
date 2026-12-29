import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Products from './components/Products'
import ProfessionalArea from './components/ProfessionalArea'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ProductCatalogPage from './components/ProductCatalogPage'
import ProductDetailPage from './components/ProductDetailPage'
import DistributorsPage from './components/DistributorsPage'
import ExportPage from './components/ExportPage'
import NotFoundPage from './components/NotFoundPage'

const pages = {
  '/': 'home',
  '/productos': 'catalog',
  '/distribuidores': 'distributors',
  '/comercio-exterior': 'export',
}

function getRoute() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const productMatch = path.match(/^\/productos\/([^/]+)$/)

  if (productMatch) return { page: 'product', slug: productMatch[1] }

  return { page: pages[path] ?? 'notFound' }
}

function getMeta({ page, slug }, t) {
  const withBrand = (title) => `${title} | ${t('brand.name')}`

  switch (page) {
    case 'home':
      return { title: t('meta.home.title'), description: t('meta.home.description') }
    case 'catalog':
      return { title: withBrand(t('products.catalogTitle')), description: t('products.catalogDescription') }
    case 'distributors':
      return { title: withBrand(t('distributors.title')), description: t('distributors.description') }
    case 'export':
      return { title: withBrand(t('export.eyebrow')), description: t('export.description') }
    case 'product': {
      const product = t('products.items', { returnObjects: true }).find((item) => item.slug === slug)
      if (product) return { title: withBrand(product.name), description: product.description }
      return {
        title: withBrand(t('products.detailPage.notFoundTitle')),
        description: t('products.detailPage.notFoundDescription'),
        missing: true,
      }
    }
    default:
      return { title: withBrand(t('notFound.title')), description: t('notFound.description'), missing: true }
  }
}

function setMetaTag(name, content) {
  let tag = document.querySelector(`meta[name="${name}"]`)

  if (!tag) {
    tag = document.createElement('meta')
    tag.name = name
    document.head.append(tag)
  }

  tag.content = content
}

const route = getRoute()

function App() {
  const { t } = useTranslation()
  const { title, description, missing } = getMeta(route, t)

  useEffect(() => {
    document.title = title
    setMetaTag('description', description)
    if (missing) setMetaTag('robots', 'noindex')
  }, [title, description, missing])

  // The browser looks for the #section before React has rendered it, so scroll here.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id) return

    const scrollToSection = () => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })

    scrollToSection()
    document.fonts?.ready.then(scrollToSection)
  }, [])

  return (
    <div className="min-h-screen bg-[#F4F7FB] text-[#002F63]">
      <Navbar currentPage={route.page} />
      {route.page === 'product' && <ProductDetailPage slug={route.slug} />}
      {route.page === 'catalog' && <ProductCatalogPage />}
      {route.page === 'distributors' && <DistributorsPage />}
      {route.page === 'export' && <ExportPage />}
      {route.page === 'notFound' && <NotFoundPage />}
      {route.page === 'home' && (
        <main>
          <Hero />
          <About />
          <Products />
          <ProfessionalArea />
          <Contact />
        </main>
      )}
      <Footer />
    </div>
  )
}

export default App
