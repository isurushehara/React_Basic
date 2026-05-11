import { useState } from "react";
import type { Book } from "./types/book";
import BookList from "./components/BookList";
import FilterButton from "./components/FilterButton";

function App() {
    const [books, setBooks] = useState<Book[]>([
        {
            id: 1,
            title: "React Basics",
            author: "John",
            isRead: false,
        },
        {
            id: 2,
            title: "TypeScript Guide",
            author: "Sarah",
            isRead: true,
        },
    ]);

    const [showRead, setShowRead] = useState(false);

    // Toggle read status
    const toggleRead = (id: number) => {
        setBooks((prev) =>
            prev.map((book) =>
                book.id === id ? { ...book, isRead: !book.isRead } : book
            )
        );
    };

    // Filter books
    const filteredBooks = showRead ? books.filter((book) => book.isRead): books;

    return (
        <div style={{ padding: "20px" }}>
            <h1>Library App</h1>

            <FilterButton 
                showRead={showRead}
                onToggle={() => setShowRead(!showRead)}
            />

            <BookList books={filteredBooks} onToggle={toggleRead} />

        </div>
    );
}

export default App;