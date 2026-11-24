
import Link from "next/link";

export default function Home() {
    return (
        <main className="min-h-screen bg-gray-50">

            {/* Hero Section */}
            <section className="flex min-h-[500px] flex-col items-center justify-center bg-gradient-to-r from-green-900 to-green-600 px-6 text-center">

                <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-yellow-300">
                    Welcome to Campus Events
                </p>

                <h1 className="mb-6 max-w-3xl text-4xl font-bold text-white md:text-6xl">
                    Discover Events.
                    <br />
                    Connect with People.
                </h1>

                <p className="mb-8 max-w-xl text-lg text-green-100">
                    Explore exciting campus activities, join communities,
                    and never miss an important event.
                </p>

                <div className="flex flex-wrap justify-center gap-4">
                    <Link
                        href="/events"
                        className="rounded-lg bg-yellow-400 px-8 py-3 font-semibold text-black transition hover:bg-yellow-300"
                    >
                        Explore Events
                    </Link>

                    <Link
                        href="/create-event"
                        className="rounded-lg border border-white px-8 py-3 font-semibold text-white transition hover:bg-white hover:text-green-900"
                    >
                        Create Event
                    </Link>
                </div>
            </section>

            {/* Features Section */}
            <section className="mx-auto max-w-6xl px-6 py-16">

                <h2 className="mb-10 text-center text-3xl font-bold text-gray-900">
                    What You Can Do
                </h2>

                <div className="grid gap-8 md:grid-cols-3">

                    <div className="rounded-xl bg-white p-8 text-center shadow-md">
                        <div className="mb-4 text-4xl">🎓</div>
                        <h3 className="mb-3 text-xl font-bold text-gray-900">
                            Discover Events
                        </h3>
                        <p className="text-gray-600">
                            Find interesting events happening around your campus.
                        </p>
                    </div>

                    <div className="rounded-xl bg-white p-8 text-center shadow-md">
                        <div className="mb-4 text-4xl">🤝</div>
                        <h3 className="mb-3 text-xl font-bold text-gray-900">
                            Connect
                        </h3>
                        <p className="text-gray-600">
                            Meet new people and participate in campus activities.
                        </p>
                    </div>

                    <div className="rounded-xl bg-white p-8 text-center shadow-md">
                        <div className="mb-4 text-4xl">✨</div>
                        <h3 className="mb-3 text-xl font-bold text-gray-900">
                            Create Events
                        </h3>
                        <p className="text-gray-600">
                            Share your ideas and organize exciting campus events.
                        </p>
                    </div>

                </div>
            </section>

            {/* Footer */}
            <footer className="bg-black py-6 text-center text-gray-300">
                © 2026 Campus Events. All rights reserved.
            </footer>

        </main>
    );
}
