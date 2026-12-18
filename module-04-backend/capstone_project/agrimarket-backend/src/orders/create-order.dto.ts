import { IsInt, IsUUID, Min, Max } from "class-validator";


export class CreateOrderDto {
    @IsUUID()
    product: string;

    @IsInt()
    @Min(1)
    @Max(1000)
    quantity: number;
}