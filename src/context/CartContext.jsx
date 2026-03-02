import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
    const [items, setItems] = useState(() => {
        try {
            const stored = localStorage.getItem('khejur_cart');
            return stored ? JSON.parse(stored) : [];
        } catch { return []; }
    });

    useEffect(() => {
        localStorage.setItem('khejur_cart', JSON.stringify(items));
    }, [items]);

    const addToCart = (product, weight, qty = 1) => {
        const key = `${product.id}-${weight}`;
        setItems(prev => {
            const existing = prev.find(i => i.key === key);
            if (existing) {
                return prev.map(i => i.key === key ? { ...i, qty: i.qty + qty } : i);
            }
            return [...prev, {
                key,
                id: product.id,
                name: product.name,
                image: product.image,
                weight,
                price: product.price[weight],
                qty,
            }];
        });
    };

    const removeFromCart = (key) => {
        setItems(prev => prev.filter(i => i.key !== key));
    };

    const updateQty = (key, qty) => {
        if (qty < 1) return removeFromCart(key);
        setItems(prev => prev.map(i => i.key === key ? { ...i, qty } : i));
    };

    const clearCart = () => setItems([]);

    const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
    const count = items.reduce((sum, i) => sum + i.qty, 0);

    return (
        <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQty, clearCart, total, count }}>
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCart must be used within CartProvider');
    return ctx;
};
