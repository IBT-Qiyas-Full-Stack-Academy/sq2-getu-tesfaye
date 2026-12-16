
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { SafeUser } from '../users/user.model';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { JwtPayload } from './jwt-payload.interface';

export interface LoginResult {
  accessToken: string;
  user: SafeUser;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  register(dto: RegisterDto): Promise<SafeUser> {
    return this.usersService.create(dto);
  }

  async login(dto: LoginDto): Promise<LoginResult> {
    const user = this.usersService.findByEmail(dto.email);
    const passwordIsCorrect = user
      ? await bcrypt.compare(dto.password, user.passwordHash)
      : false;

    if (!user || !passwordIsCorrect) {
      throw new UnauthorizedException('Wrong email or password');
    }

    const payload: JwtPayload = { sub: user.id, role: user.role };
    const accessToken = await this.jwtService.signAsync(payload);

    return { accessToken, user: this.usersService.findById(user.id) };
  }
  me(userId: string): SafeUser {
    return this.usersService.findById(userId);
  }
}