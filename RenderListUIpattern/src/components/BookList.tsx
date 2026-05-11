import type { Book } from "../types/book";
import BookCard from "./BookCard";

type Props = {
  books: Book[];
  onToggle: (id: number) => void;
};

function BookList({ books, onToggle }: Props) {
  // Empty state
  if (books.length === 0) {
    return <p>No books found.</p>;
  }

  return (
    <div>
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}

export default BookList;