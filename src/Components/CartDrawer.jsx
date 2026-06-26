import { useCart } from "../Context/CartContext"

function CartDrawer({ isOpen, onClose }) {
    const { cartItems, totalPrice, updateQty } = useCart()

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-50 flex justify-end">
            <div onClick={onClose} className="absolute inset-0 bg-black/60" />

            <div className="relative w-full max-w-md h-full bg-[#0A0A0A] border-l border-[#1f1f1f] flex flex-col">
                
                <div className="flex justify-between items-center p-6 border-b border-[#1f1f1f]">
                    <h2 className="text-white font-semibold tracking-widest">YOUR ORDER</h2>
                    <button onClick={onClose} className="text-[#9ca3af] hover:text-white text-xl">✕</button>
                </div>

                {cartItems.length === 0 && (
                    <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center px-6">
                        <p className="text-4xl font-bold text-white">0</p>
                        <p className="text-[#9ca3af]">Your cart is empty</p>
                        <button onClick={onClose} className="border border-orange-600 text-orange-600 px-6 py-3 text-xs tracking-widest hover:bg-orange-600 hover:text-white transition-colors">
                            BROWSE MENU
                        </button>
                    </div>
                )}

                {cartItems.length > 0 && (
                    <div className="flex-1 overflow-y-auto px-2">
                        {cartItems.map((item) => (
                            <div key={item.id} className="flex gap-4 px-4 py-4 border-b border-[#1f1f1f]">
                                <img src={item.image} alt={item.name} className="w-16 h-16 object-cover flex-shrink-0" />
                                <div className="flex-1">
                                    <p className="text-white text-sm font-medium">{item.name}</p>
                                    <p className="text-[#9ca3af] text-xs mt-1">${item.price} each</p>
                                    <div className="flex items-center gap-3 mt-2">
                                        <button onClick={() => updateQty(item.id, item.qty - 1)} className="w-6 h-6 bg-[#141414] text-white text-sm flex items-center justify-center hover:bg-[#1f1f1f]">−</button>
                                        <span className="text-white text-sm">{item.qty}</span>
                                        <button onClick={() => updateQty(item.id, item.qty + 1)} className="w-6 h-6 bg-[#141414] text-white text-sm flex items-center justify-center hover:bg-[#1f1f1f]">+</button>
                                    </div>
                                </div>
                                <p className="text-[#F97316] font-semibold text-sm">${item.price * item.qty}</p>
                            </div>
                        ))}
                    </div>
                )}

                {cartItems.length > 0 && (
                    <div className="border-t border-[#1f1f1f] p-6">
                        <div className="flex justify-between items-center mb-4">
                            <p className="text-[#9ca3af] text-sm">Total</p>
                            <p className="text-white text-xl font-bold">${totalPrice}</p>
                        </div>
                        <button className="w-full bg-[#F97316] text-white py-4 text-sm tracking-widest hover:bg-orange-600 transition-colors">
                            PLACE ORDER →
                        </button>
                    </div>
                )}

            </div>
        </div>
    )
}

export default CartDrawer