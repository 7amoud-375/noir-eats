

function Footer() {
    return (
        <footer className="border-t border-[#1f1f1f] bg-[#0A0A0A]">
            <div className="container max-w-6xl mx-auto px-4 lg:px-0 py-8 flex flex-col lg:flex-row justify-between items-center gap-4 text-sm">
                
                {/* Logo */}
                <p className="text-white font-semibold tracking-widest">
                    NOIR<span className="text-[#F97316]">.</span>EATS
                </p>

                {/* Copyright */}
                <p className="text-[#9ca3af]">
                    © 2024 NOIR EATS. Fine dining, delivered.
                </p>

                {/* Links */}
                <div className="flex gap-6 text-[#9ca3af]">
                    <a href="#" className="hover:text-white transition-colors">Privacy</a>
                    <a href="#" className="hover:text-white transition-colors">Terms</a>
                    <a href="#" className="hover:text-white transition-colors">Contact</a>
                </div>

            </div>
        </footer>
    )
}

export default Footer