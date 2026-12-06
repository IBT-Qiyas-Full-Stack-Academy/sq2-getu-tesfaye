
import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      <section className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white">
        <div className="max-w-6xl mx-auto px-6 py-24 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
            Find the best events on campus
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10">
            See what is happening in your campus. Workshops, sports, and technology events, all in one place.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              className="bg-white text-purple-700 font-semibold rounded-xl px-8 py-3 hover:bg-yellow-300 transition"
              href="/events"
            >
              See Events
            </Link>
            <Link
              className="border-2 border-white text-white font-semibold rounded-xl px-8 py-3 hover:bg-white/20 transition"
              href="/register"
            >
              Join Now
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
          Why Campus Events?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="text-5xl mb-4">📅</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">All events in one place</h3>
            <p className="text-gray-500">No need to look in many places. See every event here.</p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Easy to find</h3>
            <p className="text-gray-500">Open an event and see the date, the place, and the details.</p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="text-5xl mb-4">🎉</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Never miss a thing</h3>
            <p className="text-gray-500">Come back often. New events are added by the admin.</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-gray-500 py-8">
        © 2026 Campus Events
      </footer>
    </div>
  );
}