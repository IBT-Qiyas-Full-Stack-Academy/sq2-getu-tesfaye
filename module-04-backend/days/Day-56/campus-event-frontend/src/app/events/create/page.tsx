
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CreateEvent } from "../../../services/eventService";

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
      setMessage("Failed to create event. Are you logged in?");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow">
        <h1 className="text-2xl font-bold mb-4 text-center">Create Event</h1>

        <input
          className="w-full border border-gray-300 rounded p-2 mb-3"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="w-full border border-gray-300 rounded p-2 mb-3"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          className="w-full border border-gray-300 rounded p-2 mb-3"
          type="date"
          value={eventDate}
          onChange={(e) => setEventDate(e.target.value)}
        />

        <input
          className="w-full border border-gray-300 rounded p-2 mb-3"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <input
          className="w-full border border-gray-300 rounded p-2 mb-3"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <label className="flex items-center gap-2 mb-4">
          <input
            type="checkbox"
            checked={isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
          />
          Published
        </label>

        <button
          className="w-full bg-blue-600 text-white rounded p-2 hover:bg-blue-700"
          onClick={handleCreate}
        >
          Create
        </button>

        <p className="text-red-600 text-center mt-3">{message}</p>
      </div>
    </div>
  );
}