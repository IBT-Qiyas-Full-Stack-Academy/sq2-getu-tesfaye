
import { Role } from '../users/user-role.enum';

export interface AuthUser {
  id: string;
  role: Role;
}