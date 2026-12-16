import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy, } from "@nestjs/passport";
import { UsersService } from "../users/users.service";
import { ConfigService } from "@nestjs/config";
import {Strategy, ExtractJwt} from 'passport-jwt'
import { AuthUser } from "./auth-user.interface";
import { JwtPayload } from "./jwt-payload.interface";


@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(private readonly usersService: UsersService, config: ConfigService) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: config.getOrThrow<string>('JWT_SECRET')
        });
    }
        validate(Payload: JwtPayload) : AuthUser {
            if (!this.usersService.exists(Payload.sub)) {
                throw new UnauthorizedException('users no longer  exists');
            }
            return {id: Payload.sub, role: Payload.role};
        
    }

}