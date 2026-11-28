
import {
  Injectable,
  NotFoundException,
} from "@nestjs/common";

import { randomUUID } from "crypto";

import { Session } from "./session.model";
import { CreateSessionDto } from "./dto/create-session.dto";
import { UpdateSessionDto } from "./dto/update-session.dto";

@Injectable()
export class SessionsService {
  private sessions: Session[] = [];

  create(
    eventId: string,
    dto: CreateSessionDto,
  ): Session {
    const session: Session = {
      id: randomUUID(),
      eventId,
      title: dto.title,
      description: dto.description,
      startTime: dto.startTime,
      endTime: dto.endTime,
    };

    this.sessions.push(session);

    return session;
  }

  findById(
    sessionId: string,
  ): Session {
    const session = this.sessions.find(
      (item) => item.id === sessionId,
    );

    if (!session) {
      throw new NotFoundException(
        "Session not found",
      );
    }

    return session;
  }

  findByEventId(
    eventId: string,
  ): Session[] {
    return this.sessions.filter(
      (session) =>
        session.eventId === eventId,
    );
  }

  update(
    sessionId: string,
    dto: UpdateSessionDto,
  ): Session {
    const session = this.findById(sessionId);

    Object.assign(session, dto);

    return session;
  }

  delete(
    sessionId: string,
  ): void {
    const session = this.findById(sessionId);

    this.sessions = this.sessions.filter(
      (item) => item.id !== session.id,
    );
  }

  deleteByEventId(
    eventId: string,
  ): void {
    this.sessions = this.sessions.filter(
      (session) =>
        session.eventId !== eventId,
    );
  }
}