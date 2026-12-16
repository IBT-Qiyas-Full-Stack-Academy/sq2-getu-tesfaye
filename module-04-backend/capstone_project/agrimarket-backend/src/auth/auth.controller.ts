
import { Body, Controller, HttpCode, HttpStatus, Post, Get, } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import type { SafeUser } from '../users/user.model';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { LoginResult } from './auth.service';
import { CurrentUser } from './decorators/current-user.decorators';
import type { AuthUser } from './auth-user.interface';
import { Public } from './decorators/public.decorators';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}


  @Public()
  @Post('register')
  @Throttle({ default: { limit: 10, ttl: 60000 } })
  register(@Body() dto: RegisterDto): Promise<SafeUser> {
    return this.authService.register(dto);
  }
  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @Throttle({ default: { limit: 5, ttl: 60000 } })
  login(@Body() dto: LoginDto): Promise<LoginResult> {
    return this.authService.login(dto);
  }
  @Get('me')
  me(@CurrentUser() user: AuthUser): SafeUser {
    return this.authService.me(user.id);

  }
}