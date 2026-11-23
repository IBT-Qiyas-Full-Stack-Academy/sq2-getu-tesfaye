
type EventCardProps = {
    title: string;
    description: string
};
export default function EventCard({title, description}: EventCardProps) {
    return (
        <div>
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    );
}