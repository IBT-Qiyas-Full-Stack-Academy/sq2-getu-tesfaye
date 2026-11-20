
import {
  Controller,
  Post,
  Body,
  BadRequestException,
  UnauthorizedException,
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiSecurity,
} from '@nestjs/swagger';

import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';

@ApiTags('Events')
@ApiSecurity('api-key')
@Controller('events')
export class EventsController {
  constructor(
    private readonly eventsService: EventsService,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Create a new campus event',
    description: 'Creates an event using the supplied event information.',
  })
  @ApiResponse({
    status: 201,
    description: 'Event created successfully',
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid event information',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized request',
  })
  @ApiResponse({
    status: 409,
    description: 'Event already exists',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal server error',
  })
  createEvent(@Body() dto: CreateEventDto) {
    return this.eventsService.createEvent(dto);
  }
}