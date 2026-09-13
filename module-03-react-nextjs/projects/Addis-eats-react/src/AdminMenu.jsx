import { useState, useEffect } from "react";

function AdminMenu() {

    const [dishes, setDishes] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState("");
    const [editingDish, setEditingDish] = useState(null);
   
    

    useEffect(() => {
        fetch("/menu-data.json")
          .then((response) => response.json())
          .then((data) => {
            setDishes(data);
        });
 }, []);
 
 useEffect(() => {
    localStorage.setItem("addis-eats-dishes", JSON.stringify(dishes));
}, [dishes]);

   function handleSubmit(e) {
    e.preventDefault();
    
    const newDish = { id: Date.now(), name: name, price: Number(price), description: description, image: image};

    setDishes([...dishes, newDish]); setName(""); setPrice(""); setDescription(""); setImage("");}

    function handleUpdate() { 
    setDishes(
     dishes.map((dish) =>
     dish.id === editingDish.id ? editingDish : dish )  );

    setEditingDish(null);
}


function handleDelete(id) {
    const confirmDelete = window.confirm("Are you sure you want to delete this dish?");

    if (confirmDelete) {
        const updatedDishes = dishes.filter((dish) => dish.id !== id);

        setDishes(updatedDishes);
    }
}

 
    return (
        <div className="admin-menu-page">
            <h1>Manage Menu</h1>


            <button className="add-dish-button" onClick={() => setShowForm(true)}>Add new Dish</button>

            {showForm && (
                <form className="dish-form" onSubmit={handleSubmit}>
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
        

            {editingDish && (
                <div className="edit-dish">
                    <h2>Edit Dish</h2>
  
     <input value={editingDish.name}  onChange={(e) =>   setEditingDish({  ...editingDish,   name:e.target.value})}/>
 <br/>
    <input value={editingDish.price}  onChange={(e) =>  setEditingDish({...editingDish,    price: e.target.value})} />
<br/>
     <input value={editingDish.description} onChange={(e) => setEditingDish({   ...editingDish,  description: e.target.value})} />
<br/>
     <input value={editingDish.image} onChange={(e) => setEditingDish({...editingDish, image: e.target.value})}/>  
     <br/>
     <button type="button" onClick={handleUpdate}> Update Dish</button>
 </div>
 )}
            
    
      {dishes.map((dish) => (
            <div key={dish.id} className="admin-dish-card">
              <img className="admin-dish-image" src={dish.image} alt={dish.name}/>

        <h3>{dish.name}</h3>
        <p>{dish.description}</p>
        <p>price: {dish.price} ETB</p>

        <button onClick={() => setEditingDish(dish)}> Edit  </button>

        <button onClick={() => handleDelete(dish.id)}>  Delete </button>
    </div>
))}
        </div>
    );
}
export default AdminMenu;