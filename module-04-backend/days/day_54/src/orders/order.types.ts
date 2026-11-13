
export const deliveryAreas = [
    "Bole",
    "piassa",
    "sar-bet",
    "kazanchis",
    "Addis-Ababa"
] as const;

export type Area = (typeof deliveryAreas[number]);

export type OrderStatus = 
| "pending"
| "confirmed"
| "preparing"
| "out_for_delivery"
| "delivered";

export type Dish = {
    name: string;
    price: number;
};

export type Order = {
    readonly id:  number;
    customerName: string;
    area: Area;
    status: OrderStatus;
    dishes: Dish[];
    telebirrPhone?: string;
    total: number;

};


    