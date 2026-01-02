import { createContext, useContext } from "react";
import { useCarritoState } from "../hooks/useCarritoState";

const CarritoContext = createContext();

export function CarritoProvider({ children }) {
  const carrito = useCarritoState(); // aquí uso el hook separado
  return (
    <CarritoContext.Provider value={carrito}>
      {children}
    </CarritoContext.Provider>
  );
}

export function useCarrito() {
  return useContext(CarritoContext);
}
