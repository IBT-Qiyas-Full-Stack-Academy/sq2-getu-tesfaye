
"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { supabase } from "../../lib/supabase";

export default function BookingsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const carId = searchParams.get("carId");

  const [cars, setCars] = useState([]);
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function checkUser() {
      const { data, error } = await supabase.auth.getUser();

      if (!active) return;

      if (error || !data.user) {
        const requestedPath =
          "/bookings" +
          (carId ? `?carId=${encodeURIComponent(carId)}` : "");

        router.replace(
          `/signin?next=${encodeURIComponent(requestedPath)}`
        );
        return;
      }

      setUser(data.user);
     setCustomerName("");
      setAuthLoading(false);
    }

    checkUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {

      if (event === "SIGNED_OUT" && active) {
        const requestedPath =
          "/bookings" +
          (carId ? `?carId=${encodeURIComponent(carId)}` : "");

        router.replace(
          `/signin?next=${encodeURIComponent(requestedPath)}`
        );
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [router, carId]);

  useEffect(() => {
    async function loadCars() {
      try {
        const response = await fetch("/cars.json");

        if (!response.ok) {
          throw new Error("Could not load cars.");
        }

        const data = await response.json();
        setCars(data);
      } catch (err) {
        setError(err.message);
      }
    }

    loadCars();
  }, []);

  const selectedCar = cars.find(
    (car) => String(car.id) === String(carId)
  );


  async function handleSignOut() {
    setError("");

    const { error } = await supabase.auth.signOut();

    if (error) {
      setError("Could not sign out. Please try again.");
    }
  }


  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!user) {
      router.replace("/signin");
      return;
    }

    if (!selectedCar) {
      setError("Please select a car before booking.");
      return;
    }

    if (!startDate || !endDate) {
      setError("Please select your start and end dates.");
      return;
    }

    if (endDate < startDate) {
      setError("The end date cannot be before the start date.");
      return;
    }

    const numericCarId = Number(selectedCar.id);

    if (!Number.isInteger(numericCarId)) {
      setError(
        "This car's ID must be an integer to match your bookings table."
      );
      return;
    }

    setLoading(true);

    try {
      // Verify the current authenticated user before saving.
      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError || !authData.user) {
        router.replace(
          `/signin?next=${encodeURIComponent(
            `/bookings?carId=${encodeURIComponent(carId)}`
          )}`
        );
        return;
      }

      const { error: insertError } = await supabase
        .from("bookings")
        .insert({
          user_id: authData.user.id,
          customer_name: customerName.trim(),
          car_id: numericCarId,
          start_date: startDate,
          end_date: endDate,
          status: "pending",
        });

      if (insertError) throw insertError;

      setMessage(
        "Your booking request has been submitted successfully!"
      );
      setStartDate("");
      setEndDate("");
    } catch (err) {
      setError(
        err.message || "Your booking could not be saved."
      );
    } finally {
      setLoading(false);
    }
  }

  if (authLoading) {
    return (
      <main className="booking-page">
        <p>Checking your sign-in...</p>
      </main>
    );
  }

  return (
    <main className="booking-page">

      <div className="booking-header">
        <div>
          <h1>Book Your Car</h1>
          <p>Choose your dates and submit your booking request.</p>
        </div>

        <button
          type="button"
          onClick={handleSignOut}
          className="booking-logout-button"
        >
          Sign Out
        </button>
      </div>


      {message && <p className="auth-success">{message}</p>}
      {error && <p className="auth-error">{error}</p>}

      {selectedCar ? (
        <section className="selected-car">
          {selectedCar.image && (
            <img
              src={selectedCar.image}
              alt={selectedCar.name}
              style={{
                width: "100%",
                maxWidth: "420px",
                height: "220px",
                objectFit: "cover",
                borderRadius: "12px",
              }}
            />
          )}

          <h2>{selectedCar.name}</h2>
          <p>{selectedCar.category}</p>
          <p>Price: {selectedCar.price}</p>
        </section>
      ) : (
        <section className="no-selected-car">
          <p>Please select a car first.</p>
          <Link href="/cars" className="select-car-button">
            Select a Car
          </Link>
        </section>
      )}

      <form className="booking-form" onSubmit={handleSubmit}>
        <label htmlFor="customer-name">Full name</label>
        <input
          id="customer-name"
          type="text"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          required
        />

        <label htmlFor="start-date">Pickup date</label>
        <input
          id="start-date"
          type="date"
          value={startDate}
          min={new Date().toLocaleDateString("en-CA")}
          onChange={(e) => setStartDate(e.target.value)}
          required
        />

        <label htmlFor="end-date">Return date</label>
        <input
          id="end-date"
          type="date"
          value={endDate}
          min={startDate || new Date().toLocaleDateString("en-CA")}
          onChange={(e) => setEndDate(e.target.value)}
          required
        />

        <button
          type="submit"
          disabled={loading || !selectedCar}
        >
          {loading ? "Submitting..." : "Confirm Booking"}
        </button>
      </form>
    </main>
  );
}
