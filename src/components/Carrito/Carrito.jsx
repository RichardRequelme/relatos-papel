import { useCarrito } from "../../context/CarritoContext"; // subir dos niveles para llegar a context
import BookCarrito from "../BookCarrito/BookCarrito"; // subir un nivel y luego acceder al componente
import { useNavigate } from "react-router-dom";
import "./Carrito.css";

function Carrito() {
  const { isOpen, closeCarrito, items } = useCarrito();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) closeCarrito();
  };

  const handleCheckout = () => {
    closeCarrito();
    navigate("/checkout");
  };

  return (
    <div className="carrito-overlay" onClick={handleOverlayClick}>
      <div className="carrito-panel">
        <button className="carrito-panel__close" onClick={closeCarrito}>
          Cerrar
        </button>

        <h3 className="carrito-panel__title">Carrito ({items.length})</h3>

        {items.length === 0 ? (
          <p className="carrito-panel__empty">Aún no hay productos</p>
        ) : (
          <>
            {items.map((item) => (
              <BookCarrito key={item.id} book={item} />
            ))}
            <button
              className="carrito-panel__checkout"
              onClick={handleCheckout}
            >
              Ir a Checkout
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Carrito;
