
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import { Login, loginWithGoogle } from "@/services/eventService";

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

  async function handleGoogle(credential: string) {
    try {
      await loginWithGoogle(credential);
      router.push("/events");
    } catch (error) {
      setMessage("Google login failed");
    }
  }

  const inputStyle =
    "w-full border border-gray-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-purple-400 transition";

  return (
    <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID as string}>
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-center">
            <h1 className="text-3xl font-extrabold text-white">Welcome back</h1>
            <p className="text-indigo-100 mt-1">Login to your account</p>
          </div>

          <div className="p-6 flex flex-col gap-4">
            <input
              className={inputStyle}
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              className={inputStyle}
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl p-3 hover:opacity-90 transition"
              onClick={handleLogin}
            >
              Login
            </button>

            <div className="flex items-center gap-3 text-gray-400">
              <div className="flex-1 h-px bg-gray-200"></div>
              <span>or</span>
              <div className="flex-1 h-px bg-gray-200"></div>
            </div>

            <div className="flex justify-center">
              <GoogleLogin
                text="continue_with"
                onSuccess={(response) => {
                  if (response.credential) {
                    handleGoogle(response.credential);
                  }
                }}
                onError={() => setMessage("Google login failed")}
              />
            </div>

            {message && (
              <p className="bg-red-50 text-red-600 text-center rounded-lg p-2">{message}</p>
            )}

            <p className="text-center text-gray-500">
              No account?{" "}
              <Link className="text-purple-600 font-semibold hover:underline" href="/register">
                Register
              </Link>
            </p>
          </div>
        </div>
      </div>
    </GoogleOAuthProvider>
  );
}