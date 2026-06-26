import { Link, useLocation } from "react-router-dom"
import { useCart } from "../Context/CartContext"

function Navbar({ onCartClick }) {
  const { totalItems } = useCart()
  const location = useLocation()

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0A0A0A] border-b border-[#1f1f1f]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-white font-semibold tracking-widest text-sm">
          NOIR<span className="text-[#F97316]">.</span>EATS
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-8">
          <Link
            to="/"
            className={`text-sm tracking-widest transition-colors ${
              location.pathname === "/"
                ? "text-[#F97316]"
                : "text-[#9ca3af] hover:text-white"
            }`}
          >
            HOME
          </Link>
          <Link
            to="/menu"
            className={`text-sm tracking-widest transition-colors ${
              location.pathname === "/menu"
                ? "text-[#F97316]"
                : "text-[#9ca3af] hover:text-white"
            }`}
          >
            MENU
          </Link>
        </div>

        {/* Cart Icon */}
        <button
          onClick={onCartClick}
          className="relative text-white hover:text-[#F97316] transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-[#F97316] text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </button>

      </div>
    </nav>
  )
}

export default Navbar