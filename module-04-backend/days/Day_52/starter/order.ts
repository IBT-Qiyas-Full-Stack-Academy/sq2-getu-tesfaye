const deliveryAreas = [
  "bole",
  "kazanchis",
  "sar-bet",
  "piassa",
  "Addis Ababa",
] as const;

type Area = (typeof deliveryAreas)[number];
const myArea: Area = "Addis Ababa";

type OrderStatus = 
  |"pending"
  |"confirmed"
  |"preparing"
  |"out_for_delivery"
  | "delivered";


const currentStatus: OrderStatus = "delivered";

type Dish = {
  name: string;
  price: number;
};

type Order = {
  readonly id: number;
  customerName: string;
  area: Area;
  status: OrderStatus;
  dishes: Dish[];
  telebirrPhone?: string;
  total: number;
};

function deliveryFee(order: Order): number {
    if (order.total > 50000) {
        return 0;
    }

    if (order.area === "bole") {
        return 4000;
    }
    return 6000;
};

function statusMessage(status: OrderStatus): string {
  switch (status) {
    case "pending":
      return "Your order is waiting for confirmation.";

    case "confirmed":
      return "Your order has been confirmed.";

    case "preparing":
      return "Your food is being prepared.";

    case "out_for_delivery":
      return "Your order is on the way.";

    case "delivered":
      return "Your order has been delivered.";

    default: {
      const exhaustiveCheck: never = status;
      return exhaustiveCheck;
    }
  }
}

const formatETB = (amountInSantim: number): string => {
  return new Intl.NumberFormat("en-ET", {
    style: "currency",
    currency: "ETB"
  }).format(amountInSantim / 100);
};

function receipt(order: Order): string {
  const dishesText = order.dishes
    .map(dish => `${dish.name}: ${formatETB(dish.price)}`)
    .join("\n");

  return `
    Order ID: ${order.id}
    Customer: ${order.customerName}
    Area: ${order.area}
    Status: ${statusMessage(order.status)}

    Dishes:
    ${dishesText}

    Subtotal: ${formatETB(order.total)}
    Delivery Fee: ${formatETB(deliveryFee(order))}
    Total: ${formatETB(order.total + deliveryFee(order))}
  `;
}