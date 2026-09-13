import { useState, useEffect } from "react";

function AdminMenu() {

    const [dishes, setDishes] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState("");

    useEffect(() => {
        fetch("/menu-data.json")
          .then((response) => response.json())
          .then((data) => {
            setDishes(data);
        });
 }, []);

   function handleSubmit(e) {
    e.preventDefault();
    
    const newDish = {
        id: Date.now(),
        name: name,
        price: Number(price),
        description: description,
        image: image
    };
    setDishes([...dishes, newDish]);
    setName("");
    setPrice("");
    setDescription("");
    setImage("");
   }

 
    return (
        <div>
            <h1>Manage Menu</h1>

            <button onClick={() => setShowForm(true)}>Add new Dish</button>
            {showForm && (
                <form onSubmit={handleSubmit}>
                    <label>Dish name:</label>
                    <input placeholder="Dish name" value={name} 
                    onChange={(e) => setName(e.target.value)}/>
                    <br/>
                    <label>Dish price:</label>
                    <input placeholder="price" value={price}
                    onChange={(e) => setPrice(e.target.value)}/>
                    <br/>
                    <label>dish Description</label>
                    <input placeholder="description" value={description}
                    onChange={(e) => setDescription(e.target.value)}/>
                    <br/>
                    <label>Image path</label>
                    <input placeholder="image" value={image} 
                    onChange={(e) => setImage(e.target.value)} />

                    <br/>
                    <button type="submit">Add Dish</button>
                    <button type="button" onClick={() => setShowForm(false)}>cancel</button>
                    </form>
                    
            )}
        
            

            {dishes.map((dish) => (
                <div key={dish.id}>
                    <img src={dish.image} alt={dish.name}/>
                         
                    <h3>{dish.name}</h3>
                    <p>{dish.description}</p>
                    <p>price: {dish.price} ETB</p>
                    </div>

            ))}
        </div>
    );
}
export default AdminMenu;