
import {
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";

import { JwtService } from "@nestjs/jwt";
import * as bcrypt from "bcryptjs";

import { UsersService } from "../../users/users.service";
import { RegisterDto } from "../dto/register.dto";
import { LoginDto } from "../dto/login.dto";
import { User } from "../../users/user.model";

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const user = await this.usersService.create(dto);

    return this.usersService.toPublicUser(user);
  }

  async login(dto: LoginDto) {
    const user =
      this.usersService.findByEmail(dto.email);

    if (!user) {
      throw new UnauthorizedException(
        "Invalid email or password",
      );
    }

    const passwordIsValid =
      await bcrypt.compare(
        dto.password,
        user.password,
      );

    if (!passwordIsValid) {
      throw new UnauthorizedException(
        "Invalid email or password",
      );
    }

    return this.generateToken(user);
  }

  generateToken(user: User) {
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    const accessToken =
      this.jwtService.sign(payload);

    return {
      access_token: accessToken,
      user: this.usersService.toPublicUser(user),
    };
  }
}