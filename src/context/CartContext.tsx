/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";

// shape of one thing in the cart, shared by everyone now
export interface CartItem {
  id: string | number;
  title: string;
  price: string;
  img?: string;
  category?: string;
  subcategory?: string;
  cartQty: number;
}

// everything the provider hands out
interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string | number) => void;
  updateQuantity: (id: string | number, newQty: number) => void;
  clearCart: () => void;
}

// starts as undefined so the hook can yell at us if the provider is missing
const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  // grabbing whatever is saved in local storage, or an empty list if nothing
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("kitchenbasics_cart");
    return saved ? JSON.parse(saved) : [];
  });

  // keeping local storage in sync every time the cart changes
  useEffect(() => {
    localStorage.setItem("kitchenbasics_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // add a product, or just bump the qty if it's already in there
  function addToCart(item: CartItem) {
    setCartItems((prev) => {
      const found = prev.find((i) => i.id === item.id);

      if (found) {
        // already in the cart so stack the new qty on top of the old one
        return prev.map((i) =>
          i.id === item.id ? { ...i, cartQty: i.cartQty + item.cartQty } : i,
        );
      }

      // brand new item, just stick it on the end
      return [...prev, item];
    });
  }

  // drop one item out of the cart
  function removeFromCart(id: string | number) {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }

  // used by the plus and minus buttons, never let it go under 1
  function updateQuantity(id: string | number, newQty: number) {
    if (newQty < 1) return;

    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, cartQty: newQty } : item)),
    );
  }

  // empty the whole thing, we call this after an order goes through
  function clearCart() {
    setCartItems([]);
  }

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

// little shortcut so components don't have to import useContext + CartContext
export function useCart() {
  const context = useContext(CartContext);

  // this means someone forgot to wrap the app in CartProvider
  if (!context) {
    throw new Error("useCart has to be used inside a CartProvider");
  }

  return context;
}
