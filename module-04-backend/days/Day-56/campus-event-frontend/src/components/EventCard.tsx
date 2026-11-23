
type EventCardProps = {
    title: string;
    description: string
};
export default function EventCard({title, description}: EventCardProps) {
    return (
        <div className="rounded-x1 border border-gray-200 bg-white p-5 shadow-sm">
            <h3 className="mb-2 text-x1 font-bold text-black">{title}</h3>
            <p className="text-gray-600">{description}</p>
        </div>
    );
}