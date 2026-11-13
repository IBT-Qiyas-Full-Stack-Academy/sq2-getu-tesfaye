import { BadRequestException, Body, Controller,Get, Param, ParseIntPipe, Post, Query,} from '@nestjs/common';
import { DishesService } from './dishes.Service';
import { CreateDishDto } from './create-dish.dto';


@Controller('api/dishes')
export class DishesController {
  constructor(private readonly dishesService: DishesService) {}

  @Get()
  findAll(@Query('restaurantId') restaurantId?: string) {
    if (restaurantId === undefined) {
      return this.dishesService.findAll();
    }

    const id = Number(restaurantId);

    if (!Number.isInteger(id) || id < 1) {
      throw new BadRequestException(
        'restaurantId must be a positive integer',
      );
    }

    return this.dishesService.findByRestaurantId(id);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.dishesService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateDishDto) {
    return this.dishesService.create(dto);
  }
}