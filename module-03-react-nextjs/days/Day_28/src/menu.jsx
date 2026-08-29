import { useState } from "react";
import { dishes, categories } from "./data";
import CategoryBar from "./CategoryBar";
import OrderForm from "./OrderForm";

export default function Menu() {
  const [category, setCategory] = useState("All");
  const [counts, setCounts] = useState({});

  const filtered =
    category === "All" ? dishes : dishes.filter((d) => d.category === category);

  function addOne(id) {
    setCounts({ ...counts, [id]: (counts[id] || 0) + 1 });
  }

  const total = dishes.reduce((sum, d) => sum + (counts[d.id] || 0) * d.price, 0);

  return (
    <div className="menu-wrap">
      <CategoryBar categories={categories} selected={category} onSelect={setCategory} />

      {filtered.map((d) => (
        <div key={d.id} className="dish-card">
          <img src={d.image} alt={d.name} />
          <div className="dish-info">
            <h4>{d.name}</h4>
            <span>{d.price} ETB · qty: {counts[d.id] || 0}</span>
          </div>
          <button className="add-btn" onClick={() => addOne(d.id)}>Add</button>
        </div>
      ))}

      <h3 className="total">Total: {total} ETB</h3>

      <OrderForm />
    </div>
  );
}