import { Link } from "react-router-dom";
import Dishes from "./data/Dishes";

function Menu({cart, setCart}) {
    return (
        <main>
            <h1>Our Menu</h1>
            {Dishes.map((dish) => (
                <article key={dish.id}>
                    <img src={dish.image} alt={dish.name}
                    className="dish-image"/>

                    <h3>{dish.name}</h3>
                    <p>{dish.description}</p>
                    <p>{dish.price} ETB</p>

                    <ul>
                        {dish.ingredients.map((ingredient) => (
                            <li key={ingredient}>{ingredient}</li>
                        ))}
                    </ul>
                    <Link to={`/menu/${dish.id}`}>view Details</Link>
                    <button onClick={() => setCart([...cart,  { ...dish, quantity: 1}])}>Add to cart</button>

                </article>
            ))}

        </main>
            
            
        
    );
}
export default Menu;