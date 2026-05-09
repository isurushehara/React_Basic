import { useState } from "react";
import NoteInput from "./components/NoteInput";
import NoteList from "./components/NoteList";
import type { Note } from "./types/note";

function App() {
  const [notes, setNotes] = useState<Note[]>([]);

  // Add note
  const addNote = (text: string) => {
    const newNote: Note = {
      id: Date.now(),
      text,
    };

    setNotes((prev) => [...prev, newNote]);
  };

  // Delete note
  const deleteNote = (id: number) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Notes App</h1>

      <NoteInput onAdd={addNote} />
      <NoteList notes={notes} onDelete={deleteNote} />
    </div>
  );
}

export default App;