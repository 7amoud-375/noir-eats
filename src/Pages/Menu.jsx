import { useState } from "react"
import Navbar from "../Components/Navbar"

import menuData from "../Data/MenuData";
import { useCart } from "../Context/CartContext"

import CartDrawer from "../Components/CartDrawer";


function Menu() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [isCartOpen, setIsCartOpen] = useState(false)
    const filters = ["All", "Starters", "Mains", "Pasta", "Desserts", "Raw Bar"]
    const [searchTerm, setSearchTerm] = useState("");
    
    const categoriesToShow = activeCategory === "All" 
    ? ["Starters", "Mains", "Pasta", "Desserts", "Raw Bar"]
    : [activeCategory]
    
    function getItemsByCategory(categoryName) {
        return menuData.filter(item => 
            item.category === categoryName &&
            item.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
    }
    
    const { addToCart } = useCart(); 
    



    return (
        <div className="bg-[#0A0A0A] min-h-screen pb-16 text-white">
            <Navbar onCartClick={() => setIsCartOpen(true)} />
            

            <section className="pt-32">
                <div className="container max-w-6xl mx-auto px-4 lg:px-0">

                    {/* Header row */}
                    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
                        <div>
                            <span className="text-xs tracking-widest text-orange-600">OUR OFFERING</span>
                            <h1 className="text-5xl font-bold">The Menu</h1>
                        </div>

                        <div>
                            <p className="text-[#9ca3af]">16 dishes. Each one meticulously sourced and <br /> crafted to order.</p>
                        </div>
                    </div>

                    {/* Filter Bar */}
                    <div className="mt-8 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 pb-6 border-b border-[#1f1f1f]">
                        <div className="flex gap-6 overflow-x-auto whitespace-nowrap pb-1 w-full">
                            {filters.map((category) => (
                                <button 
                                    className={`text-xs tracking-widest pb-2 border-b-2 transition-colors ${
                                        activeCategory === category
                                        ? "text-orange-600 border-orange-600"
                                        : "text-[#9ca3af] border-transparent hover:text-white"
                                    }`} 
                                    key={category}
                                    onClick={() => setActiveCategory(category)}
                                >
                                    {category.toUpperCase()}
                                </button>
                            ))}
                        </div>

                        <input
                            type="text"
                            value={searchTerm}
                            onChange={ e => setSearchTerm(e.target.value)}
                            placeholder="Search dishes..."
                            className="w-full lg:w-64 bg-[#141414] border border-[#1f1f1f] rounded-md py-2 px-4 text-sm text-white placeholder-[#9ca3af] focus:outline-none focus:border-orange-600"
                        />
                    </div>

                    {/* Categorys TO Show */}
                    {categoriesToShow.map((categoryName) => {
                        const items = getItemsByCategory(categoryName)
                        
                        if (items.length === 0) return null  
                        
                        return (
                            <div key={categoryName} className="mt-12">
                                
                                {/* category header */}
                                <div className="flex items-center gap-3 mb-6">
                                    <h2 className="text-orange-600 text-sm tracking-widest font-semibold">
                                        {categoryName.toUpperCase()}
                                    </h2>
                                    <span className="text-[#9ca3af] text-sm">
                                        {items.length} items
                                    </span>
                                </div>

                                {/* Cards Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                    {items.map((item) => (
                                        <div key={item.id} className="bg-[#141414] border border-[#1f1f1f] group cursor-pointer">

                                            {/* Image wrapper */}
                                            <div className="relative">
                                                {item.badge && (
                                                    <span className="absolute top-3 left-3 bg-[#F97316] text-white text-[10px] font-semibold tracking-widest px-3 py-1 z-10">
                                                        {item.badge.toUpperCase()}
                                                    </span>
                                                )}
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="w-full h-56 object-cover"
                                                />
                                            </div>

                                            {/* Content */}
                                            <div className="p-4">
                                                <div className="flex justify-between items-center">
                                                    <p className="text-white font-medium">{item.name}</p>
                                                    <p className="text-[#F97316] font-semibold">${item.price}</p>
                                                </div>

                                                <p className="text-sm text-[#9ca3af] mt-2">
                                                    {item.description}
                                                </p>

                                                <div className="flex justify-between items-center mt-4">
                                                    <span className="text-[11px] tracking-widest text-[#6b7280]">
                                                        {item.category.toUpperCase()}
                                                    </span>

                                                    <button
                                                    onClick={() => addToCart(item)}
                                                    className="w-8 h-8 border border-[#2a2a2a] text-white hover:bg-[#F97316]
                                                    hover:border-[#F97316] transition-colors"
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </div>

                                        </div>
                                    ))}
                                </div>

                            </div>
                        )
                    })}

                </div>
            </section>
            <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </div>
    )
}

export default Menu