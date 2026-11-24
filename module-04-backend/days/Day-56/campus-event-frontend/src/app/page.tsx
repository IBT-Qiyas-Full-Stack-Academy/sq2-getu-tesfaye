
import { getEvents } from "@/services/eventService";
import EventCard from "@/components/EventCard";

export default async function Home() {
  try {
    const events = await getEvents();

    return (
      <main className="px-8 py-6">
        <h1 className="text-2xl font-bold text-center mb-4">
          Campus Events
        </h1>

        <h2 className="text-lg font-semibold mb-6">
          Get Events From Backend
        </h2>

        {events.length === 0 ? (
          <p>No events found</p>
        ) : (
          <div className="flex flex-wrap gap-4">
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
      <main className="px-8 py-6">
        <h1 className="text-2xl font-bold">
          Campus Events
        </h1>
        <p>Unable to load events. Please try again later.</p>
      </main>
    );
  }
}
