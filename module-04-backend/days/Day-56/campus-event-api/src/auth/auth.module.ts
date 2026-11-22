
import { Module } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtModule } from "@nestjs/jwt";

@Module({
    imports: [
        JwtModule.registerAsync({
            inject: [ConfigService],
            useFactory: (config: ConfigService) => ({
                secret: config.get<string>('jwt_secret'),
                signOptions: {
                    expiresIn: '1hr',
                }
            })
        })
    ],
    providers: [],
    exports: [JwtModule],
})
export class AuthModule {}
