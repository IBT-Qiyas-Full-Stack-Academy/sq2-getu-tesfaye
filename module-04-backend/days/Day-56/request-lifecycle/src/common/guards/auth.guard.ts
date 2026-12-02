
import { Injectable, CanActivate, ExecutionContext } from "@nestjs/common";

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(ctx: ExecutionContext): boolean {
    const required = this.reflector.getAllAndOverride(
      ROLES_KEY, [ctx.getHandler(), ctx.getClass()],
    );
    if (!required?.length) return true;

    const req = ctx.switchToHttp().getRequest();
    const user = req.user;
    const allowed = required.some(
      (role) => user.roles.includes(role),
    );

    if (!allowed) {
      throw new ForbiddenException('Insufficient role');
    }
    return true;
  }
}