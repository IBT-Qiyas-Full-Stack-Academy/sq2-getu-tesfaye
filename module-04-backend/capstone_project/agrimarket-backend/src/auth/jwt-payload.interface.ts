import { Role } from "../users/user-role.enum";

export interface JwtPayload {
    sub: string;
    role: Role;
};