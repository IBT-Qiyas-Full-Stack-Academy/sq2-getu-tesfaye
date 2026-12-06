
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Register } from "../../services/eventService";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleRegister() {
    try {
      await Register(name, email, password);
      router.push("/login");
    } catch (error) {
      setMessage("Email already exists");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-sm bg-white p-6 rounded-lg shadow">
        <h1 className="text-2xl font-bold mb-4 text-center">Register</h1>

        <input className="w-full border border-gray-300 rounded p-2 mb-3"
        placeholder="Enter your full name"
        value={name}
        onChange={(e) => setName(e.target.value)} />

        <input
          className="w-full border border-gray-300 rounded p-2 mb-3"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full border border-gray-300 rounded p-2 mb-3"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="w-full bg-blue-600 text-white rounded p-2 hover:bg-blue-700"
          onClick={handleRegister}
        >
          Register
        </button>

        <p className="text-red-600 text-center mt-3">{message}</p>
      </div>
    </div>
  );
}