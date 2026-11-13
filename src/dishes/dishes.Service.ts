
import { Inject,Injectable, NotFoundException,} from '@nestjs/common';
import {DISH_REPOSITORY,DishRepository,} from './dish.repository';
import { Dish } from './dish.types';
import { CreateDishDto } from './create-dish.dto';


@Injectable()
export class DishesService {
  private readonly existingRestaurantIds = new Set([1, 2, 3, 4]);

  constructor(
    @Inject(DISH_REPOSITORY)
    private readonly dishRepository: DishRepository,
  ) {}

  findAll(): Dish[] {
    return this.dishRepository.findAll();
  }

  findOne(id: number): Dish {
    const dish = this.dishRepository.findById(id);

    if (!dish) {
      throw new NotFoundException(`Dish ${id} not found`);
    }

    return dish;
  }

  findByRestaurantId(restaurantId: number): Dish[] {
    return this.dishRepository.findByRestaurantId(restaurantId);
  }

  create(dto: CreateDishDto): Dish {
    if (!this.existingRestaurantIds.has(dto.restaurantId)) {
      throw new NotFoundException(
        `Restaurant ${dto.restaurantId} not found`,
      );
    }

    return this.dishRepository.create(dto);
  }
}