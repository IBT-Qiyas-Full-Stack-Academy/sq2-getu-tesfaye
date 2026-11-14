
export interface Event {
    id: string;
    title: string;
    description: string;
    eventDate: string;
    location: string;
    isPublished: boolean;
    category: string;
}
export type EventStatus = "upcoming"| "ongoing" | "completed";