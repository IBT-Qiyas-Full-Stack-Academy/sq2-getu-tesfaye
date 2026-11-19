import { IsString, IsInt, Min, Max, IsNumber, Validate  } from "class-validator";
import { NoTestValidator } from "../../common/validators/no-test-validator";



export class CreateOrderDto {
    @IsString()
    @Validate(NoTestValidator)
    product: string;

    @IsInt()
    @Min(1)
    @Max(100)
    quantity: number;

    @IsNumber()
    @Min(0)
    price: number;
}