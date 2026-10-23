
"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

export default function BookingsPage() {
    const searchParams = useSearchParams();
    const carId = searchParams.get("carId");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");


    const handleSubmit = (e) => {
        e.preventDefault();

        const bookingDetails = {
            carId,
            customerName: e.target.customerName.value,
            startDate,
            endDate,
        };

        console.log("Booking request:", bookingDetails);

        alert("Booking request submitted successfully!");
    };


    return (
        <main className="booking-page">
            <h1>Book Your Car</h1>
            <p>Complete the details below to request your booking.</p>

            <form className="booking-form" onSubmit={handleSubmit}>
                <label htmlFor="customerName">Your Name</label>
                <input
                    id="customerName"
                    name="customerName"
                    type="text"
                    placeholder="Enter your full name"
                    required
                />

                <label htmlFor="startDate">Pick-up Date</label>

                <input
                    id="startDate"
                    name="startDate"
                    type="date"
                    min={new Date().toISOString().split("T")[0]}
                    value={startDate}
                    onChange={(e) => {
                        setStartDate(e.target.value);
                        if (endDate && e.target.value > endDate) {
                            setEndDate("");
                        }
                    }}
                    required
                />


                <label htmlFor="endDate">Return Date</label>

                <input
                    id="endDate"
                    name="endDate"
                    type="date"
                    min={startDate || new Date().toISOString().split("T")[0]}
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    required
                />


                <p>Selected Car ID: {carId || "No car selected"}</p>

                <button type="submit">Request Booking</button>
            </form>
        </main>
    );
}
