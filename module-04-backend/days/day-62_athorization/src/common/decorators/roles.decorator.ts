import { Role } from "../enums/role.enums";
import { SetMetadata } from "@nestjs/common";

export const ROLES_KEY = "roles";

export const Roles = (...roles: Role[]) =>
    SetMetadata(ROLES_KEY, roles);