import { IsIn } from "class-validator";
import { OrderStatus } from "../order-status.enum";

export class UpdateOrderStatusDto {
    @IsIn([
        OrderStatus.Accepted,
        OrderStatus.Rejected,
        OrderStatus.Delivered,
        OrderStatus.Cancelled
    ])
    status:OrderStatus;

}