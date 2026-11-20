import { Injectable } from '@nestjs/common';
import { PinoLogger } from 'nestjs-pino';
import { ClsService } from 'nestjs-cls';

@Injectable()
export class EventsService {
  constructor(
    private readonly logger: PinoLogger,
    private readonly cls: ClsService,
  ) {
    this.logger.setContext(EventsService.name);
  }

  findAll() {
    const requestId = this.cls.getId();

    this.logger.info(
      {
        requestId,
        action: 'find_all_events',
      },
      'Fetching all events',
    );

    return [
      {
        id: 1,
        title: 'Technology Conference',
      },
      {
        id: 2,
        title: 'Developer Meetup',
      },
    ];
  }
}