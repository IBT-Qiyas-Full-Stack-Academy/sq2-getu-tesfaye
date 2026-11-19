import { Injectable, BadRequestException} from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrdersService {
    private stock = 10;

  private orders: CreateOrderDto[] = [];

  createOrder(createOrderDto: CreateOrderDto) {

    if (createOrderDto.quantity > this.stock) {
      throw new BadRequestException(  'Not enough products in stock',
      );
    }

    this.stock = this.stock - createOrderDto.quantity;

    this.orders.push(createOrderDto);

    return {
      message: 'Order created successfully',
      order: createOrderDto,
      remainingStock: this.stock,
    };
  }

  findAll() {
    return this.orders;
  }
}
