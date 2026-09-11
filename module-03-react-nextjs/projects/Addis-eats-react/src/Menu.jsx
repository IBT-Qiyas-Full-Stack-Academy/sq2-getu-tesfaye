import { Link } from "react-router-dom";
import { useState } from "react";
import Dishes from "./data/Dishes";

function Menu({cart, setCart}) {

    const [search, setSearch] = useState("");

    const [category, setCategory] = useState("All");

    const filteredDishes = Dishes.filter((dish) => 
    dish.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || dish.category === category)
);

    return (
        <main>
            <h1>Our Menu</h1>
            <input type="search" placeholder="search dishes..." value={search}
            onChange={(e) => setSearch(e.target.value)}></input>

            <div>
                <button onClick={() => setCategory("All")}>All</button>
                <button onClick={() => setCategory("Special")}>Special</button>
                <button onClick={() => setCategory("Pizza")}>Pizza</button>
                <button onClick={() => setCategory("Burgers")}>Burgers</button>
                <button onClick={() => setCategory("Drinks")}>Drinks</button>
                <button onClick={() => setCategory("Vegetables")}>Vegetables</button>
            </div>
            {filteredDishes.map((dish) => (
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
                    <br />
                    <button onClick={() => setCart([...cart,  { ...dish, quantity: 1}])}>Add to cart</button>

                </article>
            ))}

        </main>
            
            
        
    );
}
export default Menu;