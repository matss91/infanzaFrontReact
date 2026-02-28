import { createContext, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  // Agregar producto al carrito
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item._id == product._id);

      if (existing) {
        // Si ya existe, aumentamos la cantidad
        return prevCart.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
    console.log(cart);
  };
  const deleteToCart = (product) => {
  setCart((prevCart) => {
    const existing = prevCart.find(
      (item) => item._id === product._id
    );

    // 🔹 Si no existe, no hacemos nada
    if (!existing) return prevCart;

    // 🔹 Si la cantidad es 1, lo eliminamos del carrito
    if (existing.quantity === 1) {
      return prevCart.filter(
        (item) => item._id !== product._id
      );
    }

    // 🔹 Si la cantidad es mayor a 1, restamos 1
    return prevCart.map((item) =>
      item._id === product._id
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );
  });
};
  // Eliminar producto del carrito
  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item._id !== productId));
  };

  // Limpiar carrito
  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, deleteToCart, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}
