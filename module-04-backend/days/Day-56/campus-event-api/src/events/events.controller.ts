import { Controller, Get, Post, Patch, Delete, Param, Query, Body, UseGuards, UseInterceptors } from '@nestjs/common';

import { EventsService } from './events.service';
import {  RolesGuard, } from '../common/guards/role.guard';
import { TimingInterceptor } from '../common/interceptors/timing-interceptors';
import { CreateEventDto } from './dto/create-event.dto';

@UseInterceptors(TimingInterceptor)
@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) { }

  @Get('upcoming')
  findUpcoming() {
    return this.eventsService.findUpcoming();
  }

  @Get('categories')
  findCategories() {
    return this.eventsService.findCategories();
  }

  @Get('published')
  findPublished() {
    return this.eventsService.findPublished();
  }

  @Get('unpublished')
  findUnpublished() {
    return this.eventsService.findUnpublished();
  }
  @Get('pagination')
  findPaginated(
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '5',
  ) {
    return this.eventsService.findPaginated(Number(page), Number(limit));
  }


  @Get('category/:category')
  findByCategory(@Param('category') category: string) {
    return this.eventsService.findByCategory(category);
  }
  

  @Get('search')
  search(@Query('keyword') keyword: string) {
    return this.eventsService.search(keyword);
  }
  @Get("sort/ascending")
  sortByDate() {
    return this.eventsService.sortByDate();
  }
  @Get("sort/descending")
  sortByDateDecending() {
    return this.eventsService.sortByDateDescending();
  }

  @Get(':eventId/sessions/:sessionId')
  findOneSession(
    @Param('eventId') eventId: string,
    @Param('sessionId') sessionId: string,
  ) {
    return this.eventsService.findOneSession(eventId, sessionId);
  }

  @Get(':eventId/sessions')
  findSessions(@Param('eventId') eventId: string) {
    return this.eventsService.findSessions(eventId);
  }
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.eventsService.findOne(id);
  }

  @Get()
  findAll() {
    return this.eventsService.findAll();
  }

  
  @UseGuards(RolesGuard)
  @Post()
  create(@Body() createEventDto: CreateEventDto) {
    return this.eventsService.create(createEventDto);
  }


  @UseGuards(RolesGuard)
  @Patch( ":id")
  update(@Param('id') id: string, @Body() data: Partial<CreateEventDto>) {
    return this.eventsService.update(id, data);

  }
  @UseGuards(RolesGuard)
  @Delete( ':id')
  remove(@Param('id') id: string,) {
    return this.eventsService.remove(id);
  }

}

