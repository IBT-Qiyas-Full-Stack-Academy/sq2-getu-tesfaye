
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar">
      <span className="logo">
        <span className="logo-icon">S</span>
        <span className="logo-text">
          Sheggar <span className="logo-accent">Wheels</span>
        </span>
      </span>

      <div className="navbar-middle">
        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/cars">Cars</Link>
          <Link href="/bookings">Bookings</Link>
          <Link href="/my-bookings">Renter-Dashboard</Link>
          <Link href="/owner-dashboard">Owner-Dashboard</Link>
        </div>

        <div className="nav-auth">
          <Link href="/signin">Sign In</Link>
          <Link href="/signup" className="signup-button">
            Sign Up
          </Link>
        </div>
      </div>

      <Link href="/admin/login" className="admin-login-link">
        Admin Login
      </Link>
    </nav>
  );
}
