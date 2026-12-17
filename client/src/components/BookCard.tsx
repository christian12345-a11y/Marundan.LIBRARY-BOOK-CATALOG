import type { Book } from "../types/books";

interface BookCardProps {
  book: Book;
}

function BookCard({ book }: BookCardProps) {
  const isAvailable = book.availability === "Available";

  return (

    <div className="book-card">
      <div className="card-top">
        <h2>{book.title}</h2>
      </div>

      <div className="book-detail">
        <span >AUTHOR: </span>
        <span >{book.author}</span>
      </div>

      <div className="book-detail">
        <span >GENRE: </span>
        <span>{book.genre}</span>
      </div>

      <div className="book-detail">
        <span >AVAILABILITY: </span>
        <span className={`availability ${isAvailable ? "available" : "unavailable"}`}>
          {book.availability}
        </span>
      </div>
    </div>
  );
}

export default BookCard;
