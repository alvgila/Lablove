import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Products from './components/Products'
import ProfessionalArea from './components/ProfessionalArea'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-[#F4F7FB] text-[#002F63]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Products />
        <ProfessionalArea />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
