"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function OTPPage() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState<string | null>(null);
  const [error, setError] = useState("");

  const sendOtp = () => {
    setError("");

    if (phone.length !== 10) {
      setError("Phone number must be 10 digits");
      return;
    }

    // Generate 4-digit OTP (1000–9999)
    const randomOtp = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(randomOtp);

    alert("Your 4-digit OTP is: " + randomOtp);
  };

  const verifyOtp = () => {
    if (!otp) {
      setError("Please enter OTP");
      return;
    }

    if (otp === generatedOtp) {
      router.push("/doctors");
    } else {
      setError("Invalid OTP");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-yellow-50">
      <div className="bg-white p-8 rounded-xl shadow-md w-96">
        <h1 className="text-xl font-bold mb-4 text-center">
          OTP Verification
        </h1>

        {error && (
          <p className="text-red-500 text-sm mb-3 text-center">
            {error}
          </p>
        )}

        <input
          type="tel"
          maxLength={10}
          placeholder="Phone Number (10 digits)"
          className="w-full p-2 border rounded mb-3"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <button
          onClick={sendOtp}
          className="w-full bg-yellow-600 text-white p-2 rounded mb-3"
        >
          Send OTP
        </button>

        <input
          type="text"
          maxLength={4}
          placeholder="Enter 4-digit OTP"
          className="w-full p-2 border rounded mb-3"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />

        <button
          onClick={verifyOtp}
          className="w-full bg-blue-600 text-white p-2 rounded"
        >
          Verify OTP
        </button>
      </div>
    </div>
  );
}