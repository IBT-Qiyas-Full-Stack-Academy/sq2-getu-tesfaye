
import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { AuthUser } from '../auth/auth-user.interface';
import { SocketsGateway } from '../socket/sockets.gateway';
import { ProductsService } from '../products/products.service';
import { Role } from '../users/user-role.enum';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrderStatus } from './order-status.enum';
import { Order } from './order.model';


@Injectable()
export class OrdersService {
  private readonly orders = new Map<string, Order>();

  private readonly nextSteps: Record<OrderStatus, OrderStatus[]> = {
    [OrderStatus.Pending]: [
      OrderStatus.Accepted,
      OrderStatus.Rejected,
      OrderStatus.Cancelled,
    ],
    [OrderStatus.Accepted]: [OrderStatus.Delivered],
    [OrderStatus.Rejected]: [],
    [OrderStatus.Delivered]: [],
    [OrderStatus.Cancelled]: [],
  };

  constructor(
    private readonly productsService: ProductsService,
    private readonly socketsGateway: SocketsGateway,
  ) {}

  create(dto: CreateOrderDto, buyerId: string): Order {
    const product = this.productsService.findOne(dto.product);

    if (product.quantity < dto.quantity) {
      throw new BadRequestException('Not enough stock');
    }

    const order: Order = {
      id: randomUUID(),
      productId: product.id,
      productName: product.name,
      buyerId,
      farmerId: product.farmerId,
      quantity: dto.quantity,
      unitPrice: product.price,
      totalPrice: Math.round(product.price * dto.quantity * 100) / 100,
      status: OrderStatus.Pending,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.orders.set(order.id, order);

    this.socketsGateway.sendToUser(order.farmerId, 'order:new', order);
    return order;
  }

  findAll(user: AuthUser): Order[] {
    const allOrders = [...this.orders.values()];

    if (user.role === Role.Admin) {
      return allOrders;
    }
    return allOrders.filter(
      (order) => order.buyerId === user.id || order.farmerId === user.id,
    );
  }

  findOne(id: string, user: AuthUser): Order {
    const order = this.orders.get(id);
    const canSee =
      order &&
      (user.role === Role.Admin ||
        order.buyerId === user.id ||
        order.farmerId === user.id);

    if (!order || !canSee) {
      throw new NotFoundException('Order not found');
    }
    return order;
  }

  updateStatus(id: string, newStatus: OrderStatus, user: AuthUser): Order {
    const order = this.findOne(id, user);
    const isFarmer = user.role === Role.Farmer;

    const statusesForThisRole = isFarmer
      ? [OrderStatus.Accepted, OrderStatus.Rejected, OrderStatus.Delivered]
      : [OrderStatus.Cancelled];

    if (!statusesForThisRole.includes(newStatus)) {
      throw new ForbiddenException('Your role cannot set this status');
    }

    if (!this.nextSteps[order.status].includes(newStatus)) {
      throw new BadRequestException(
        `Cannot change order from ${order.status} to ${newStatus}`,
      );
    }

    if (newStatus === OrderStatus.Accepted) {
      this.productsService.reduceStock(order.productId, order.quantity);
    }

    order.status = newStatus;
    order.updatedAt = new Date();

    const otherUserId = isFarmer ? order.buyerId : order.farmerId;
    this.socketsGateway.sendToUser(otherUserId, 'order:updated', order);
    return order;
  }
}