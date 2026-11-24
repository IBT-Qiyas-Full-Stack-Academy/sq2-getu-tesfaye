import Link from "next/link";

type EventCardProps = {
    id: number;
  title: string;
  description: string;
};

export default function EventCard({
    id,
  title,
  description,
}: EventCardProps) {
  return (
    <Link href={`/events/${id}`}>
    <div className="aspect-square w-72 shrink-0 max-w-72 bg-green-100 p-5 shadow-sm flex flex-col justify-center hover:shadow-lg hover:scale-105 transition-all duration-200">
      <h3 className="text-xl font-bold text-black mb-3">
        {title}
      </h3>

      <p className="text-gray-600">
        {description}
      </p>
    </div>
    </Link>
  );
}
