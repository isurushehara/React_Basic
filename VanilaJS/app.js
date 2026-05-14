function App() {
    return (
        <div>
            <h1>Simple React App</h1>
            <p>This is React program with vanila JS.</p>
        </div>
    );
}

const root = ReactDOM.createRoot(
    document.getElementById("root")
);

root.render(<App />);

