
import { OrderStatus } from './order-status.enum';

export interface Order {
  id: string;
  productId: string;
  productName: string;
  buyerId: string;
  farmerId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  status: OrderStatus;
  createdAt: Date;
  updatedAt: Date;
}