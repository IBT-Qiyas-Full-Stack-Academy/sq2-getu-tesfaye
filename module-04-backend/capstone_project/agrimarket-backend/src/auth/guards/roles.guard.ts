import { ExecutionContext, ForbiddenException, Injectable, CanActivate } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { Role } from "../../users/user-role.enum";
import { ROLES_KEY } from "../decorators/roles.decorators";
import { AuthUser } from "../auth-user.interface";



@Injectable()
export class RolesGuard implements CanActivate {
    constructor(private readonly reflector: Reflector) {}

    canActivate(context: ExecutionContext): boolean {
        const requiredRoles = this. reflector.getAllAndOverride<Role[] | undefined>(
            ROLES_KEY, [context.getHandler(), context.getClass()],
        );
        if (!requiredRoles) {
            return true;
        }
        const {user} = context.switchToHttp().getRequest<{user? :AuthUser}>();
        if (!user || !requiredRoles.includes(user.role)) {
            throw new ForbiddenException('you do not have permission');
        } 
        return true;

        
    }
}