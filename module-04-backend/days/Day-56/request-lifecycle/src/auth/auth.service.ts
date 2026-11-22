
import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
  ) {}

  async generateToken(userId: number) {
    return this.jwtService.signAsync({
      sub: userId,
    });
  }
}
