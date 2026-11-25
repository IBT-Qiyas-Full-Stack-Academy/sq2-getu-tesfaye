
import { Injectable } from '@nestjs/common';

export interface User {
  id: number;
  email: string;
  passwordHash: string;
  roles: string[];
  refreshTokenHash: string | null;
}

@Injectable()
export class UsersService {
  private users: User[] = [];
  private nextId = 1;

  findByEmail(email: string): User | undefined {
    return this.users.find(
      (user) => user.email.toLowerCase() === email.toLowerCase(),
    );
  }

  findById(id: number): User | undefined {
    return this.users.find((user) => user.id === id);
  }

  create(data: {
    email: string;
    passwordHash: string;
  }): User {
    const user: User = {
      id: this.nextId++,
      email: data.email.toLowerCase(),
      passwordHash: data.passwordHash,
      roles: ['student'],
      refreshTokenHash: null,
    };

    this.users.push(user);

    return user;
  }

  setRefreshTokenHash(
    id: number,
    hash: string | null,
  ): void {
    const user = this.findById(id);

    if (user) {
      user.refreshTokenHash = hash;
    }
  }
}