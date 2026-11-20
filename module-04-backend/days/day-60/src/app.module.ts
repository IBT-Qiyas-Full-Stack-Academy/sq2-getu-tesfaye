
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { LoggerModule } from 'nestjs-pino';
import { ClsModule } from 'nestjs-cls';
import { randomUUID } from 'node:crypto';

import { loggingConfig } from './common/logging/logging.config';

import { EventsModule } from './events/events.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    LoggerModule.forRoot(loggingConfig),

    ClsModule.forRoot({
      middleware: {
        mount: true,
        generateId: true,

        idGenerator: (request) => {
          const incomingId = request.headers['x-request-id'];

          return (
            typeof incomingId === 'string' &&
            incomingId.length > 0
          )
            ? incomingId
            : randomUUID();
        },
      },
    }),

    EventsModule,
    UsersModule,
  ],
})
export class AppModule {}
