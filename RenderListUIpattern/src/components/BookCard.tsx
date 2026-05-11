import type { Book } from "../types/book";

type Props = {
  book: Book;
  onToggle: (id: number) => void;
};

function BookCard({ book, onToggle }: Props) {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "10px",
        marginBottom: "10px",
      }}
    >
      <h3>{book.title}</h3>

      <p>Author: {book.author}</p>

      <p>
        Status:
        {book.isRead ? " Read" : " Unread"}
      </p>

      <button onClick={() => onToggle(book.id)}>
        Mark as {book.isRead ? "Unread" : "Read"}
      </button>
    </div>
  );
}

export default BookCard;