
import { Injectable } from "@nestjs/common";

import { Role } from "../common/enums/role.enum";
import { Event } from "./event.model";

@Injectable()
export class EventPolicy {
  canManageEvent(
    user: any,
    event: Event,
  ): boolean {
    if (user.role === Role.ADMIN) {
      return true;
    }

    if (user.role === Role.ORGANIZER) {
      return user.id === event.organizerId;
    }

    return false;
  }

  canCreateEvent(user: any): boolean {
    return (
      user.role === Role.ADMIN ||
      user.role === Role.ORGANIZER
    );
  }
}