import Link from "next/link"

export default function Navbar() {
    return (
        <nav className="flex items-center justify-between  bg-black p-8 py-4 ">
            <h1 className="text-xl font-bold text-white">campus Events</h1>
            <div className="flex gap-4 bg-black text-white hover:text-yellow-400">
                <Link href="/">Home</Link>
                <Link href="/events">Events</Link>
                <Link href="/create events">Create events</Link>
            </div>
        </nav>
    );
}