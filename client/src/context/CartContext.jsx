
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {

  // Load cart from LocalStorage
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem("shopsphere_cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error("Cart loading error:", error);
      return [];
    }
  });

  // Save cart whenever it changes
  useEffect(() => {
    localStorage.setItem("shopsphere_cart", JSON.stringify(cart));
  }, [cart]);

  // Add product to cart
  const addToCart = (product) => {
    setCart((prevCart) => {
      const productId = product.id || product._id;

      const existingItem = prevCart.find(
        (item) =>
          item.id === productId &&
          item.size === product.size &&
          item.color === product.color
      );

      if (existingItem) {
        return prevCart.map((item) => {
          if (
            item.id === productId &&
            item.size === product.size &&
            item.color === product.color
          ) {
            const maxStock = Number(item.stock) || Infinity;

            return {
              ...item,
              price: Number(product.price),
              quantity: Math.min(
                item.quantity + (product.quantity || 1),
                maxStock
              ),
            };
          }

          return item;
        });
      }

      return [
        ...prevCart,
        {
          ...product,
          id: productId,
          price: Number(product.price),
          quantity: Math.min(
            product.quantity || 1,
            Number(product.stock) || Infinity
          ),
        },
      ];
    });
  };

  // Remove product
  const removeFromCart = (id, size, color) => {
    setCart((prevCart) =>
      prevCart.filter(
        (item) =>
          !(
            item.id === id &&
            item.size === size &&
            item.color === color
          )
      )
    );
  };

  // Update quantity
  const updateQuantity = (id, size, amount, color) => {
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (
          item.id === id &&
          item.size === size &&
          item.color === color
        ) {
          const maxStock = Number(item.stock) || Infinity;

          return {
            ...item,
            quantity: Math.min(
              Math.max(1, item.quantity + amount),
              maxStock
            ),
          };
        }

        return item;
      })
    );
  };

  // Clear cart
  const clearCart = () => {
    setCart([]);
  };

  // Total items
  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Total price
  const totalPrice = cart.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  return useContext(CartContext);
};
