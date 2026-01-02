import { useCarrito } from "../../context/CarritoContext";
import { useNavigate } from "react-router-dom";
import "./Book.css";

function Book({ book }) {
  const { addToCarrito } = useCarrito();
  const navigate = useNavigate();

  return (
    <div className="book-card">
      <img src={book.cover} alt={book.title} className="book-card__cover" />
      <h3 className="book-card__title">{book.title}</h3>
      <p className="book-card__author">{book.author}</p>
      <p className="book-card__description">{book.shortDescription}</p>
      <p className="book-card__rating">{"⭐".repeat(book.rating)}</p>

      <div className="book-card__buttons">
        <button className="book-card__button" onClick={() => addToCarrito(book)}>
          Agregar al carrito
        </button>
        <button className="book-card__button" onClick={() => navigate(`/book/${book.id}`)}>
          Ver detalle
        </button>
      </div>
    </div>
  );
}

export default Book;
