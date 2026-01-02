import { useCarrito } from "../../context/CarritoContext";
import { FaShoppingCart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./Header.css";

function Header() {
  const { items, openCarrito } = useCarrito();
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const navigate = useNavigate();

  return (
    <header className="header">
      <h1
        className="header__title"
        onClick={() => navigate("/")} // redirige a landing
      >
        Relatos de Papel
      </h1>

      <div className="header__actions">
        <button className="carrito__button" onClick={openCarrito}>
          <FaShoppingCart style={{ marginRight: "0.5rem" }} />
          Carrito ({totalItems})
        </button>
      </div>
    </header>
  );
}

export default Header;
