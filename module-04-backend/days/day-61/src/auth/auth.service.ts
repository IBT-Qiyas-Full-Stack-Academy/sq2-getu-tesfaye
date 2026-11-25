
import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as argon2 from 'argon2';

import {
  UsersService,
  User,
} from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UsersService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {}

  // REGISTER
  async register(email: string, password: string) {
    const existingUser = this.users.findByEmail(email);

    if (existingUser) {
      throw new ConflictException(
        'Email already registered',
      );
    }

    const passwordHash = await argon2.hash(password);

    const user = this.users.create({
      email,
      passwordHash,
    });

    return {
      id: user.id,
      email: user.email,
      roles: user.roles,
    };
  }

  // GENERATE ACCESS AND REFRESH TOKENS
  private async createTokens(user: User) {
    const payload = {
      sub: user.id,
      email: user.email,
    };

    const accessToken = await this.jwt.signAsync(
      payload,
      {
        secret: this.config.getOrThrow<string>(
          'ACCESS_TOKEN_SECRET',
        ),
        expiresIn: this.config.get<string>(
          'ACCESS_TOKEN_EXPIRES_IN',
          '15m',
        ) as any,
      },
    );

    const refreshToken = await this.jwt.signAsync(
      payload,
      {
        secret: this.config.getOrThrow<string>(
          'REFRESH_TOKEN_SECRET',
        ),
        expiresIn: this.config.get<string>(
          'REFRESH_TOKEN_EXPIRES_IN',
          '7d',
        ) as any,
      },
    );

    user.refreshTokenHash =
      await argon2.hash(refreshToken);

    return {
      accessToken,
      refreshToken,
    };
  }

  // LOGIN
  async login(email: string, password: string) {
    const user = this.users.findByEmail(email);

    if (
      !user ||
      !(await argon2.verify(
        user.passwordHash,
        password,
      ))
    ) {
      throw new UnauthorizedException(
        'Invalid credentials',
      );
    }

    const tokens = await this.createTokens(user);

    return {
      ...tokens,
      user: {
        id: user.id,
        email: user.email,
        roles: user.roles,
      },
    };
  }

  // REFRESH TOKEN
  async refresh(refreshToken: string) {
    if (!refreshToken) {
      throw new UnauthorizedException(
        'Refresh token required',
      );
    }

    let payload: any;

    try {
      payload = await this.jwt.verifyAsync(
        refreshToken,
        {
          secret: this.config.getOrThrow<string>(
            'REFRESH_TOKEN_SECRET',
          ),
        },
      );
    } catch {
      throw new UnauthorizedException(
        'Invalid or expired refresh token',
      );
    }

    const user = this.users.findById(payload.sub);

    if (
      !user?.refreshTokenHash ||
      !(await argon2.verify(
        user.refreshTokenHash,
        refreshToken,
      ))
    ) {
      throw new UnauthorizedException(
        'Refresh token invalid, expired, or already used',
      );
    }

    // Rotate tokens: the old refresh token is replaced.
    const tokens = await this.createTokens(user);

    return tokens;
  }

  // LOGOUT
  async logout(refreshToken: string) {
    if (!refreshToken) {
      return { message: 'Logged out' };
    }

    try {
      const payload: any =
        await this.jwt.verifyAsync(refreshToken, {
          secret: this.config.getOrThrow<string>(
            'REFRESH_TOKEN_SECRET',
          ),
        });

      const user = this.users.findById(payload.sub);

      if (
        user?.refreshTokenHash &&
        await argon2.verify(
          user.refreshTokenHash,
          refreshToken,
        )
      ) {
        this.users.setRefreshTokenHash(
          user.id,
          null,
        );
      }
    } catch {
      // Invalid tokens receive a generic logout response.
    }

    return { message: 'Logged out' };
  }

  // GET PROFILE
  getProfile(authenticatedUser: {
    userId: number;
  }) {
    const user = this.users.findById(
      authenticatedUser.userId,
    );

    if (!user) {
      throw new UnauthorizedException();
    }

    return {
      id: user.id,
      email: user.email,
      roles: user.roles,
    };
  }
}