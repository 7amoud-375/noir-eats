

function CTASection() {
    return(
        <>
            <section className="border-t bg-[#141414] border-[#0D0D0D] py-20">
                <div className="container max-w-6xl mx-auto px-4 lg:px-0 flex flex-col lg:flex-row justify-between items-center gap-8 text-white">
                    {/* TxT */}
                    <div className="">
                        <h1 className="text-4xl font-bold">Ready to order?</h1>
                        <p className="text-[#9ca3af] mt-2">43 dishes. Zero compromises</p>
                    </div>

                    {/* BTN */}
                    <div className="">
                        <button
                        className="bg-[#F97316] text-white px-8 py-4 text-sm tracking-widest hover:bg-orange-600 transition-colors duration-500 cursor-pointer"
                        >
                            START YOUR ORDER →
                        </button>
                    </div>
                </div>
            </section>
        </>
    )
}

export default CTASection