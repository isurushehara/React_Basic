import type { Note } from "../types/note";

type Props = {
    notes: Note[];
    onDelete: (id: number) => void;
};

function NoteList({ notes, onDelete }: Props) {
    return (
        <ul>
            {notes.map((note) => (
                <li key={note.id}>
                    {note.text}
                    <button onClick={() => onDelete(note.id)}>
                        Delete
                    </button>
                </li>
            ))}
        </ul>
    );
}

export default NoteList;

