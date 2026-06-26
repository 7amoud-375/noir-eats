import { Link } from "react-router-dom"

function Hero() {
    return(
        <>
            <section className="mt-16 pt-10 text-white cursor-auto">
                {/* Container DIV */}
                <div className="max-w-6xl mx-auto px-8 py-4 lg:px-0 h-fit flex flex-col justify-between lg:flex-row">
                    {/* TxT & BTNS */}
                    <div className="flex flex-col space-y-6 text-center lg:text-left">
                        <p className="text-[10px] text-orange-700">____ FINE DINING DELIVERED</p>
                        <h1 className="text-6xl">
                            <span>Crafted</span> 
                            <br />
                            <span className="text-[#9ca3af]">for the</span>
                            <br />
                            <span className="text-orange-600">bold ones.</span>
                        </h1>
                        <h2 className="text-[#9ca3af] lg:w-[390px]">
                            A curated selection of culinary masterpieces. precision- <br className=" md:block lg:hidden" /> sourced, chef-prepared, delivered to your door.
                        </h2>

                        {/* Btns */}
                        <div className="flex items-center mx-auto lg:mx-0 space-x-8">
                            <Link
                                to="/menu"
                                className={`text-sm tracking-widest text-black hover:bg-orange-600 bg-orange-500 transition-colors duration-500 px-6 py-4 $`}
                            >
                                EXPLORE MENU 
                            </Link>

                            <button className="px-7 py-3
                                border border-[#9ca3af] text-[#9ca3af]
                                hover:border-white hover:text-white
                                cursor-pointer transition-colors duration-500"
                            >
                                OUR STORY
                            </button>
                        </div>

                        {/* Numbers */}
                        <div className="flex space-x-4 text-3xl font-bold mx-auto lg:mx-0">
                            <h3 className="flex flex-col  text-orange-600">
                                <p>43</p>
                                <span className="text-sm text-gray-500">Signature Dishes</span>
                            </h3>
                            <h3 className="flex flex-col  text-orange-600">
                                <p>12</p>
                                <span className="text-sm text-gray-500">Master Chefs</span>
                            </h3>
                            <h3 className="flex flex-col  text-orange-600">
                                <p>4.9</p>
                                <span className="text-sm text-gray-500">Average Rating</span> 
                            </h3>
                        </div>
                    </div>

                    {/* Hero Image */}
                    <div className="relative mx-auto lg:mx-0 w-80 h-96 mt-12 lg:mt-0">
                        <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80" alt="Photo" className="w-full h-full object-cover" />
                        
                        <div className="absolute top-0 left-0 w-full h-full bg-black/15" />
                        <div className="absolute bottom-4 left-4">
                            <button className="p-4 bg-orange-500 text-white text-sm tracking-widest">
                                EST. MMXXIV
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Hero