
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { logout } from "@/services/eventService";
import { useEffect, useState } from "react";

export default function Navbar() {
    const router = useRouter();
    const [role, setRole] = useState("");
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        setRole(localStorage.getItem("role") || "");
        setIsLoggedIn(localStorage.getItem("token") !== null);
    }, []);

    function handleLogout() {
        logout();
        setRole("");
        setIsLoggedIn(false);
        router.push("/login");
    }

    return (
        <nav className="flex items-center justify-between bg-black p-8 py-4">
            <h1 className="text-xl font-bold text-white">campus Events</h1>

            <div className="flex gap-4 text-white">
                <Link className="hover:text-yellow-400" href="/">Home</Link>
                <Link className="hover:text-yellow-400" href="/events">Events</Link>
                {role === "admin" && (
                    <Link className="hover:text-yellow-400" href="/events/create">Create events</Link>)}

                {!isLoggedIn && (
                    <>
                        <Link className="hover:text-yellow-400" href="/login">Login</Link>
                        <Link className="hover:text-yellow-400" href="/register">Signup</Link>
                    </>
                )}
                {isLoggedIn && (
                    <button className="hover:text-yellow-400" onClick={handleLogout}>Logout</button>
                )}
            </div>
        </nav>
    );
}