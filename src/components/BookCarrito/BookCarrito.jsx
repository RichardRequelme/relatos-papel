import { useCarrito } from "../../context/CarritoContext";
import "./BookCarrito.css";

function BookCarrito({ book }) {
  const { removeFromCarrito } = useCarrito();

  return (
    <div className="book-carrito">
      <img src={book.cover} alt={book.title} className="book-carrito__cover" />
      <div className="book-carrito__info">
        <h4 className="book-carrito__title">{book.title}</h4>
        <p className="book-carrito__description">{book.shortDescription}</p>
        <p className="book-carrito__quantity">Cantidad: {book.quantity}</p>
        <button
          className="book-carrito__remove"
          onClick={() => removeFromCarrito(book.id)}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}

export default BookCarrito;
