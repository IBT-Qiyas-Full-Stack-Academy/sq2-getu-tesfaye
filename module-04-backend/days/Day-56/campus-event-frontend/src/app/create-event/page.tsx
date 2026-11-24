

"use client";

import { useState } from "react";

export default function CreateEventPage() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [location, setLocation] = useState("");
    const [eventDate, setEventDate] = useState("");
    const [category, setCategory] = useState("");

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        console.log({
            title,
            description,
            location,
            eventDate,
            category,
        });
    }

    return (
        <main className="min-h-screen bg-gray-50 px-6 py-12">
            <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 shadow-md">

                <h1 className="mb-2 text-3xl font-bold text-gray-900">
                    Create Campus Event
                </h1>

                <p className="mb-8 text-gray-600">
                    Fill in the details to create a new event.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="mb-2 block font-medium">
                            Event Title
                        </label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                            className="w-full rounded-lg bg-gray-100 p-3 text-black outline-none focus:ring-2 focus:ring-green-600"
                            placeholder="Enter event title"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block font-medium">
                            Description
                        </label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                            rows={4}
                            className="w-full rounded-lg bg-gray-100 p-3 text-black outline-none focus:ring-2 focus:ring-green-600"
                            placeholder="Describe your event"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block font-medium">
                            Location
                        </label>
                        <input
                            type="text"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            required
                            className="w-full rounded-lg bg-gray-100 p-3 text-black outline-none focus:ring-2 focus:ring-green-600"
                            placeholder="Enter event location"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block font-medium">
                            Event Date
                        </label>
                        <input
                            type="date"
                            value={eventDate}
                            onChange={(e) => setEventDate(e.target.value)}
                            required
                            className="w-full rounded-lg bg-gray-100 p-3 text-black outline-none focus:ring-2 focus:ring-green-600"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block font-medium">
                            Category
                        </label>
                        <input
                            type="text"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            required
                            className="w-full rounded-lg bg-gray-100 p-3 text-black outline-none focus:ring-2 focus:ring-green-600"
                            placeholder="e.g. Technology, Education"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full rounded-lg bg-green-700 py-3 font-semibold text-white transition hover:bg-green-800"
                    >
                        Create Event
                    </button>

                </form>
            </div>
        </main>
    );
}
