
export interface session {
    id: string;
    eventId: string;
    title: string;
    startsAt: string;
    endsAt: string;
    room: string;

}
export type EventStatus = "upcoming" | "ongoing" | "completed";
