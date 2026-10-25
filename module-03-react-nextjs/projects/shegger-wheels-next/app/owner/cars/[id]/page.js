
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { supabase } from "../../../lib/supabase";

export default function OwnerCarsPage() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadCars() {
      setLoading(true);
      setError("");

      try {
        const {
          data: { user },
          error: authError,
        } = await supabase.auth.getUser();

        if (authError) throw authError;

        if (!user) {
          setError("Please sign in to access owner car management.");
          return;
        }

        if (
          user.email?.toLowerCase() !==
          "getutesfaye919@gmail.com"
        ) {
          setError("You do not have permission to manage these cars.");
          return;
        }

        const { data: assignments, error: assignmentError } =
          await supabase
            .from("car_owners")
            .select("car_id")
            .eq("owner_id", user.id);

        if (assignmentError) throw assignmentError;

        const carIds = (assignments || []).map(
          (assignment) => assignment.car_id
        );

        if (carIds.length === 0) {
          setCars([]);
          setMessage(
            "No cars are assigned to this account yet."
          );
          return;
        }

        const { data: carData, error: carsError } =
          await supabase
            .from("cars")
            .select(
              "id, name, price, daily_price, category, description, image, is_available, approval_status"
            )
            .in("id", carIds)
            .order("id", { ascending: true });

        if (carsError) throw carsError;

        setCars(carData || []);

        if (!carData?.length) {
          setMessage("No cars were found for your account.");
        }
      } catch (err) {
        console.error("Failed to load owner cars:", err);
        setError(
          err.message ||
            "Could not load cars. Please try again."
        );
      } finally {
        setLoading(false);
      }
    }

    loadCars();
  }, []);

  return (
    <main className="owner-page">
      <div className="owner-page-header">
        <div>
          <p className="owner-eyebrow">OWNER WORKSPACE</p>
          <h1>My Cars</h1>
          <p className="owner-page-description">
            View your vehicles and manage their rental information.
          </p>
        </div>

        <Link className="owner-primary-button" href="/owner/cars/new">
          + Add a car
        </Link>
      </div>

      <div className="owner-summary-card">
        <div>
          <span className="owner-summary-label">
            Assigned vehicles
          </span>
          <strong>{loading ? "…" : cars.length}</strong>
        </div>
        <div>
          <span className="owner-summary-label">
            Available vehicles
          </span>
          <strong>
            {loading
              ? "…"
              : cars.filter((car) => car.is_available).length}
          </strong>
        </div>
      </div>

      {loading && (
        <p className="owner-state" role="status">
          Loading your cars…
        </p>
      )}

      {!loading && error && (
        <div className="owner-alert owner-alert-error" role="alert">
          <p>{error}</p>
          {!error.toLowerCase().includes("permission") &&
            !error.toLowerCase().includes("sign in") && (
              <button
                className="owner-secondary-button"
                onClick={() => window.location.reload()}
              >
                Try again
              </button>
            )}
          {error.toLowerCase().includes("sign in") && (
            <Link href="/signin" className="owner-text-link">
              Go to sign in
            </Link>
          )}
        </div>
      )}

      {!loading && !error && message && cars.length === 0 && (
        <div className="owner-empty-state">
          <h2>No cars to display</h2>
          <p>{message}</p>
        </div>
      )}

      {!loading && !error && cars.length > 0 && (
        <div className="owner-car-grid">
          {cars.map((car) => (
            <article className="owner-car-card" key={car.id}>
              <div className="owner-car-image">
                {car.image ? (
                  <Image
                    src={car.image}
                    alt={car.name}
                    fill
                    sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    style={{ objectFit: "cover" }}
                  />
                ) : (
                  <div className="owner-image-placeholder">
                    No image available
                  </div>
                )}
              </div>

              <div className="owner-car-content">
                <div className="owner-car-title-row">
                  <h2>{car.name}</h2>
                  <span
                    className={`owner-status ${
                      car.is_available
                        ? "owner-status-available"
                        : "owner-status-unavailable"
                    }`}
                  >
                    {car.is_available ? "Available" : "Unavailable"}
                  </span>
                </div>

                <p className="owner-car-category">{car.category}</p>

                <p className="owner-rental-price">
                  {car.daily_price == null
                    ? "Rental price not set"
                    : `${Number(car.daily_price).toLocaleString()} ETB`}
                  <span> / day</span>
                </p>

                <p className="owner-selling-price">
                  Selling price: {car.price || "Not provided"}
                </p>

                <p className="owner-approval">
                  Listing status:{" "}
                  <strong>{car.approval_status || "pending"}</strong>
                </p>

                <div className="owner-car-actions">
                  <Link
                    className="owner-secondary-button"
                    href={`/owner/cars/${car.id}`}
                  >
                    View details
                  </Link>

                  <Link
                    className="owner-primary-button"
                    href={`/owner/cars/${car.id}/edit`}
                  >
                    Edit car
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
