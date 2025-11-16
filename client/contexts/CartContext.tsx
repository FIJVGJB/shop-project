import React, { createContext, useContext, useState, useEffect } from "react";
import { Course } from "@/data/courses";

export interface CartItem {
  course: Course;
  quantity: number;
  addedAt: string;
}

interface CartContextType {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  addToCart: (course: Course) => void;
  removeFromCart: (courseId: string) => void;
  updateQuantity: (courseId: string, quantity: number) => void;
  clearCart: () => void;
  isInCart: (courseId: string) => boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

/**
 * CartProvider component
 * Wraps your app to provide cart state
 * Persists cart data to localStorage
 */
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart));
      } catch (error) {
        console.error("Failed to load cart from localStorage:", error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(items));
  }, [items]);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.course.price * item.quantity,
    0
  );

  const addToCart = (course: Course) => {
    setItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.course.id === course.id);

      if (existingItem) {
        // For courses, we typically don't allow multiple purchases
        // So just return the same items
        return prevItems;
      }

      return [
        ...prevItems,
        {
          course,
          quantity: 1,
          addedAt: new Date().toISOString(),
        },
      ];
    });
  };

  const removeFromCart = (courseId: string) => {
    setItems((prevItems) =>
      prevItems.filter((item) => item.course.id !== courseId)
    );
  };

  const updateQuantity = (courseId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(courseId);
      return;
    }

    setItems((prevItems) =>
      prevItems.map((item) =>
        item.course.id === courseId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const isInCart = (courseId: string) => {
    return items.some((item) => item.course.id === courseId);
  };

  const value: CartContextType = {
    items,
    totalItems,
    totalPrice,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isInCart,
  };

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  );
}

/**
 * Hook to use cart context
 */
export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
