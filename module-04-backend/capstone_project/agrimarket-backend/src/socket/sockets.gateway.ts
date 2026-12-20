
import { Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import {
  OnGatewayConnection,
  OnGatewayDisconnect,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { JwtPayload } from '../auth/jwt-payload.interface';
import { UsersService } from '../users/users.service';

@WebSocketGateway()
export class SocketsGateway implements OnGatewayConnection, OnGatewayDisconnect {
  private readonly logger = new Logger(SocketsGateway.name);

  @WebSocketServer()
  private server: Server;

  constructor(
    private readonly jwtService: JwtService,
    private readonly usersService: UsersService,
  ) {}

  handleConnection(client: Socket) {
    const token = this.readToken(client);

    if (!token) {
      this.reject(client, 'Token is missing');
      return;
    }

    try {
      const payload = this.jwtService.verify<JwtPayload>(token);

      if (!this.usersService.exists(payload.sub)) {
        this.reject(client, 'User no longer exists');
        return;
      }

      void client.join(`user:${payload.sub}`);
      this.logger.log(`Connected: ${client.id}`);
    } catch {
      this.reject(client, 'Token is not valid');
    }
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Disconnected: ${client.id}`);
  }

  sendToUser(userId: string, event: string, data: unknown) {
    this.server.to(`user:${userId}`).emit(event, data);
  }

  private readToken(client: Socket): string | undefined {
    const authToken: unknown = client.handshake.auth.token;
    if (typeof authToken === 'string') {
      return authToken;
    }

    const header = client.handshake.headers.authorization;
    if (typeof header === 'string' && header.startsWith('Bearer ')) {
      return header.slice(7);
    }
    return undefined;
  }

  private reject(client: Socket, reason: string) {
    this.logger.warn(`Rejected ${client.id}: ${reason}`);
    client.emit('connection_error', { message: reason });
    client.disconnect(true);
  }
}