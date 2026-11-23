import { getEvents } from "@/services/eventService";
import EventCard from "@/components/EventCard";

export default async function Home() {

  try {
    const events = await getEvents();
    return (
      <main>
        <h1>campus events</h1>
        <h2>get events from backend</h2>

        {events.length === 0 ? (<p>no events found</p> ) : 
        (events.map((event) => (
          <EventCard 
          key={event.id}
          title={event.title}
          description={event.description} />
            
        )))}
        
      </main>
    );
  }
  catch (error) {

    console.error("full fetch error:", error);
    console.error("fetch error cause:", error instanceof Error ? error.cause : error);
    return (
      <main>
        <h1>campus events</h1>
        <p>no response from backend</p>
        <p>{error instanceof Error ? error.message : String(error)}</p>
      </main>
    );
  }
}
  