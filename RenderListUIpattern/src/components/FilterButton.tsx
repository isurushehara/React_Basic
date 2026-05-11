type Props = {
    showRead: boolean;
    onToggle: () => void;
}

function FilterButton({ showRead, onToggle }: Props) {
    return (
        <button onClick={onToggle}>
            {showRead ? "Show All Books" : "Show Read Books"}
        </button>
    );
}

export default FilterButton;