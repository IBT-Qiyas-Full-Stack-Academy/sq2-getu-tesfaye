
import Link from "next/link";

type EventCardProps = {
  id: string;
  title: string;
  description: string;
};

export default function EventCard({ id, title, description }: EventCardProps) {
  return (
    <div className="aspect-square w-72 shrink-0 max-w-72 bg-green-100 p-5 shadow-sm flex flex-col justify-between hover:shadow-lg hover:scale-105 transition-all duration-200">
      <Link href={`/events/${id}`}>
        <h3 className="text-xl font-bold text-black mb-3">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </Link>

      <Link
        className="bg-blue-600 text-white text-center rounded p-2 hover:bg-blue-700"
        href={`/events/${id}/edit`}
      >
        Edit
      </Link>
    </div>
  );
}