    import { createContext, useContext, useState } from "react"

    const CartContext = createContext()

    export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState([])

    function addToCart(item) {
        setCartItems(prev => {
        const exists = prev.find(i => i.id === item.id)
        if (exists) {
            return prev.map(i =>
            i.id === item.id ? { ...i, qty: i.qty + 1 } : i
            )
        }
        return [...prev, { ...item, qty: 1 }]
        })
    }

    function removeFromCart(id) {
        setCartItems(prev => prev.filter(i => i.id !== id))
    }

    function updateQty(id, qty) {
        if (qty < 1) return removeFromCart(id)
        setCartItems(prev =>
        prev.map(i => (i.id === id ? { ...i, qty } : i))
        )
    }

    const totalItems = cartItems.reduce((sum, i) => sum + i.qty, 0)
    const totalPrice = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0)

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQty, totalItems, totalPrice }}>
        {children}
        </CartContext.Provider>
    )   
    }

    export const useCart = () => {
    const context = useContext(CartContext)
    if (!context) throw new Error("useCart must be used within CartProvider")
    return context
    }