import { useCarrito } from "../../context/CarritoContext";
import { useNavigate } from "react-router-dom";
import BookCarrito from "../../components/BookCarrito/BookCarrito";
import "./Checkout.css";

function Checkout() {
  const { items, removeFromCarrito, setItems } = useCarrito();
  const navigate = useNavigate();

  const handleBuy = () => {
    alert("✅ Compra realizada con éxito");
    setItems([]);
    navigate("/");
  };

  return (
    <div className="page page--fade-in">
      <main className="checkout">
        <h2 className="checkout__title">Checkout</h2>

        {items.length === 0 ? (
          <p className="checkout__empty">No hay libros en el carrito</p>
        ) : (
          <>
            <div className="checkout__list">
              {items.map((item) => (
                <BookCarrito key={item.id} book={item} />
              ))}
            </div>

            <button className="checkout__buy" onClick={handleBuy}>
              Comprar
            </button>
          </>
        )}

        <button className="checkout__back" onClick={() => navigate("/")}>
          Volver al home
        </button>
      </main>
    </div>
  );
}

export default Checkout;
