import React, { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const pricePerItem = 1499;

  // ✅ Load from localStorage on first render
  const [quantity, setQuantity] = useState(() => {
    const savedQty = localStorage.getItem("cartQty");
    return savedQty ? parseInt(savedQty) : 0;
  });

  // ✅ Save to localStorage whenever quantity changes
  useEffect(() => {
    localStorage.setItem("cartQty", quantity);
  }, [quantity]);

  const addToCart = () => {
    setQuantity((prev) => prev + 1);
  };

  const increaseQty = () => {
    setQuantity((prev) => prev + 1);
  };

  const decreaseQty = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 0));
  };

  const total = quantity * pricePerItem;

  return (
    <CartContext.Provider
      value={{
        quantity,
        addToCart,
        increaseQty,
        decreaseQty,
        total,
        pricePerItem,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};