
import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from "@nestjs/common";

import { randomUUID } from "crypto";

import { Event } from "./event.model";
import { CreateEventDto } from "./dto/create-event.dto";
import { UpdateEventDto } from "./dto/update-event.dto";

import { EventPolicy } from "./events.policy";
import { SessionsService } from "./sessions/sessions.service";

import { CreateSessionDto } from "./sessions/dto/create-session.dto";
import { UpdateSessionDto } from "./sessions/dto/update-session.dto";

import { Role } from "../common/enums/role.enum";

@Injectable()
export class EventsService {
  private events: Event[] = [];

  constructor(
    private readonly eventPolicy: EventPolicy,
    private readonly sessionsService: SessionsService,
  ) {
    // Seed event 1
    this.events.push({
      id: "evt-101",
      title: "Robotics Showcase",
      description: "Campus robotics showcase",
      location: "Addis Ababa",
      eventDate: "2026-12-01",
      category: "Technology",
      isPublished: true,
      organizerId: "user-10",
    });

    // Seed event 2
    this.events.push({
      id: "evt-102",
      title: "Student Art Exhibition",
      description: "Student art exhibition",
      location: "Addis Ababa",
      eventDate: "2026-12-05",
      category: "Art",
      isPublished: true,
      organizerId: "user-20",
    });
  }

  findAll(user: any): Event[] {
    return this.events.filter((event) => {
      if (event.isPublished) {
        return true;
      }

      if (user.role === Role.ADMIN) {
        return true;
      }

      if (
        user.role === Role.ORGANIZER &&
        user.id === event.organizerId
      ) {
        return true;
      }

      return false;
    });
  }

  findById(
    eventId: string,
  ): Event {
    const event = this.events.find(
      (item) => item.id === eventId,
    );

    if (!event) {
      throw new NotFoundException(
        "Event not found",
      );
    }

    return event;
  }

  findVisibleEvent(
    eventId: string,
    user: any,
  ): Event {
    const event = this.findById(eventId);

    if (event.isPublished) {
      return event;
    }

    if (user.role === Role.ADMIN) {
      return event;
    }

    if (
      user.role === Role.ORGANIZER &&
      user.id === event.organizerId
    ) {
      return event;
    }

    throw new NotFoundException(
      "Event not found",
    );
  }

  private assertCanManageEvent(
    user: any,
    event: Event,
  ): void {
    if (
      user.role === Role.STUDENT
    ) {
      throw new ForbiddenException(
        "Students cannot manage events or sessions",
      );
    }

    if (
      user.role === Role.ORGANIZER &&
      user.id !== event.organizerId
    ) {
      throw new NotFoundException(
        "Event not found",
      );
    }

    if (
      !this.eventPolicy.canManageEvent(
        user,
        event,
      )
    ) {
      throw new ForbiddenException(
        "You are not allowed to manage this event",
      );
    }
  }

  create(
    dto: CreateEventDto,
    user: any,
  ): Event {
    if (
      !this.eventPolicy.canCreateEvent(user)
    ) {
      throw new ForbiddenException(
        "You cannot create events",
      );
    }

    const event: Event = {
      id: randomUUID(),
      title: dto.title,
      description: dto.description,
      location: dto.location,
      eventDate: dto.eventDate,
      category: dto.category,
      isPublished: dto.isPublished,
      organizerId: user.id,
    };

    this.events.push(event);

    return event;
  }

  update(
    eventId: string,
    dto: UpdateEventDto,
    user: any,
  ): Event {
    const event = this.findById(eventId);

    this.assertCanManageEvent(
      user,
      event,
    );

    Object.assign(event, dto);

    return event;
  }

  delete(
    eventId: string,
    user: any,
  ): void {
    const event = this.findById(eventId);

    this.assertCanManageEvent(
      user,
      event,
    );

    this.events = this.events.filter(
      (item) => item.id !== eventId,
    );

    this.sessionsService.deleteByEventId(
      eventId,
    );
  }

  createSession(
    eventId: string,
    dto: CreateSessionDto,
    user: any,
  ) {
    const event = this.findById(eventId);

    this.assertCanManageEvent(
      user,
      event,
    );

    return this.sessionsService.create(
      eventId,
      dto,
    );
  }

  findSessions(
    eventId: string,
    user: any,
  ) {
    const event = this.findVisibleEvent(
      eventId,
      user,
    );

    if (!event.isPublished) {
      this.assertCanManageEvent(
        user,
        event,
      );
    }

    return this.sessionsService.findByEventId(
      eventId,
    );
  }

  updateSession(
    eventId: string,
    sessionId: string,
    dto: UpdateSessionDto,
    user: any,
  ) {
    // 1. Find parent event
    const event = this.findById(eventId);

    // 2. Find session
    const session =
      this.sessionsService.findById(
        sessionId,
      );

    // 3. Confirm session belongs
    //    to URL event
    if (session.eventId !== event.id) {
      throw new NotFoundException(
        "Session not found",
      );
    }

    // 4. Check authorization
    this.assertCanManageEvent(
      user,
      event,
    );

    // 5. Update session
    return this.sessionsService.update(
      sessionId,
      dto,
    );
  }

  deleteSession(
    eventId: string,
    sessionId: string,
    user: any,
  ): void {
    // 1. Find parent event
    const event = this.findById(eventId);

    // 2. Find session
    const session =
      this.sessionsService.findById(
        sessionId,
      );

    // 3. Confirm parent relationship
    if (session.eventId !== event.id) {
      throw new NotFoundException(
        "Session not found",
      );
    }

    // 4. Check permission
    this.assertCanManageEvent(
      user,
      event,
    );

    // 5. Delete
    this.sessionsService.delete(
      sessionId,
    );
  }
}