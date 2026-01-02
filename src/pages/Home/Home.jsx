import { useState, useEffect } from "react"; 
import books from "../../assets/books";
import Book from "../../components/Book/Book";
import SearchBar from "../../components/SearchBar/SearchBar";
import "./Home.css";

function Home() {
  const [displayedBooks, setDisplayedBooks] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (!searchQuery) {
      const shuffled = [...books].sort(() => Math.random() - 0.5);
      setDisplayedBooks(shuffled.slice(0, 7));
    } else {
      const filtered = books.filter((book) =>
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setDisplayedBooks(filtered);
    }
  }, [searchQuery]);

  return (
    <div className="page page--fade-in">
      <main className="home">
        <h2 className="home__title">Libros destacados</h2>

        <div className="home__search">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>

        {displayedBooks.length === 0 ? (
          <p className="home__empty">No se encontraron libros</p>
        ) : (
          <div className="home__books">
            {displayedBooks.map((book) => (
              <Book key={book.id} book={book} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default Home;

