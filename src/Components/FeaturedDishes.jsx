import menuData from "../Data/MenuData"

function FeaturedDishes() {
    const featuredItems = menuData.filter( item => item.featured === true )

    return(
        <>
            <section className="py-20 bg-[#0A0A0A]">
                <div className="container max-w-6xl mx-auto px-4 lg:px-0">
                    {/* Header row */}
                    <p className="tracking-widest text-xs mb-4 text-orange-600">TONIGHT'S SELECTION</p>   
                    <div className="flex flex-row justify-between items-center mb-10">  
                        <h2 className="text-2xl lg:text-4xl font-bold text-white">Featured Dishes</h2>
                        <a className="text-sm text-[#9ca3af] hover:text-white transition-colors cursor-pointer">View full menu →</a>
                    </div>

                    {/* Cards grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">  
                        {featuredItems.map(item => (
                            <div key={item.id} className="cursor-pointer group">
                                <img src={item.image} className="w-full h-64 object-cover" />
                                <p className="text-xs text-[#9ca3af] tracking-widest mt-3">{item.category}</p>
                                <div className="flex justify-between items-center mt-1">
                                    <p className="text-white font-medium">{item.name}</p>
                                    <p className="text-[#F97316] font-semibold">${item.price}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}

export default FeaturedDishes