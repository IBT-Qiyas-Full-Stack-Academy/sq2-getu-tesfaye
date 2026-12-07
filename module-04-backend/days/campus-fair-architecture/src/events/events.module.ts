
import { Module } from '@nestjs/common';
import { MailModule } from '../mail/mail.module';
import { EventsController } from './events.controller';
import { EventsService } from './events.service';
import { EventPolicy } from './event.policy';

@Module({
  imports: [MailModule],
  controllers: [EventsController],
  providers: [EventsService, EventPolicy],
})
export class EventsModule {}