
import "./globals.css";
import Navbar from "@/components/Navbar";
import { Suspense } from "react";

export const metadata = {
    title: "shegger wheels",
    description: "find the perfect car for the next trip.",
};

export default function RootLayout({children}) {
    return (
        <html lang="en">
            <body>
                <Navbar />
                {children}
            </body>
        </html>
    );
}