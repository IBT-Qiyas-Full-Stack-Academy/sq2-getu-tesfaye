import { Event } from "@/types/event";

const API_URL = "http://localhost:3000/api";

// Get all events
export async function getEvents(): Promise<Event[]> {
    const response = await fetch(`${API_URL}/events`);

    if (!response.ok) {
        throw new Error("Failed to fetch events");
    }

    return response.json();
}

// Get one event by ID
export async function getEventById(id: number): Promise<Event> {
    const response = await fetch(`${API_URL}/events/${id}`);

    if (!response.ok) {
        throw new Error("Failed to fetch event");
    }

    return response.json();
}