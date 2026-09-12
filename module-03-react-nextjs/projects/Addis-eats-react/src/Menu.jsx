import { Link, useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";


function Menu({cart, setCart, favorites, setFavorites}) {

    const [search, setSearch] = useState("");

    
    const [searchParams, setSearchParams] = useSearchParams();
    const urlCategory = searchParams.get("category");
   const [category, setCategory] = useState(urlCategory || "All");

    const [dishes, setDishes] = useState([]);
    
    const [loading, setLoading] =useState(true);

    const [error, setError] = useState("");

    useEffect(() => {
        fetch("/menu-data.json")
        .then((response) => response.json())
        .then((data) => {
            setDishes(data);
            setLoading(false);
        })
        .catch((error) => {
            setError("failed to load dishes.");
            setLoading(false);
        });

    }, []);

    const filteredDishes = dishes.filter((dish) => 
    dish.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || dish.category === category)
);

    return (
        <main>
            <h1>Our Menu</h1>

            {loading && <p>Loading...</p>}

            {error && <p>{error}</p>}

            <input type="search" placeholder="search dishes..." value={search}
            onChange={(e) => setSearch(e.target.value)}></input>

            <div>
                <button onClick={() => {
                    setCategory("All");
                    setSearchParams({category: 'All'});
                }}>All</button>

                <button onClick={() => {
                    setCategory("Special");
                    setSearchParams({ category: "Special"});
                }}>Special</button>

                <button onClick={() => {
                    setCategory("Pizza");
                    setSearchParams({ category: "Pizza"});
                    }}>Pizza</button>
                

                <button onClick={() => {
                    setCategory("Burgers");
                    setSearchParams({category: "Burgers"});
                }}>Burgers</button>

                <button onClick={() => {
                    setCategory("Drinks");
                    setSearchParams({category: "Drinks"});
                }}>Drinks</button>

                <button onClick={() => {
                    setCategory("Vegetables");
                    setSearchParams({category: "Vegetables"});
                }}>Vegetables</button>
            </div>

            {filteredDishes.length === 0 && (
                <p>no dishes found</p>
            )}

           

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

                    <span onClick={() => {
                        if (favorites.some((item) => item.id === dish.ld)) {
                            setFavorites(
                                favorites.filter((item) => item.id !== dish.id)
                            );
                        }else {
                            setFavorites([...favorites, dish]);
                        }
                    }}>{favorites.some((item) => item.id === dish.id) ? "♥" : "♡"}</span>

                    

                    

                </article>
            ))}

        </main>
            
            
        
    );
}
export default Menu;