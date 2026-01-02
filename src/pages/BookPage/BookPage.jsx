import { useParams, useNavigate } from "react-router-dom";
import { useCarrito } from "../../context/CarritoContext";
import books from "../../assets/books";
import { useState, useEffect } from "react";
import "./BookPage.css";

function BookPage() {
  const { id } = useParams();
  const { addToCarrito } = useCarrito();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);

  useEffect(() => {
    const foundBook = books.find((b) => b.id === parseInt(id));
    setBook(foundBook);
  }, [id]);

  if (!book) return <p>Libro no encontrado</p>;

  return (
    <div className="page page--fade-in">
      <main className="book-page">
        <button className="book-page__back" onClick={() => navigate(-1)}>
          ← Volver
        </button>

        <div className="book-page__container">
          <img src={book.cover} alt={book.title} className="book-page__cover" />

          <div className="book-page__details">
            <h2 className="book-page__title">{book.title}</h2>
            <p className="book-page__author"><strong>Autor:</strong> {book.author}</p>
            <p className="book-page__rating">{"⭐".repeat(book.rating)}</p>
            <p className="book-page__price"><strong>Precio:</strong> ${book.price}</p>
            <p className="book-page__description"><strong>Descripción:</strong> {book.longDescription}</p>

            <button className="book-page__button" onClick={() => addToCarrito(book)}>
              Agregar al carrito
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default BookPage;
