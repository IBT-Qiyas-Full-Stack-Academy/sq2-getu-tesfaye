
import {
  Injectable,
  ConflictException,
  NotFoundException,
} from "@nestjs/common";

import * as bcrypt from "bcryptjs";
import { randomUUID } from "crypto";

import { User } from "./user.model";
import { CreateUserDto } from "./dto/create-user.dto";
import { Role } from "../common/enums/role.enum";

@Injectable()
export class UsersService {
  private users: User[] = [];

  constructor() {
    // Seed ADMIN
    this.users.push({
      id: "user-1",
      name: "Campus Admin",
      email: "admin@campus.com",
      password: bcrypt.hashSync("Admin12345", 10),
      role: Role.ADMIN,
    });

    // Seed Organizer 1
    this.users.push({
      id: "user-10",
      name: "Organizer One",
      email: "organizer1@campus.com",
      password: bcrypt.hashSync("Organizer123", 10),
      role: Role.ORGANIZER,
    });

    // Seed Organizer 2
    this.users.push({
      id: "user-20",
      name: "Organizer Two",
      email: "organizer2@campus.com",
      password: bcrypt.hashSync("Organizer123", 10),
      role: Role.ORGANIZER,
    });

    // Seed Student
    this.users.push({
      id: "user-30",
      name: "Student One",
      email: "student@campus.com",
      password: bcrypt.hashSync("Student12345", 10),
      role: Role.STUDENT,
    });
  }

  async create(
    dto: CreateUserDto,
  ): Promise<User> {
    const existingUser = this.findByEmail(dto.email);

    if (existingUser) {
      throw new ConflictException(
        "Email already exists",
      );
    }

    const hashedPassword =
      await bcrypt.hash(dto.password, 10);

    const user: User = {
      id: randomUUID(),
      name: dto.name,
      email: dto.email.toLowerCase(),
      password: hashedPassword,
      role: Role.STUDENT,
    };

    this.users.push(user);

    return user;
  }

  findByEmail(email: string): User | undefined {
    return this.users.find(
      (user) =>
        user.email === email.toLowerCase(),
    );
  }

  findById(id: string): User {
    const user = this.users.find(
      (user) => user.id === id,
    );

    if (!user) {
      throw new NotFoundException(
        "User not found",
      );
    }

    return user;
  }

  findAll(): User[] {
    return this.users;
  }

  toPublicUser(user: User) {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };
  }
}