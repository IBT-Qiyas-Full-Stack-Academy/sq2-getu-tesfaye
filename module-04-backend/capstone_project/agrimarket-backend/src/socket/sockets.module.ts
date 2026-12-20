
import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { UsersModule } from '../users/users.module';
import { SocketsGateway } from './sockets.gateway';

@Module({
  imports: [AuthModule, UsersModule],
  providers: [SocketsGateway],
  exports: [SocketsGateway],
})
export class SocketsModule {}