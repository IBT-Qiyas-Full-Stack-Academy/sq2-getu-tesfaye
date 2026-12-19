import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { AuthUser } from '../auth/auth-user.interface';
import { Role } from '../users/user-role.enum';
import { CreateProductDto } from './dto/create-products.dto';
import { SearchProductsDto } from './dto/search-products.dto';
import { UpdateProductDto } from './dto/update-products.dto';
import { Product } from './product.model';
import { UploadsService } from '../file-upload/uploads.service';

@Injectable()
export class ProductsService {
  private readonly products = new Map<string, Product>();
  constructor(
    private readonly uploadsService: UploadsService,
  ) {}

  create(dto: CreateProductDto, farmerId: string): Product {
    const product: Product = {
      id: randomUUID(),
      name: dto.name,
      category: dto.category,
      price: dto.price,
      quantity: dto.quantity,
      location: dto.location,
      description: dto.description,
      farmerId,
      createdAt: new Date(),
    };
    this.products.set(product.id, product);
    return product;
  }

  findAll(query: SearchProductsDto): Product[] {
    let result = [...this.products.values()];

    if (query.search) {
      const text = query.search.toLowerCase();
      result = result.filter((product) =>
        product.name.toLowerCase().includes(text),
      );
    }

    if (query.category) {
      const category = query.category.toLowerCase();
      result = result.filter(
        (product) => product.category.toLowerCase() === category,
      );
    }

    if (query.location) {
      const location = query.location.toLowerCase();
      result = result.filter((product) =>
        product.location.toLowerCase().includes(location),
      );
    }

    const minPrice = query.minPrice;
    if (minPrice !== undefined) {
      result = result.filter((product) => product.price >= minPrice);
    }

    const maxPrice = query.maxPrice;
    if (maxPrice !== undefined) {
      result = result.filter((product) => product.price <= maxPrice);
    }

    return result;
  }

  findOne(id: string): Product {
    const product = this.products.get(id);
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    return product;
  }

  update(id: string, dto: UpdateProductDto, user: AuthUser): Product {
    const product = this.findOne(id);

    if (product.farmerId !== user.id) {
      throw new ForbiddenException('You can change only your own products');
    }

    if (dto.name !== undefined) product.name = dto.name;
    if (dto.category !== undefined) product.category = dto.category;
    if (dto.price !== undefined) product.price = dto.price;
    if (dto.quantity !== undefined) product.quantity = dto.quantity;
    if (dto.location !== undefined) product.location = dto.location;
    if (dto.description !== undefined) product.description = dto.description;

    return product;
  }

    async setImage(
    id: string,
    file: Express.Multer.File,
    user: AuthUser,
  ): Promise<Product> {
    const product = this.findOne(id);

    if (product.farmerId !== user.id) {
      throw new ForbiddenException('You can change only your own products');
    }

    product.imageUrl = await this.uploadsService.saveImage(file);
    return product;
  }
  

  remove(id: string, user: AuthUser): void {
    const product = this.findOne(id);
    const isOwner = product.farmerId === user.id;
    const isAdmin = user.role === Role.Admin;

    if (!isOwner && !isAdmin) {
      throw new ForbiddenException('You can delete only your own products');
    }

    this.products.delete(id);
  }
    reduceStock(id: string, amount: number): void {
    const product = this.findOne(id);

    if (product.quantity < amount) {
      throw new BadRequestException('Not enough stock');
    }

    product.quantity -= amount;
  }
}