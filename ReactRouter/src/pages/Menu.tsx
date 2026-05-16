import { Link } from "react-router-dom";
import { foods } from "../data/foods";

function Menu() {
    return (
        <div>
            <h1>Menu</h1>

            {foods.map((food) => (
                <div key={food.id} style={{border: "1px solid gray", marginBottom: "10px", padding: "10px", }}>
                    <h3>{food.name}</h3>
                    <p>Rs. {food.price}</p>

                    <Link to={`/food/${food.id}`}>View Details</Link>
                </div>
            ))}
        </div>
    );
}

export default Menu;