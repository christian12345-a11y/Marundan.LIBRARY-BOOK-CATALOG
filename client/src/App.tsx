import { useEffect, useState } from "react";
import BookCard from "./components/BookCard";
import type { Book } from "./types/books";
import "./App.css";

const API_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/api/books`);

        if (!response.ok) {
          throw new Error(
            `Unable to retrieve books (HTTP ${response.status}).`
          );
        }

        const data: Book[] = await response.json();
        setBooks(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "An unexpected error occurred while loading books."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  return (
    <main className="page">
      <header className="hero">
        <div className="hero-content">
          <h1>Library Book Catalog</h1>
          <p>Explore our collection of books, authors, and genres.</p>
        </div>
      </header>

      <section className="content">
        {!loading && !error && (
          <div className="section-heading">
            <span>
              <strong>{books.length}</strong> Books
            </span>
          </div>
        )}

        {loading && (
          <div className="message-panel" role="status">
            <span className="loader" />
            <p>Loading library books...</p>
          </div>
        )}

        {!loading && error && (
          <div className="message-panel error-panel" role="alert">
            <h3>Unable to load books</h3>
            <p>{error}</p>
            <p className="hint">
              Make sure the Express API is running on port 5000.
            </p>
          </div>
        )}

        {!loading && !error && books.length === 0 && (
          <div className="message-panel">
            <p>No books are currently available in the library.</p>
          </div>
        )}

        {!loading && !error && books.length > 0 && (
          <div className="book-grid">
            {books.map((book) => (
              <BookCard
                key={`${book.title}-${book.author}`}
                book={book}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
