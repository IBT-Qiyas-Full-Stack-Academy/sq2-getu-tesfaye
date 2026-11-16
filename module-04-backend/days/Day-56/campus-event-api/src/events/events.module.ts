import { EventsController } from "./events.controller";
import { EventsService } from "./events.service";
import { Module,NestModule, MiddlewareConsumer} from "@nestjs/common";
import { LoggerMiddleware } from "../common/middleware/logger/logger.middleware";



@Module({
  controllers: [EventsController],
  providers: [EventsService],
})
export class EventsModule implements NestModule{
  configure(consumer: MiddlewareConsumer) {
    consumer
    .apply(LoggerMiddleware)
    .forRoutes(EventsController);
  }
}
  