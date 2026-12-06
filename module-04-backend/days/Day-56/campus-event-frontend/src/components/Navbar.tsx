
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Logout } from "@/services/eventService";

export default function Navbar() {
    const router = useRouter();
    const pathname = usePathname();
    const [role, setRole] = useState("");
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    function readPocket() {
        setRole(localStorage.getItem("role") || "");
        setIsLoggedIn(localStorage.getItem("token") !== null);
    }

    useEffect(() => {
        readPocket();
    }, [pathname]);

    useEffect(() => {
        window.addEventListener("auth-change", readPocket);
        return () => {
            window.removeEventListener("auth-change", readPocket);
        };
    }, []);

    function handleLogout() {
        Logout();
        router.push("/login");
    }

    const linkStyle =
        "px-3 py-2 rounded-lg text-white/90 hover:bg-white/20 hover:text-white transition";

    return (
        <nav className="sticky top-0 z-50 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 shadow-lg">
            <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
                <Link href="/" className="text-2xl font-extrabold text-white tracking-wide">
                    🎓 Campus Events
                </Link>

                <div className="flex items-center gap-2">
                    <Link className={linkStyle} href="/">Home</Link>
                    <Link className={linkStyle} href="/events">Events</Link>

                    {role === "admin" && (
                        <Link className={linkStyle} href="/events/create">Create events</Link>
                    )}

                    {!isLoggedIn && (
                        <>
                            <Link className={linkStyle} href="/login">Login</Link>
                            <Link
                                className="px-4 py-2 rounded-lg bg-white text-purple-700 font-semibold hover:bg-yellow-300 transition"
                                href="/register"
                            >
                                Register
                            </Link>
                        </>
                    )}

                    {isLoggedIn && (
                        <button
                            className="px-4 py-2 rounded-lg bg-white text-purple-700 font-semibold hover:bg-yellow-300 transition"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    )}
                </div>
            </div>
        </nav>
    );
}