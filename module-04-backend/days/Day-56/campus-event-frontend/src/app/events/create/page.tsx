
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CreateEvent } from "@/services/eventService";

export default function CreateEventPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [isPublished, setIsPublished] = useState(false);
  const [message, setMessage] = useState("");

  async function handleCreate() {
    try {
      await CreateEvent({
        title,
        description,
        eventDate,
        location,
        category,
        isPublished,
      });
      router.push("/events");
    } catch (error) {
      setMessage("Failed to create event. Are you admin?");
    }
  }

  const inputStyle =
    "w-full border border-gray-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-purple-400 transition";

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-center">
          <h1 className="text-3xl font-extrabold text-white">Create Event</h1>
          <p className="text-indigo-100 mt-1">Add a new campus event</p>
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

          <button
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl p-3 hover:opacity-90 transition"
            onClick={handleCreate}
          >
            Create
          </button>

          {message && (
            <p className="bg-red-50 text-red-600 text-center rounded-lg p-2">{message}</p>
          )}
        </div>
      </div>
    </div>
  );
}