
import { Role } from './user-role.enum';

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: Role;
  createdAt: Date;
}

export type SafeUser = Omit<User, 'passwordHash'>;