import { getEvents } from "@/services/eventService";

export default async function Home() {

  try {
    const events = await getEvents();
    return (
      <main>
        <h1>campus events</h1>
        <h2>get events from backend</h2>

        {events.length === 0 ? (<p>no events found</p> ) : 
        (events.map((event) => (
          <div key={event.id}>
            <h3>{event.title}</h3>
            <p>{event.description}</p>
          </div>
          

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
  