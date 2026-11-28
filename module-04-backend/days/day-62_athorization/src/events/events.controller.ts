
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Req,
  UseGuards,
} from "@nestjs/common";

import { EventsService } from "./events.service";

import { CreateEventDto } from "./dto/create-event.dto";
import { UpdateEventDto } from "./dto/update-event.dto";

import { CreateSessionDto } from "./sessions/dto/create-session.dto";
import { UpdateSessionDto } from "./sessions/dto/update-session.dto";

import { JwtAuthGuard } from "../common/guards/jwt-auth.guard";

@Controller("events")
@UseGuards(JwtAuthGuard)
export class EventsController {
  constructor(
    private readonly eventsService: EventsService,
  ) {}

  // GET /events
  @Get()
  findAll(@Req() req: any) {
    return this.eventsService.findAll(
      req.user,
    );
  }

  // GET /events/:id
  @Get(":id")
  findOne(
    @Param("id") id: string,
    @Req() req: any,
  ) {
    return this.eventsService.findVisibleEvent(
      id,
      req.user,
    );
  }

  // POST /events
  @Post()
  create(
    @Body() dto: CreateEventDto,
    @Req() req: any,
  ) {
    return this.eventsService.create(
      dto,
      req.user,
    );
  }

  // PATCH /events/:id
  @Patch(":id")
  update(
    @Param("id") id: string,
    @Body() dto: UpdateEventDto,
    @Req() req: any,
  ) {
    return this.eventsService.update(
      id,
      dto,
      req.user,
    );
  }

  // DELETE /events/:id
  @Delete(":id")
  delete(
    @Param("id") id: string,
    @Req() req: any,
  ) {
    this.eventsService.delete(
      id,
      req.user,
    );

    return {
      message: "Event deleted successfully",
    };
  }

  // POST /events/:id/sessions
  @Post(":id/sessions")
  createSession(
    @Param("id") id: string,
    @Body() dto: CreateSessionDto,
    @Req() req: any,
  ) {
    return this.eventsService.createSession(
      id,
      dto,
      req.user,
    );
  }

  // GET /events/:id/sessions
  @Get(":id/sessions")
  findSessions(
    @Param("id") id: string,
    @Req() req: any,
  ) {
    return this.eventsService.findSessions(
      id,
      req.user,
    );
  }

  // PATCH /events/:id/sessions/:sessionId
  @Patch(":id/sessions/:sessionId")
  updateSession(
    @Param("id") id: string,
    @Param("sessionId") sessionId: string,
    @Body() dto: UpdateSessionDto,
    @Req() req: any,
  ) {
    return this.eventsService.updateSession(
      id,
      sessionId,
      dto,
      req.user,
    );
  }

  // DELETE /events/:id/sessions/:sessionId
  @Delete(":id/sessions/:sessionId")
  deleteSession(
    @Param("id") id: string,
    @Param("sessionId") sessionId: string,
    @Req() req: any,
  ) {
    this.eventsService.deleteSession(
      id,
      sessionId,
      req.user,
    );

    return {
      message: "Session deleted successfully",
    };
  }
}