// hooks/useCarritoState.js
import { useState } from "react";

export function useCarritoState() {
  const [isOpen, setIsOpen] = useState(false);
  const [items, setItems] = useState([]);

  const openCarrito = () => setIsOpen(true);
  const closeCarrito = () => setIsOpen(false);

  const addToCarrito = (book) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === book.id);
      if (existing) {
        return prev.map((item) =>
          item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prev, { ...book, quantity: 1 }];
      }
    });
  };

  const removeFromCarrito = (bookId) => {
    setItems((prev) => prev.filter((item) => item.id !== bookId));
  };

  return { isOpen, items, openCarrito, closeCarrito, addToCarrito, removeFromCarrito, setItems };
}
