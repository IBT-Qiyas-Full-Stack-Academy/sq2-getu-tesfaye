

import { getEvents } from "@/services/eventService";
import EventCard from "@/components/EventCard";

export default async function EventsPage() {
    try {
        const events = await getEvents();

        return (
            <main className="min-h-screen bg-gray-50 px-8 py-10">
                <h1 className="mb-3 text-center text-3xl font-bold text-gray-900">
                    Campus Events
                </h1>

                <p className="mb-10 text-center text-gray-600">
                    Explore all upcoming campus events.
                </p>

                {events.length === 0 ? (
                    <p className="text-center text-gray-500">
                        No events found.
                    </p>
                ) : (
                    <div className="flex flex-wrap justify-center gap-6">
                        {events.map((event) => (
                            <EventCard
                                key={event.id}
                                id={event.id}
                                title={event.title}
                                description={event.description}
                            />
                        ))}
                    </div>
                )}
            </main>
        );
    } catch (error) {
        console.error("Fetch error:", error);

        return (
            <main className="p-8 text-center">
                <p className="text-red-600">
                    Unable to load events. Please try again later.
                </p>
            </main>
        );
    }
}
