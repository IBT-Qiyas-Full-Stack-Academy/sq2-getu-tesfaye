
import { Injectable } from "@nestjs/common";
import { Event } from "../types/event.type";
import { Session } from "../types/session.type";

@Injectable()
export class EventsService {

    private readonly events: Event[] = [
    {
        id: "1",
        title: "Cloud Computing",
        description: "Introduction to cloud computing",
        eventDate: "2027-01-15",
        location: "Main Campus",
        isPublished: true,
        category: "Technology"
    },
    {
        id: "2",
        title: "React Workshop",
        description: "Learn React development",
        eventDate: "2027-02-10",
        location: "Computer Lab",
        isPublished: true,
        category: "Technology"
    },
    {
        id: "3",
        title: "React Workshop",
        description: "Learn React development",
        eventDate: "2027-02-10",
        location: "Computer Lab",
        isPublished: true,
        category: "Technology"
    },
    {
        id: "4",
        title: "React Workshop",
        description: "Learn React development",
        eventDate: "2027-02-10",
        location: "Computer Lab",
        isPublished: true,
        category: "Technology"
    },
    {
        id: "5",
        title: "React Workshop",
        description: "Learn React development",
        eventDate: "2027-02-10",
        location: "Computer Lab",
        isPublished: true,
        category: "Technology"
    }
];

private readonly sessions: Session[] = [
    {
        id: "1",
        eventId: "1",
        title: "Introduction to Cloud",
        startsAt: "2027-01-15T09:00:00",
        endsAt: "2027-01-15T10:00:00",
        room: "Room 101"
    },
    {
        id: "2",
        eventId: "1",
        title: "Cloud Security",
        startsAt: "2027-01-15T10:00:00",
        endsAt: "2027-01-15T11:00:00",
        room: "Room 102"
    },
    {
        id: "3",
        eventId: "1",
        title: "Cloud Security",
        startsAt: "2027-01-15T10:00:00",
        endsAt: "2027-01-15T11:00:00",
        room: "Room 102"

    },
    {
        id: "4",
        eventId: "1",
        title: "Cloud Security",
        startsAt: "2027-01-15T10:00:00",
        endsAt: "2027-01-15T11:00:00",
        room: "Room 102"
    },
    {
        id: "5",
        eventId: "1",
        title: "Cloud Security",
        startsAt: "2027-01-15T10:00:00",
        endsAt: "2027-01-15T11:00:00",
        room: "Room 102"
    }
];
    private readonly eventCategories = [
        "Technology",
        "Sport"
    ];

    findAll() {
        return this.events;
    }
    findUpcoming() {
        return this.events.filter(event => new Date (event.eventDate).getTime() > Date.now())
    }
    findOne(id: string) {
        return this.events.find(event => event.id === id);
    }
    findSession(eventId: string ) {
        return this.sessions.filter(session => session.eventId === eventId);
    }
    findOneSession( eventId: string, sessionId: string) {
        return this.sessions.find(session => session.eventId === eventId && session.id === sessionId)

    }
};