import { Body, Controller, ParseUUIDPipe, Post, Get, Patch, Param, } from "@nestjs/common";
import { UpdateOrderStatusDto } from "./dto/update-order-status.dto";
import type { AuthUser } from "../auth/auth-user.interface";
import { OrdersService } from "./orders.service";
import { Roles } from "../auth/decorators/roles.decorators";
import { CreateOrderDto } from "./dto/create-order.dto";
import { CurrentUser } from "../auth/decorators/current-user.decorators";
import type { Order } from "./order.model";
import { Role } from "../users/user-role.enum";


@Controller('orders')
export class OrdersController {
    constructor(private readonly ordersService: OrdersService) {}

    @Post()
    @Roles(Role.Buyer)
    create(@Body() dto : CreateOrderDto,  @CurrentUser() user: AuthUser): Order {
        return this.ordersService.create(dto, user.id);
    }
    @Get()
    findAll(@CurrentUser() user: AuthUser): Order[] {
        return this.ordersService.findAll(user);
    }
    @Get(':id')
    findOne(@Param('id', ParseUUIDPipe)id: string, @CurrentUser() user: AuthUser): Order {
        return this.ordersService.findOne(id, user);
    }
    @Patch(':id/status')
    @Roles(Role.Farmer, Role.Buyer) 
    UpdateStatus(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() dto: UpdateOrderStatusDto,
        @CurrentUser() user: AuthUser,
    ): Order {
        return this.ordersService.updateStatus(id, dto.status, user);
    }
}