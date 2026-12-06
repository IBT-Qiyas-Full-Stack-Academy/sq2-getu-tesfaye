
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getEventById, updateEvent, deleteEvent } from "@/services/eventService";

export default function EditEventPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [isPublished, setIsPublished] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadEvent() {
      try {
        const event = await getEventById(id);
        setTitle(event.title);
        setDescription(event.description);
        setEventDate(event.eventDate.slice(0, 10));
        setLocation(event.location);
        setCategory(event.category);
        setIsPublished(event.isPublished);
      } catch (error) {
        setMessage("Event not found");
      }
    }
    loadEvent();
  }, [id]);

  async function handleSave() {
    try {
      await updateEvent(id, {
        title,
        description,
        eventDate,
        location,
        category,
        isPublished,
      });
      router.push("/events");
    } catch (error) {
      setMessage("Failed to save. Are you admin?");
    }
  }

  async function handleDelete() {
    try {
      await deleteEvent(id);
      router.push("/events");
    } catch (error) {
      setMessage("Failed to delete. Are you admin?");
    }
  }

  const inputStyle =
    "w-full border border-gray-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-purple-400 transition";

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-amber-500 to-pink-500 p-6 text-center">
          <h1 className="text-3xl font-extrabold text-white">Edit Event</h1>
          <p className="text-amber-100 mt-1">Change or delete this event</p>
        </div>

        <div className="p-6 flex flex-col gap-4">
          <input
            className={inputStyle}
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            className={inputStyle}
            rows={4}
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              className={inputStyle}
              type="date"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
            />

            <input
              className={inputStyle}
              placeholder="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
          </div>

          <input
            className={inputStyle}
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <label className="flex items-center gap-3 text-gray-700">
            <input
              className="w-5 h-5 accent-purple-600"
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
            />
            Published
          </label>

          <div className="flex gap-3">
            <button
              className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl p-3 hover:opacity-90 transition"
              onClick={handleSave}
            >
              Save
            </button>

            <button
              className="flex-1 bg-red-500 text-white font-semibold rounded-xl p-3 hover:bg-red-600 transition"
              onClick={handleDelete}
            >
              Delete
            </button>
          </div>

          {message && (
            <p className="bg-red-50 text-red-600 text-center rounded-lg p-2">{message}</p>
          )}
        </div>
      </div>
    </div>
  );
}