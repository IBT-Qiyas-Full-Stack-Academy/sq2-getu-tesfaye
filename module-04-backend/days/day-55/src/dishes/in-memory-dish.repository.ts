
import { Dish } from './dish.types';
import { DishRepository } from './dish.repository';

export class InMemoryDishRepository implements DishRepository {
  private dishes: Dish[] = [
    { id: 1, restaurantId: 1, name: 'Doro Wat', priceSantim: 30000 },
    { id: 2, restaurantId: 1, name: 'Shiro', priceSantim: 15000 },
    { id: 3, restaurantId: 2, name: 'Kitfo', priceSantim: 45000 },
    { id: 4, restaurantId: 2, name: 'Tibs', priceSantim: 38000 },
    { id: 5, restaurantId: 3, name: 'Beyaynet', priceSantim: 25000 },
    { id: 6, restaurantId: 3, name: 'Firfir', priceSantim: 20000 },
    { id: 7, restaurantId: 4, name: 'Chechebsa', priceSantim: 18000 },
    { id: 8, restaurantId: 4, name: 'Genfo', priceSantim: 12000 },
  ];

  findAll(): Dish[] {
    return this.dishes;
  }

  findById(id: number): Dish | undefined {
    return this.dishes.find((dish) => dish.id === id);
  }

  findByRestaurantId(restaurantId: number): Dish[] {
    return this.dishes.filter(
      (dish) => dish.restaurantId === restaurantId,
    );
  }

  create(newDish: Omit<Dish, 'id'>): Dish {
    const id = Math.max(...this.dishes.map((dish) => dish.id)) + 1;

    const dish: Dish = {
      id,
      ...newDish,
    };

    this.dishes.push(dish);

    return dish;
  }
}