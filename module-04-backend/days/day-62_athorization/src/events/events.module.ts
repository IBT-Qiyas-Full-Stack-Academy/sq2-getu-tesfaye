
import { Module } from "@nestjs/common";

import { EventsController } from "./events.controller";
import { EventsService } from "./events.service";
import { EventPolicy } from "./events.policy";

import { SessionsService } from "./sessions/sessions.service";

@Module({
  controllers: [
    EventsController,
  ],

  providers: [
    EventsService,
    EventPolicy,
    SessionsService,
  ],
})
export class EventsModule {}