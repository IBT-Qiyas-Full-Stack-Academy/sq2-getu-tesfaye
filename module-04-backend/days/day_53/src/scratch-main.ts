
import {
  Order,
  InMemoryOrderRepository,
  OrderService,
} from "./orders";

// 1. Create sample orders
const orders: Order[] = [
  {
    id: 101,
    customerName: "Abebe",
    area: "Bole",
    status: "pending",
    dishes: [{ name: "Doro Wat", price: 30000 }],
    total: 30000,
  },
  {
    id: 102,
    customerName: "Mekdes",
    area: "piassa",
    status: "delivered",
    dishes: [{ name: "Kitfo", price: 25000 }],
    total: 25000,
  },
];

// 2. Create the repository
const repository = new InMemoryOrderRepository(orders);

// 3. Create the service
const service = new OrderService(repository);

// 4. Test the method
console.log("Find order:", service.find(101));
console.log("Delivery fees:", service.feesByArea());
console.log("Customer names:", service.summarise("customerName"));