import { EventsController } from "./events.controller";
import { EventsService } from "./events.service";
import { Module,NestModule, MiddlewareConsumer} from "@nestjs/common";
import { LoggerMiddleware } from "../common/middleware/logger/logger.middleware";
import { TimingInterceptor } from "../common/interceptors/timing-interceptors";



@Module({
  controllers: [EventsController],
  providers: [EventsService, TimingInterceptor],
})
export class EventsModule implements NestModule{
  configure(consumer: MiddlewareConsumer) {
    consumer
    .apply(LoggerMiddleware)
    .forRoutes(EventsController);
  }
}
  