/* context/CartContext.js */
import React, {createContext, useContext, useState} from 'react';
import {Book} from "../components/BookList";

const CartContext = createContext<{
    cartItems: Book[],
    addToCart: (book: Book) => void,
    removeFromCart: (index: number) => void
}>({
    cartItems: [], addToCart: () => {
    }, removeFromCart: () => {
    }
});

export function CartProvider({children}: { children: React.ReactNode }) {
    const [cartItems, setCartItems] = useState<Book[]>([]);

    const addToCart = (book: Book) => {
        setCartItems((prev) => [...prev, book]);
    };

    const removeFromCart = (index: number) => {
        setCartItems((prev) => prev.filter((_, i) => i !== index));
    };

    console.log('CartProvider rendered');

    return (
        <CartContext.Provider value={{cartItems, addToCart, removeFromCart}}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    return useContext(CartContext);
}
