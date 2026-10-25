
import Link from "next/link";

export default function AdminDisputesPage() {
    return (
        <main className="admin-page">
            <header className="admin-header">
                <div>
                    <p className="admin-eyebrow">SHEGGAR WHEELS</p>
                    <h1>Dispute Management</h1>
                    <p className="admin-subtitle">
                        Review and manage problems reported by customers
                        and car owners.
                    </p>
                </div>

                <Link href="/admin" className="admin-button">
                    Back to Admin
                </Link>
            </header>

            <section className="admin-disputes-panel">
                <div className="admin-disputes-icon">!</div>

                <h2>Dispute management setup</h2>

                <p>
                    This page is ready for the next development step, but
                    it is not connected to a disputes database yet.
                </p>

                <h3>Planned features</h3>

                <ul>
                    <li>View disputes submitted by customers or car owners.</li>
                    <li>Review the related booking and reported problem.</li>
                    <li>Track whether a dispute is open, under review, or resolved.</li>
                    <li>Record the administrator’s decision.</li>
                </ul>

                <p className="admin-disputes-note">
                    Before connecting this page, confirm the dispute table
                    and its columns in Supabase. Access should be restricted
                    to authorized administrators.
                </p>
            </section>
        </main>
    );
}
