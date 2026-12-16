
import {
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { randomUUID } from 'crypto';
import { SafeUser, User } from './user.model';
import { Role } from './user-role.enum';

interface NewUser {
  name: string;
  email: string;
  password: string;
  role: Role;
}

@Injectable()
export class UsersService implements OnModuleInit {
  private readonly logger = new Logger(UsersService.name);
  private readonly users = new Map<string, User>();

  constructor(private readonly config: ConfigService) {}

  async onModuleInit() {
    const email = this.config.get<string>('ADMIN_EMAIL');
    const password = this.config.get<string>('ADMIN_PASSWORD');

    if (!email || !password) {
      this.logger.warn('ADMIN_EMAIL or ADMIN_PASSWORD is missing. No admin created.');
      return;
    }

    await this.create({ name: 'Admin', email, password, role: Role.Admin });
    this.logger.log('Admin user created');
  }

  async create(data: NewUser): Promise<SafeUser> {
    const email = data.email.toLowerCase();
    const passwordHash = await bcrypt.hash(data.password, 10);

    if (this.findByEmail(email)) {
      throw new ConflictException('Email already used');
    }

    const user: User = {
      id: randomUUID(),
      name: data.name,
      email,
      passwordHash,
      role: data.role,
      createdAt: new Date(),
    };
    this.users.set(user.id, user);
    return this.toSafeUser(user);
  }

  findByEmail(email: string): User | undefined {
    const wanted = email.toLowerCase();
    return [...this.users.values()].find((user) => user.email === wanted);
  }

  findById(id: string): SafeUser {
    const user = this.users.get(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return this.toSafeUser(user);
  }

  findAll(): SafeUser[] {
    return [...this.users.values()].map((user) => this.toSafeUser(user));
  }
  exists(id: string) :boolean {
    return this.users.has(id);
  }

  private toSafeUser(user: User): SafeUser {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
    };
  }
}