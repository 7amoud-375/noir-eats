import { useState } from "react"
import Navbar from "../Components/Navbar"
import Hero from "../Components/Hero"
import FeaturedDishes from "../Components/FeaturedDishes"
import Philosophy from "../Components/Philosophy"
import CTASection from "../Components/CTASection"
import Footer from "../Components/Footer"
import CartDrawer from "../Components/CartDrawer"

function Home() {
  const [isCartOpen, setIsCartOpen] = useState(false)

  return (
    <div className="bg-[#0A0A0A] min-h-screen">
      <Navbar onCartClick={() => setIsCartOpen(true)} />
      <Hero />
      <FeaturedDishes />
      <Philosophy />
      <CTASection />
      <Footer />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  )
}

export default Home