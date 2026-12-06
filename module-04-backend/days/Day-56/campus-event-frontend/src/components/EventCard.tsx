
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type EventCardProps = {
  id: string;
  title: string;
  description: string;
};

export default function EventCard({ id, title, description }: EventCardProps) {
  const [role, setRole] = useState("");

  useEffect(() => {
    setRole(localStorage.getItem("role") || "");
  }, []);

  return (
    <div className="w-72 shrink-0 bg-white rounded-2xl shadow-md overflow-hidden flex flex-col hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
      <div className="h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>

      <Link href={`/events/${id}`} className="p-5 flex-1">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-500 line-clamp-3">{description}</p>
      </Link>

      <div className="p-5 pt-0 flex gap-2">
        <Link
          className="flex-1 text-center bg-indigo-600 text-white rounded-lg py-2 font-semibold hover:bg-indigo-700 transition"
          href={`/events/${id}`}
        >
          Details
        </Link>

        {role === "admin" && (
          <Link
            className="flex-1 text-center bg-amber-500 text-white rounded-lg py-2 font-semibold hover:bg-amber-600 transition"
            href={`/events/${id}/edit`}
          >
            Edit
          </Link>
        )}
      </div>
    </div>
  );
}