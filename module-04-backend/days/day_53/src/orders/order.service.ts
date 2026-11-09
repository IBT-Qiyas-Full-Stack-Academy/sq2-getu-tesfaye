
import { Area, deliveryAreas, Order } from "./order.types";
import { OrderNotFoundError } from "./order.errors";
import { OrderRepository } from "./order.repository";

export class OrderService {
  constructor(private readonly repository: OrderRepository) {}

  find(id: number): Order {
    const order = this.repository.byId(id);

    if (order === undefined) {
      throw new OrderNotFoundError(id);
    }

    return order;
  }

  feesByArea(): Record<Area, number> {
    return {
      Bole: 4000,
      kazanchis: 6000,
      "sar-bet": 6000,
      piassa: 6000,
      "Addis-Ababa": 6000,
    };
  }

  summarise<K extends keyof Order>(key: K): Order[K][] {
    return this.repository.all().map((order) => order[key]);
  }
}