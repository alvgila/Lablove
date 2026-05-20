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

function App() {
  const productDetailMatch = window.location.pathname.match(/^\/productos\/([^/]+)$/)
  const isProductPage = window.location.pathname === '/productos'
  const isDistributorsPage = window.location.pathname === '/distribuidores'
  const isExportPage = window.location.pathname === '/comercio-exterior'

  return (
    <div className="min-h-screen bg-[#F4F7FB] text-[#002F63]">
      <Navbar />
      {productDetailMatch ? (
        <ProductDetailPage slug={decodeURIComponent(productDetailMatch[1])} />
      ) : isProductPage ? (
        <ProductCatalogPage />
      ) : isDistributorsPage ? (
        <DistributorsPage />
      ) : isExportPage ? (
        <ExportPage />
      ) : (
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
