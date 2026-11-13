import { Module } from '@nestjs/common';

import { DishesController } from './dishes.controller';
import { DishesService } from './dishes.Service';

import { DISH_REPOSITORY } from './dish.repository';
import { InMemoryDishRepository } from './in-memory-dish.repository';

@Module({
  controllers: [DishesController],
  providers: [
    DishesService,
    {
      provide: DISH_REPOSITORY,
      useClass: InMemoryDishRepository,
    },
  ],
})
export class DishesModule {}