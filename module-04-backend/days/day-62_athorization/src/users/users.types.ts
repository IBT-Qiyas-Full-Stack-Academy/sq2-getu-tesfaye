
import { Role } from "../common/enums/role.enums";

export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
};