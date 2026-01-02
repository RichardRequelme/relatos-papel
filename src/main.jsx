import React from "react";
import ReactDOM from "react-dom/client";
import AppRouter from "./router/AppRouter";
import { CarritoProvider } from "./context/CarritoContext";
import './styles/global.css';

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <CarritoProvider>
      <AppRouter />
    </CarritoProvider>
  </React.StrictMode>
);