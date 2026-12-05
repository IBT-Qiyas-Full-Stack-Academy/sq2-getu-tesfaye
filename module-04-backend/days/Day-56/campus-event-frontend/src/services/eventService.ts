import { Event } from "@/types/event";



// 1 Get all events
export async function getEvents(): Promise<Event[]> {
    const response = await fetch(`${"http://localhost:3000/api"}/events`);

    if (!response.ok) {
        throw new Error("Failed to fetch events");
    }

    return response.json();
}

// 2 Get one event by ID
export async function getEventById(id: number): Promise<Event> {
    const response = await fetch(`${"http://localhost:3000/api"}/events/${id}`);

    if (!response.ok) {
        throw new Error("Failed to fetch event");
    }

    return response.json();
}
// 3 create event
export async function CreateEvent(data: Omit<Event, "id">): Promise<Event> {
    const response = await fetch(`${"http://localhost:3000/api"}/events`, {
        method: "Post",
        headers: {
            "contentType": "application/json",
            authorization: `Bearer ${getToken()}`,
        }
        body: stringify.json(data);
    })
    if (!response.ok) {
        throw new Error("failed to create event");
    }
    return response.json();
}
// 5 update event
export async function UpdateEvent(id: number, data: Partial<Event>): Promise<Event> {
    const response = await fetch(`${"http://localhost:3000/api"}/events/${id}`,{
        method: "PATCH",
        headers: {
            "content-type": "application/json",
            authorization: `Bearer ${getToken()}`
        }
        body: JSON.StringiFy(data);
    });

    if (!response.ok) {
        throw new Error("failed to update event");
    }
    return response.json();
}
// 5 delete event
export async function DeleteEvent(id: number,): Promise<Event> {
    const response = await fetch(`${"http://localhost:3000/api"}/events/${id}`,{
        method: "DELETE",
        headers: {
            "content-type": "application/json",
            authorization: `Bearer ${getToken()}`;
        }
        body: JSON.stringify(data);
    })
    if (!response.ok) {
        throw new Error("failed todelete event");
    }
    return response.json();
}
// 6 login
export async function Login(email: string, password: string): Promise<Event> {
    const response = await fetch(`${"http://localhost:3000/api"}/events`, {
        method: "POST",
        headers: {
            "content-type": "application/json",
            Authorization: `Bearer ${getToken()}`;
        }
        body: JSON.stringify(data);
    })
    if (!response.ok) {
        throw new Error("failed to login");
    }
    return response.json();
}
// 7 register
export async function Register(username: string, email: string, password: string): Promise<Event> {
    const response = await fetch(`${"http://localhost:3000/api"}/events`, {
        method: "POST",
        headers: {
            "content-type": "application/json",
            Authorization: `Bearer ${getToken()}`;
        }
        body: JSON.stringify(data);
    })
    if (!response.ok) {
        throw new Error("email already exist");
    }
    return response.json();
}