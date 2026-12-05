
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Login } from "../../services/eventService";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleLogin() {
    try {
      await Login(email, password);
      router.push("/events");
    } catch (error) {
      setMessage("Wrong email or password");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-sm bg-white p-6 rounded-lg shadow">
        <h1 className="text-2xl font-bold mb-4 text-center">Login</h1>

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
          onClick={handleLogin}
        >
          Login
        </button>

        <p className="text-red-600 text-center mt-3">{message}</p>
      </div>
    </div>
  );
}