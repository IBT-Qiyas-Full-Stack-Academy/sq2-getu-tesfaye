
import { Module } from '@nestjs/common';
import { ProductsModule } from '../products/products.module';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { SocketsModule } from '../socket/sockets.module';

@Module({
  imports: [ProductsModule, SocketsModule],
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrdersModule {}