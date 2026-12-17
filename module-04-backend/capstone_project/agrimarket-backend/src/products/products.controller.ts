
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import type { AuthUser } from '../auth/auth-user.interface';
import { CurrentUser } from '../auth/decorators/current-user.decorators';
import { Roles } from '../auth/decorators/roles.decorators';
import { Role } from '../users/user-role.enum';
import { CreateProductDto } from './dto/create-products.dto';
import { SearchProductsDto } from './dto/search-products.dto';
import { UpdateProductDto } from './dto/update-products.dto';
import type { Product } from './product.model';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @Roles(Role.Farmer)
  create(@Body() dto: CreateProductDto, @CurrentUser() user: AuthUser): Product {
    return this.productsService.create(dto, user.id);
  }

  @Get()
  findAll(@Query() query: SearchProductsDto): Product[] {
    return this.productsService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string): Product {
    return this.productsService.findOne(id);
  }

  @Patch(':id')
  @Roles(Role.Farmer)
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateProductDto,
    @CurrentUser() user: AuthUser,
  ): Product {
    return this.productsService.update(id, dto, user);
  }

  @Delete(':id')
  @Roles(Role.Farmer, Role.Admin)
  remove(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthUser,
  ): { message: string } {
    this.productsService.remove(id, user);
    return { message: 'Product deleted' };
  }
}