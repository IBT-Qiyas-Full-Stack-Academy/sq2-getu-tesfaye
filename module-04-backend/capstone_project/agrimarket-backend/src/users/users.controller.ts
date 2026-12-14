
import { Controller, Get, Param, ParseUUIDPipe } from '@nestjs/common';
import type { SafeUser } from './user.model';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  findAll(): SafeUser[] {
    return this.usersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string): SafeUser {
    return this.usersService.findById(id);
  }
}