
import { Injectable, CanActivate, ExecutionContext } from "@nestjs/common";

@Injectable()
export class AuthGuard implements CanActivate {
    canActivate(content: ExecutionContext): boolean {
        return true;
    }
}