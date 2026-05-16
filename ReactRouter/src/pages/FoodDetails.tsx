import { useParams } from "react-router-dom";
import { foods } from "../data/foods";

function FoodDetails() {
    const { id } = useParams();

    const food = foods.find((item) => item.id === Number(id));

    if (!food) {
        return <h2>Food not found</h2>;
    }
    
    return(
        <div>
            <h1>{food.name}</h1>
            <p>Price: Rs. {food.price}</p>
        </div>
    );
}

export default FoodDetails;