
"use client";

import useSWR from "swr";
import Link from "next/link";
import DishCard from "../../components/DishCard";

const fetcher = async (url) => {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Failed to load dishes");
    }

    return response.json();
};

export default function MenuClient({ selectedCategory }) {

    const { data: dishes, error,  isLoading, } = useSWR("/api/dishes", fetcher, {revalidateOnFocus: true, });

    const categories = [
        "All",
        "Special",
        "Pizza",
        "Burgers",
        "Drinks",
    ];

    if (isLoading) {
        return <p>Loading dishes...</p>;
    }

    if (error) {
        return <p>Could not load dishes. Please try again.</p>;
    }

    const filteredDishes =  selectedCategory === "All" ? dishes : dishes.filter(  (dish) => dish.category === selectedCategory );

    return (
        <div className="page">
            <div className="page-heading">
                <h1>Our Menu</h1>
                <p>Explore delicious food from Addis Eats.</p>
            </div>

            <div className="category-buttons">
                {categories.map((category) => (
                    <Link
                        key={category}
                        href={category === "All"
                                ? "/menu"
                                : `/menu?category=${category}`}
                        className={
                            selectedCategory === category
                                ? "active-category"
                                : "" } 
                                >  {category} </Link>

                ))}
            </div>

            {filteredDishes.length === 0 ? (
                <div className="empty">
                    <h2>No dishes found.</h2>
                    <p>
                        There are no dishes in the {selectedCategory} category.
                    </p>
                </div>
            ) : (
                <div className="dish-grid">
                    {filteredDishes.map((dish) => (
                        <DishCard key={dish.id} dish={dish} />
                    ))}
                </div>
            )}
        </div>
    );
}
