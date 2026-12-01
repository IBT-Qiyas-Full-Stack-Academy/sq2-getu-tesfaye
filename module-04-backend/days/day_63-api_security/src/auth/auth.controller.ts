
import { Controller, Post } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';

@Controller('auth')
export class AuthController {
  @Throttle({ default: { limit: 5, ttl: 60000 } })
  @Post('login')
  login() {
    return { message: 'Login route' };
  }

  @Throttle({ default: { limit: 3, ttl: 60000 } })
  @Post('register')
  register() {
    return { message: 'Registration route' };
  }

  @Throttle({ default: { limit: 5, ttl: 60000 } })
  @Post('refresh')
  refresh() {
    return { message: 'Refresh route' };
  }
}