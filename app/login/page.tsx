"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const storedUser = localStorage.getItem("user");

    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    if (storedUser) {
      const user = JSON.parse(storedUser);
      if (user.email === email && user.password === password) {
        router.push("/otp");
      } else {
        setError("Invalid Credentials");
      }
    } else {
      setError("No account found. Please Sign Up.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50">
      <div className="bg-white p-8 rounded-xl shadow-md w-96">
        <div className="text-center mb-6">
          <div className="text-4xl">🏥</div>
          <h1 className="text-2xl font-bold mt-2">Hospital Login</h1>
        </div>

        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

        <input
          type="email"
          placeholder="Email or Mobile"
          className="w-full p-2 border rounded mb-3"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 border rounded mb-3"
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="flex items-center mb-3">
          <input type="checkbox" className="mr-2" />
          <label>Remember Me</label>
        </div>

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 text-white p-2 rounded mb-3"
        >
          Login
        </button>

        <button className="w-full border p-2 rounded mb-3">
          Login with Google
        </button>

        <p className="text-center text-sm">
          Don't have an account?{" "}
          <span
            className="text-blue-600 cursor-pointer"
            onClick={() => router.push("/signup")}
          >
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
}