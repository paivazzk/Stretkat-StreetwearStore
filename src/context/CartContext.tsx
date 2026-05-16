"use client";
import { createContext, useContext, useState, ReactNode } from "react";

export interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
  size?: string;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: any) => void;
  removeFromCart: (id: number, size?: string) => void;
  updateCartQuantity: (id: number, quantity: number, size?: string) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // 1. Adicionar ao carrinho (considerando o tamanho do produto)
  const addToCart = (product: any) => {
    setCart((prev) => {
      // Procura se já existe o mesmo produto COM O MESMO TAMANHO no carrinho
      const existing = prev.find(
        (item) => item.id === product.id && item.size === product.size
      );

      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.size === product.size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product }];
    });
    setIsCartOpen(true);
  };

  // 2. Remover totalmente do carrinho (Lixeira)
  const removeFromCart = (id: number, size?: string) => {
    setCart((prev) => 
      prev.filter((item) => !(item.id === id && item.size === size))
    );
  };

  // 3. Atualizar a quantidade (+ e -)
  const updateCartQuantity = (id: number, quantity: number, size?: string) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id && item.size === size
          ? { ...item, quantity: Math.max(1, quantity) }
          : item
      )
    );
  };

  return (
    <CartContext.Provider 
      value={{ 
        cart, 
        addToCart, 
        removeFromCart, 
        updateCartQuantity, 
        isCartOpen, 
        setIsCartOpen 
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
};