
import { ConflictException, Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

export type Role = 'user' | 'staff';

export interface User {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
  role: Role;
}

@Injectable()
export class UsersService {
  private users: User[] = [
    {
      id: 1,
      name: 'Staff Admin',
      email: 'staff@example.com',
      passwordHash: bcrypt.hashSync('StaffPassword123', 12),
      role: 'staff',
    },
  ];

  findByEmail(email: string) {
    return this.users.find((user) => user.email === email);

    
  }

  create(data: Omit<User, 'id'>) {
    const existingUser = this.findByEmail(data.email);

    if (existingUser) {
        throw new ConflictException('email already registerd');
    }


    const user: User = { id: this.users.length + 1, ...data };
    this.users.push(user);
    return user;
  }
}