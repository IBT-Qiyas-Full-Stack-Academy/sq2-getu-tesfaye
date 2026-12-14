import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import {ConfigModule} from '@nestjs/config'
import {ThrottlerModule, ThrottlerGuard} from '@nestjs/throttler'
import { APP_GUARD } from '@nestjs/core';
import { HealthController } from './health.controller';
import { RequestLoggerMiddleware } from './common/middleware/request-logger-middleware';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';



@Module({
  imports: [ConfigModule.forRoot({isGlobal: true}),
  ThrottlerModule.forRoot([{ttl: 6000, limit: 100}]),
  UsersModule,
  AuthModule,
  ],
  controllers: [HealthController],
  providers: [{provide: APP_GUARD, useClass: ThrottlerGuard}]
  
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestLoggerMiddleware).forRoutes('{*splat}');
  }
}
