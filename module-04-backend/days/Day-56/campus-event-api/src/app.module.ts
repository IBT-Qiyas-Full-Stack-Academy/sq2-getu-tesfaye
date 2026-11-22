import { Module,NestModule, MiddlewareConsumer} from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EventsModule } from './events/events.module';
import { LoggerMiddleware } from './common/middleware/logger/logger.middleware';




@Module({
  imports: [EventsModule],
  controllers: [AppController],
  providers: [AppService],
  
})
export class AppModule implements NestModule{
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware) .forRoutes("events");
  }
}
  