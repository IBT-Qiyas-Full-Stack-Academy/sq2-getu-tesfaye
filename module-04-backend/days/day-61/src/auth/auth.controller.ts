
import {
  Body,
  Controller,
  Get,
  Post,
  Req,
} from '@nestjs/common';

import {
  ApiBearerAuth,
  ApiTags,
} from '@nestjs/swagger';

import { AuthService } from './auth.service';

import {
  RegisterDto,
  LoginDto,
  RefreshDto,
} from './auth.dto';

import { Public } from './public.decorator';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly auth: AuthService,
  ) {}

  // REGISTER
  @Public()
  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.auth.register(
      dto.email,
      dto.password,
    );
  }

  // LOGIN
  @Public()
  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.auth.login(
      dto.email,
      dto.password,
    );
  }

  // PROFILE
  @ApiBearerAuth()
  @Get('me')
  me(@Req() req: any) {
    return this.auth.getProfile(req.user);
  }

  // REFRESH
  @Public()
  @Post('refresh')
  refresh(@Body() dto: RefreshDto) {
    return this.auth.refresh(dto.refreshToken);
  }

  // LOGOUT
  @Public()
  @Post('logout')
  logout(@Body() dto: RefreshDto) {
    return this.auth.logout(dto.refreshToken);
  }
}