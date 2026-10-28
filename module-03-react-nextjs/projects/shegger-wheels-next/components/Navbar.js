
"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <>
      <nav className="navbar">
        <div className="navbar-left">
          <button
            className="hamburger-button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
            aria-expanded={sidebarOpen}
          >
            ☰
          </button>

          <Link href="/" className="logo">
            <span className="logo-icon">S</span>
            <span className="logo-text">
              Sheggar <span className="logo-accent">Wheels</span>
            </span>
          </Link>
        </div>

        <div className="navbar-right">
          <Link href="/signin">Sign In</Link>

          <Link href="/signup" className="signup-button">
            Sign Up
          </Link>

          <Link href="/admin/login" className="admin-login-link">
            Admin Login
          </Link>
        </div>
      </nav>

      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeSidebar}
        />
      )}

      <aside
        className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}
        aria-hidden={!sidebarOpen}
        inert={!sidebarOpen}
      >
        <div className="sidebar-header">
          <Link href="/" className="logo" onClick={closeSidebar}>
            <span className="logo-icon">S</span>
            <span className="logo-text">
              Sheggar <span className="logo-accent">Wheels</span>
            </span>
          </Link>

          <button
            className="sidebar-close"
            onClick={closeSidebar}
            aria-label="Close sidebar"
          >
            ×
          </button>
        </div>

        <div className="sidebar-links">
          <Link href="/" onClick={closeSidebar}>Home</Link>
          <Link href="/cars" onClick={closeSidebar}>Cars</Link>
          <Link href="/bookings" onClick={closeSidebar}>Bookings</Link>
          <Link href="/my-bookings" onClick={closeSidebar}>
            Renter Dashboard
          </Link>
          <Link href="/owner-dashboard" onClick={closeSidebar}>
            Owner Dashboard
          </Link>
        </div>
      </aside>
    </>
  );
}
