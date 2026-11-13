
import { Dish } from './dish.types';

export const DISH_REPOSITORY = 'DISH_REPOSITORY';

export interface DishRepository {
  findAll(): Dish[];

  findById(id: number): Dish | undefined;

  findByRestaurantId(restaurantId: number): Dish[];

  create(dish: Omit<Dish, 'id'>): Dish;
}