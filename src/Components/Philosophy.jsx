

function Philosophy() {
    return(
        <>
            <section className="py-20">
                <div className="container max-w-6xl mx-auto px-4 lg:px-0 text-white flex flex-col lg:flex-row justify-between items-center gap-14">
                    {/* TxT Area */}
                    <div className="flex flex-col space-y-5">
                        <p className="text-xs tracking-widest text-orange-600">Philosophy</p>
                        <h1 className="text-4xl font-bold text-white">
                            Precision is
                            <br />
                            our language
                        </h1>
                        <span className="text-[#9ca3af]">
                            Every dish on NOIR EATS is the result of obsessive sourcing, technical
                            mastery, and an uncompromising eye for detail. We don't do average.
                        </span>
                        <h2 className="text-[#9ca3af]">
                            From Wagyu flown in from Kagoshima to truffles harvested
                            at the peak of the season — this is food as high art.
                        </h2>
                    </div>

                    {/* IMG Area */}
                    <div className="w-full h-[500px] overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&q=80" alt="" className="w-full h-full object-cover" />
                    </div>
                </div>
            </section>
        </>
    )
}

export default Philosophy