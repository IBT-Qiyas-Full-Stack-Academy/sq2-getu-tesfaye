import { getEventById } from "@/services/eventService";

export default async function EventDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    const event = await getEventById(Number(id));

    return (
        <main className="p-8">
            <div className="max-w-3xl mx-auto bg-white p-8 shadow-md">
                <h1 className="text-3xl font-bold text-black mb-4"> {event.title}  </h1>

                <p className="text-gray-600 mb-6"> {event.description}   </p>

                <p className="mb-2">
                    <strong>Location:</strong> {event.location}
                </p>

                <p className="mb-2">
                    <strong>Date:</strong> {event.eventDate}
                </p>

                <p>
                    <strong>Category:</strong> {event.category}
                </p>
            </div>
        </main>
    );
}