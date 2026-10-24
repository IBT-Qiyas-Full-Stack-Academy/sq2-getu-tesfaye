
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "../../../lib/supabase";
import styles from "./booking-details.module.css";

function formatDate(value) {
  if (!value) return "Not available";

  return new Date(`${value}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BookingDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const bookingId = params.id;

  const [booking, setBooking] = useState(null);
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadBooking() {
      setLoading(true);
      setError("");

      try {
        const { data: authData, error: authError } =
          await supabase.auth.getUser();

        if (authError || !authData.user) {
          router.replace(
            `/signin?next=${encodeURIComponent(
              `/bookings/${bookingId}`
            )}`
          );
          return;
        }

        const { data, error: bookingError } = await supabase
          .from("bookings")
          .select(
            "id, user_id, customer_name, car_id, start_date, end_date, status, created_at"
          )
          .eq("id", bookingId)
          .eq("user_id", authData.user.id)
          .maybeSingle();

        if (bookingError) throw bookingError;

        if (!data) {
          throw new Error(
            "Booking not found, or you do not have permission to view it."
          );
        }

        const carsResponse = await fetch("/cars.json");

        if (!carsResponse.ok) {
          throw new Error("Could not load car information.");
        }

        const cars = await carsResponse.json();
        const selectedCar = cars.find(
          (item) => String(item.id) === String(data.car_id)
        );

        if (!active) return;

        setBooking(data);
        setCar(selectedCar || null);
      } catch (err) {
        if (active) {
          setError(err.message || "Could not load booking details.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    if (bookingId) loadBooking();

    return () => {
      active = false;
    };
  }, [bookingId, router]);

  if (loading) {
    return (
      <main className={styles.page}>
        <div className={styles.message}>
          <div className={styles.spinner} />
          <h2>Loading booking details...</h2>
          <p>Please wait while we retrieve your booking.</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className={styles.page}>
        <div className={styles.message}>
          <div className={styles.errorIcon}>!</div>
          <h1>Booking unavailable</h1>
          <p>{error}</p>
          <Link href="/my-bookings" className={styles.primaryButton}>
            View My Bookings
          </Link>
        </div>
      </main>
    );
  }

  if (!booking) return null;

  const status = String(booking.status || "pending").toLowerCase();

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <Link href="/my-bookings" className={styles.backLink}>
          ← Back to My Bookings
        </Link>

        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>SHEGGAR WHEELS</p>
            <h1>Booking Details</h1>
            <p className={styles.subtitle}>
              Review the information for your car rental.
            </p>
          </div>

          <span
            className={`${styles.status} ${
              styles[status] || styles.defaultStatus
            }`}
          >
            {status}
          </span>
        </header>

        <section className={styles.card}>
          <div className={styles.carSection}>
            {car?.image ? (
              <img
                src={car.image}
                alt={car.name || "Rental car"}
                className={styles.carImage}
              />
            ) : (
              <div className={styles.imagePlaceholder}>
                Car image unavailable
              </div>
            )}

            <div className={styles.carInfo}>
              <p className={styles.eyebrow}>YOUR RENTAL CAR</p>
              <h2>{car?.name || `Car #${booking.car_id}`}</h2>
              <p className={styles.category}>
                {car?.category || "Rental vehicle"}
              </p>

              {car?.price != null && (
                <p className={styles.price}>
                  {Number(car.price).toLocaleString()}{" "}
                  <span>ETB / day</span>
                </p>
              )}
            </div>
          </div>

          <div className={styles.divider} />

          <h2 className={styles.sectionTitle}>Rental information</h2>

          <div className={styles.detailsGrid}>
            <div className={styles.detail}>
              <span className={styles.detailIcon}>▣</span>
              <div>
                <p className={styles.detailLabel}>Pickup date</p>
                <p className={styles.detailValue}>
                  {formatDate(booking.start_date)}
                </p>
              </div>
            </div>

            <div className={styles.detail}>
              <span className={styles.detailIcon}>▣</span>
              <div>
                <p className={styles.detailLabel}>Return date</p>
                <p className={styles.detailValue}>
                  {formatDate(booking.end_date)}
                </p>
              </div>
            </div>

            <div className={styles.detail}>
              <span className={styles.detailIcon}>♙</span>
              <div>
                <p className={styles.detailLabel}>Customer</p>
                <p className={styles.detailValue}>
                  {booking.customer_name}
                </p>
              </div>
            </div>

            <div className={styles.detail}>
              <span className={styles.detailIcon}>#</span>
              <div>
                <p className={styles.detailLabel}>Booking reference</p>
                <p className={styles.detailValue}>
                  {booking.id}
                </p>
              </div>
            </div>

            <div className={styles.detail}>
              <span className={styles.detailIcon}>◷</span>
              <div>
                <p className={styles.detailLabel}>Request created</p>
                <p className={styles.detailValue}>
                  {booking.created_at
                    ? new Date(booking.created_at).toLocaleDateString(
                        "en-GB",
                        {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        }
                      )
                    : "Not available"}
                </p>
              </div>
            </div>
          </div>

          <div className={styles.statusNotice}>
            <strong>Booking status: </strong>
            {status === "pending"
              ? "Your request is waiting for the owner to respond."
              : status === "confirmed"
                ? "Your booking has been confirmed."
                : status === "cancelled"
                  ? "This booking has been cancelled."
                  : status === "declined"
                    ? "The owner declined this booking."
                    : `Your booking is ${status}.`}
          </div>

          {car?.description && (
            <div className={styles.description}>
              <h3>About this car</h3>
              <p>{car.description}</p>
            </div>
          )}

          <div className={styles.actions}>
            <Link href="/my-bookings" className={styles.primaryButton}>
              My Bookings
            </Link>
            <Link href="/cars" className={styles.secondaryButton}>
              Browse Cars
            </Link>
          </div>
        </section>

        <p className={styles.footerNote}>
          Need help with your reservation? Contact the car owner through your
          available support channel.
        </p>
      </div>
    </main>
  );
}
