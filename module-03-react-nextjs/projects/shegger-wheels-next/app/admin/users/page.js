
"use client";

import { useRouter } from "next/navigation";

export default function AdminUsersPage() {
  const router = useRouter();

  return (
    <main className="admin-page">
      <header className="admin-header">
        <div>
          <p className="admin-eyebrow">ADMINISTRATION</p>
          <h1>User Management</h1>
          <p className="admin-subtitle">
            Manage customer and car-owner accounts.
          </p>
        </div>

        <button
          type="button"
          className="admin-button admin-button-secondary"
          onClick={() => router.push("/admin")}
        >
          Back to Dashboard
        </button>
      </header>

      <section className="admin-users-panel">
        <div className="admin-users-icon">👥</div>

        <h2>Platform Users</h2>

        <p>
          This section will display registered customers and car owners,
          their account roles, and account status.
        </p>

        <div className="admin-users-notice">
          <strong>Database connection required</strong>
          <p>
            Supabase Authentication accounts are not automatically
            readable from a browser query. To list users securely, we
            need a server-side admin endpoint and a verified administrator
            role.
          </p>
        </div>

        <div className="admin-users-checklist">
          <h3>Planned features</h3>
          <ul>
            <li>View registered customers and car owners</li>
            <li>Search accounts by name or email</li>
            <li>Identify each user's role</li>
            <li>Review account status</li>
            <li>Restrict or restore accounts securely</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
