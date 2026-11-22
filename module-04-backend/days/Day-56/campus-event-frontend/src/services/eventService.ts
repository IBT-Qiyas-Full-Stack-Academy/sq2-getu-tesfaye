import { Event } from "@/types/event";

const API_URL = 'http://localhost:3000/api';


export async function getEvents(): Promise<Event[]> {
    const response = await fetch(`${API_URL}/events`);

    if (!response) {
        throw new Error("failed to fetch events");
    }
    return (await response).json();
}