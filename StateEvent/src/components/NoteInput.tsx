import { useState } from "react";

type Props = {
    onAdd: (title: string) => void;
};

function NoteInput({ onAdd }: Props) {
    const [input, setInput] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!input.trim()) return;

        onAdd(input);
        setInput("");
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter note"
            />
            <button type="submit">Add</button>
        </form>
    );
}

export default NoteInput;