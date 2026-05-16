import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav
            style={{
                display: "flex",
                gap: "10px",
                padding: "10px",
                background: "#ddd",
            }}
        >
            <Link to="/">Home</Link>
            <Link to="/menu">Menu</Link>

        </nav>
    );
}

export default Navbar;