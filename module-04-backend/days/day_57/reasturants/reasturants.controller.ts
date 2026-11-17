import { Controller } from '@nestjs/common';
import {controller, get, res, delete, post, body, params, query, http HttpCode, HttpStatus, NotFoundException,} from '@nestjs/common';
import {response} from 'express';
import { ReasturantsService } from './reasturants.service';

@Controller('reasturants')
export class ReasturantsController {
    constructor(private readonly service: RestaurantsService) {}

  @Get()
  findAll(@Query('sort') sort?: string) {
    return this.service.findAll(sort);
  }

  @Post()
  create(
    @Body() body: { name: string; totalSantim: number },
    @Res() res: Response,
  ) {
    const restaurant = this.service.create(body);

    return res
      .location(`/api/v1/restaurants/${restaurant.id}`)
      .status(HttpStatus.CREATED)
      .json(restaurant);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    const restaurant = this.service.findOne(Number(id));

    if (!restaurant) {
      throw new NotFoundException('Restaurant not found');
    }

    return restaurant;
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    this.service.remove(Number(id));
  }
}
