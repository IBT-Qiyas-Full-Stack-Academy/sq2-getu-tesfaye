
"use client";


import { supabase } from "@/lib/supabaseClient";
import { useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";


export default function BookingsPage() {
    const searchParams = useSearchParams();
    const carId = searchParams.get("carId");

    const [cars, setCars] = useState([]);
    useEffect(() => {
        fetch("/cars.json")
            .then((response) => response.json())
            .then((data) => setCars(data))
            .catch((error) => console.error("Error loading cars:", error));
    }, []);
    const selectedCar = cars.find((car) => car.id === Number(carId));

    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [customerName, setCustomerName] = useState("");


    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!carId || !Number.isInteger(Number(carId)) || Number(carId) <= 0) {
            alert("Please select a valid car.");
            return;
        }

        const form = e.currentTarget;
        const customerName = form.elements.namedItem("customerName").value.trim();

        if (!startDate || !endDate || startDate < new Date().toLocaleDateString("en-CA")) {
            alert("Please select valid rental dates.");
            return;
        }

        if (endDate < startDate) {
            alert("Return date cannot be before pick-up date.");
            return;
        }

        const { error } = await supabase.from("bookings").insert({
            customer_name: customerName,
            car_id: Number(carId),
            start_date: startDate,
            end_date: endDate,
            status: "pending",
        });

        if (error) {
            console.error("Booking error:", error);
            alert("Booking failed: " + error.message);
            return;
        }

        alert("Booking request saved successfully!");

        form.reset();
        setCustomerName("");
        setStartDate("");
        setEndDate("");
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



                {selectedCar ? (
                    <div className="selected-car">
                        <Image
                            src={selectedCar.image}
                            alt={selectedCar.name}
                            width={400}
                            height={250}
                            className="selected-car-image"
                        />
                        <h2>{selectedCar.name}</h2>
                        <p>Category: {selectedCar.category}</p>
                        <p>Price: {selectedCar.price}</p>
                    </div>
                ) : (

                    <div className="no-selected-car">
                        <p>
                            {carId
                                ? "Loading selected car..."
                                : "Please select a car first."}
                        </p>

                        <Link href="/cars" className="select-car-button">
                            Select a Car
                        </Link>
                    </div>

                )}

                <button type="submit">Request Booking</button>
            </form>
        </main>
    );
}
