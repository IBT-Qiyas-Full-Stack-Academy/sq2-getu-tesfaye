
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { logout } from "@/services/eventService";

export default function Navbar() {
    const router = useRouter();

    function handleLogout() {
        logout();
        router.push("/login");
    }

    return (
        <nav className="flex items-center justify-between bg-black p-8 py-4">
            <h1 className="text-xl font-bold text-white">campus Events</h1>

            <div className="flex gap-4 text-white">
                <Link className="hover:text-yellow-400" href="/">Home</Link>
                <Link className="hover:text-yellow-400" href="/events">Events</Link>
                <Link className="hover:text-yellow-400" href="/events/create">Create events</Link>
                <Link className="hover:text-yellow-400" href="/login">Login</Link>
                <Link className="hover:text-yellow-400" href="/register">Register</Link>
                <button className="hover:text-yellow-400" onClick={handleLogout}>Logout</button>
            </div>
        </nav>
    );
}