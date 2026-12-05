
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
      setMessage("Failed to save. Are you logged in?");
    }
  }

  async function handleDelete() {
    try {
      await deleteEvent(id);
      router.push("/events");
    } catch (error) {
      setMessage("Failed to delete. Are you logged in?");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow">
        <h1 className="text-2xl font-bold mb-4 text-center">Edit Event</h1>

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
          className="w-full bg-blue-600 text-white rounded p-2 mb-3 hover:bg-blue-700"
          onClick={handleSave}
        >
          Save
        </button>

        <button
          className="w-full bg-red-600 text-white rounded p-2 hover:bg-red-700"
          onClick={handleDelete}
        >
          Delete
        </button>

        <p className="text-red-600 text-center mt-3">{message}</p>
      </div>
    </div>
  );
}