import { Event } from "@/types/event";

export function getToken() {
   return localStorage.getItem("token");
}

// 1 Get all events
export async function getEvents(): Promise<Event[]> {
    const response = await fetch(`${"http://localhost:3000/api"}/events`);
        

    if (!response.ok) {
        throw new Error("Failed to fetch events");
    }

    return response.json();
}

// 2 Get one event by ID
export async function getEventById(id: string): Promise<Event> {
    const response = await fetch(`${"http://localhost:3000/api"}/events/${id}`)

    if (!response.ok) {
        throw new Error("Failed to fetch event");
    }

    return response.json();
}
// 3 create event

export async function CreateEvent(data: Omit<Event, "id">): Promise<Event> {
    const response = await fetch(`${"http://localhost:3000/api"}/events`, {
        method: "POST",
        headers: { "Content-Type": "application/json", authorization: `Bearer ${getToken()}` },
        body: JSON.stringify(data)
    });
    if (!response.ok) {
        throw new Error("failed to create event");
    }
    return response.json();
}
// 5 update event
export async function updateEvent(id: string, data: Partial<Event>): Promise<Event> {
    const response = await fetch(`${"http://localhost:3000/api"}/events/${id}`,{
        method: "PATCH",
        headers: {  "Content-Type": "application/json", authorization: `Bearer ${getToken()}` },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        throw new Error("failed to update event");
    }
    return response.json();
}
// 5 delete event
export async function deleteEvent(id: string,): Promise<void> {
    const response = await fetch(`${"http://localhost:3000/api"}/events/${id}`,{
        method: "DELETE",
        headers: {  Authorization: `Bearer ${getToken()}`  },
        
    })
    if (!response.ok) {
        throw new Error("failed to delete event");
    }
}
// 6 login
export async function Login(email: string, password: string): Promise<any> {
    const response = await fetch(`${"http://localhost:3000/api"}/auth/login`, {
        method: "POST",
        headers: {"content-type": "application/json" },
        body: JSON.stringify({email, password}),
    })
    if (!response.ok) {
        throw new Error("failed to login");
    }
    const result = await response.json();
    localStorage.setItem("token", result.access_token);
    localStorage.setItem("role", result.role);
    window.dispatchEvent(new CustomEvent("auth-change"));
    return result;
}
// 7 register
export async function Register(name: string, email: string, password: string): Promise<any> {
    const response = await fetch(`${"http://localhost:3000/api"}/auth/register`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({name, email, password}),
    })
    if (!response.ok) {
        throw new Error("email already exist");
    }
    return response.json();
}
// 8 logout 
export async function Logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.dispatchEvent(new CustomEvent("auth-change"));
}

export async function loginWithGoogle(credential: string) {
    const response = await fetch(`http://localhost:3000/api/auth/google`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential }),
    });

    if (!response.ok) {
        throw new Error("Google login failed");
    }

    const result = await response.json();
    localStorage.setItem("token", result.access_token);
    localStorage.setItem("role", result.role);
    window.dispatchEvent(new CustomEvent("auth-change"));
    return result;
}