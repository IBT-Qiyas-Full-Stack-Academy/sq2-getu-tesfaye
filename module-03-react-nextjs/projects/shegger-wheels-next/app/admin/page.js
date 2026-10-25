
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

const adminLinks = [
  {
    title: "Car Listings",
    description: "Review and approve car listings.",
    href: "/admin/cars",
    icon: "🚘",
  },
  {
    title: "Users",
    description: "View platform user accounts.",
    href: "/admin/users",
    icon: "👥",
  },
  {
    title: "Bookings",
    description: "Review platform bookings.",
    href: "/admin/bookings",
    icon: "📅",
  },
  {
    title: "Disputes",
    description: "Review customer and owner disputes.",
    href: "/admin/disputes",
    icon: "⚖️",
  },
  {
    title: "Reports",
    description: "Review platform activity.",
    href: "/admin/reports",
    icon: "📊",
  },
  {
    title: "Announcements",
    description: "Manage platform announcements.",
    href: "/admin/announcements",
    icon: "📢",
  },
];

export default function AdminDashboard() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [stats, setStats] = useState({
    cars: 0,
    pendingCars: 0,
    bookings: 0,
    pendingBookings: 0,
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {
    setLoading(true);
    setError("");

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;

      if (!user) {
        router.replace("/signin");
        return;
      }

      // These counts are subject to your Supabase RLS policies.
      const [
        carsResult,
        pendingCarsResult,
        bookingsResult,
        pendingBookingsResult,
      ] = await Promise.all([
        supabase
          .from("cars")
          .select("id", { count: "exact", head: true }),

        supabase
          .from("cars")
          .select("id", { count: "exact", head: true })
          .eq("approval_status", "pending"),

        supabase
          .from("bookings")
          .select("id", { count: "exact", head: true }),

        supabase
          .from("bookings")
          .select("id", { count: "exact", head: true })
          .eq("status", "pending"),
      ]);

      const queryError =
        carsResult.error ||
        pendingCarsResult.error ||
        bookingsResult.error ||
        pendingBookingsResult.error;

      if (queryError) throw queryError;

      setStats({
        cars: carsResult.count ?? 0,
        pendingCars: pendingCarsResult.count ?? 0,
        bookings: bookingsResult.count ?? 0,
        pendingBookings: pendingBookingsResult.count ?? 0,
      });
    } catch (err) {
      console.error("Admin dashboard error:", err);
      setError(
        err.message || "Could not load the dashboard statistics."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleSignOut() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      setError(error.message);
      return;
    }

    router.replace("/signin");
  }

  return (
    <main className="admin-page">
      <header className="admin-header">
        <div>
          <p className="admin-eyebrow">SHEGGAR WHEELS</p>
          <h1>Admin Dashboard</h1>
          <p className="admin-subtitle">
            Monitor listings, bookings, and platform activity.
          </p>
        </div>

        <div className="admin-header-actions">
          <button
            type="button"
            className="admin-button admin-button-secondary"
            onClick={loadDashboard}
          >
            Refresh
          </button>

          <button
            type="button"
            className="admin-button admin-button-danger"
            onClick={handleSignOut}
          >
            Sign out
          </button>
        </div>
      </header>

      {error && (
        <div className="admin-error">
          <strong>Dashboard error:</strong> {error}
        </div>
      )}

      <section className="admin-welcome">
        <div>
          <h2>Platform Overview</h2>
          <p>
            Review current platform activity and access admin tools.
          </p>
        </div>
        <span className="admin-welcome-icon">📊</span>
      </section>

      <section className="admin-stats-grid">
        <article className="admin-stat-card">
          <span className="admin-stat-icon">🚘</span>
          <p>Total visible cars</p>
          <strong>{loading ? "..." : stats.cars}</strong>
          <small>Cars visible under current database permissions</small>
        </article>

        <article className="admin-stat-card">
          <span className="admin-stat-icon">⏳</span>
          <p>Pending car approvals</p>
          <strong>{loading ? "..." : stats.pendingCars}</strong>
          <small>Listings awaiting review</small>
        </article>

        <article className="admin-stat-card">
          <span className="admin-stat-icon">📅</span>
          <p>Total visible bookings</p>
          <strong>{loading ? "..." : stats.bookings}</strong>
          <small>Bookings visible under current permissions</small>
        </article>

        <article className="admin-stat-card">
          <span className="admin-stat-icon">🔔</span>
          <p>Pending bookings</p>
          <strong>{loading ? "..." : stats.pendingBookings}</strong>
          <small>Bookings awaiting a decision</small>
        </article>
      </section>

      <section className="admin-tools-section">
        <div className="admin-section-heading">
          <div>
            <h2>Admin Tools</h2>
            <p>Choose an area to manage.</p>
          </div>
        </div>

        <div className="admin-tools-grid">
          {adminLinks.map((item) => (
            <button
              key={item.href}
              type="button"
              className="admin-tool-card"
              onClick={() => router.push(item.href)}
            >
              <span className="admin-tool-icon">{item.icon}</span>
              <span className="admin-tool-text">
                <strong>{item.title}</strong>
                <small>{item.description}</small>
              </span>
              <span className="admin-tool-arrow">→</span>
            </button>
          ))}
        </div>
      </section>

      <footer className="admin-footer">
        Sheggar Wheels · Administration
      </footer>
    </main>
  );
}
