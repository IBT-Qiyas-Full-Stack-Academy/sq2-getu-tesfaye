
import "./globals.css";

export const metadata = {
    title: "shegger wheels",
    description: "find the perfect car for the next trip.",
};

export default function RootLayout({children}) {
    return (
        <html lang="en">
            <body>
                {children}
            </body>
        </html>
    );
}