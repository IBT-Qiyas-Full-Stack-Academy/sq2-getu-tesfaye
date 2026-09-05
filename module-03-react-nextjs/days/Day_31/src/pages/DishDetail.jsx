
import { useParams, Link } from "react-router-dom";
import  {useCart}  from "../CartContext";
import  dishes  from "../data/dishes";

export default function DishDetail() {
  const { id } = useParams(); // a nerve carrying the URL's signal in
  const { addItem } = useCart();
  const dish = dishes.find((d) => d.id === id);

  if (!dish) {
    return (
      <section>
        <p>Dish not found.</p>
        <Link to="/menu">Back to menu</Link>
      </section>
    );
  }

  return (
    <section>
      <h1>{dish.name}</h1>
      <p>{dish.category}</p>
      <p>${dish.price}</p>
      <button onClick={() => addItem(dish)}>Add to cart</button>
    </section>
  );
}