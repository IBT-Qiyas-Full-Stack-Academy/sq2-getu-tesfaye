
import Link from "next/link";
import RequireLogin from "@/components/RequireLogin";
import { getEventById } from "@/services/eventService";

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const event = await getEventById(id);

  const date = new Date(event.eventDate).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <RequireLogin>
      <div className="max-w-2xl mx-auto px-4 py-10">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8">
            <span className="bg-white/20 text-white text-sm rounded-full px-3 py-1">
              {event.category}
            </span>
            <h1 className="text-3xl font-extrabold text-white mt-4">{event.title}</h1>
          </div>

          <div className="p-8 flex flex-col gap-5">
            <p className="text-gray-600">{event.description}</p>

            <div className="flex items-center gap-3 text-gray-800">
              <span className="text-2xl">📅</span>
              <div>
                <p className="text-sm text-gray-400">Date</p>
                <p className="font-semibold">{date}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-gray-800">
              <span className="text-2xl">📍</span>
              <div>
                <p className="text-sm text-gray-400">Location</p>
                <p className="font-semibold">{event.location}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-gray-800">
              <span className="text-2xl">{event.isPublished ? "✅" : "⏳"}</span>
              <div>
                <p className="text-sm text-gray-400">Status</p>
                <p className="font-semibold">
                  {event.isPublished ? "Published" : "Not published yet"}
                </p>
              </div>
            </div>

            <Link
              className="text-center bg-indigo-600 text-white rounded-xl py-3 font-semibold hover:bg-indigo-700 transition"
              href="/events"
            >
              Back to events
            </Link>
          </div>
        </div>
      </div>
    </RequireLogin>
  );
}