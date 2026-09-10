import  { Link, useParams} from "react-router-dom";
import Dishes from "./data/Dishes";

function DishDetail({cart, setCart}) {

    const {id} = useParams();

    const dish = Dishes.find((item) => item.id === Number(id));

    if (!dish) {
        return (
            <main>
                <h2>Dish not found</h2>
                <Link to="/menu">Back to Menu</Link>
            </main>
        );
    }

    return (
        <main>
            <img src={dish.image} alt={dish.name}
            className="dish-image"/>

            <h1>{dish.name}</h1>
            <p>{dish.description}</p>
            <p>{dish.price}</p>
            <button onClick={() => alert(`${dish.name} added to cart`)}>Add to cart</button>

            <h2>ingredients</h2>

            <ul>
                {dish.ingredients.map((ingredient) => (
                    <li key={ingredient}>{ingredient}</li>

                ))}
            </ul>

            <Link to="/menu">Back to Menu</Link>
        </main>
    );
}
    
        
    

export default DishDetail;