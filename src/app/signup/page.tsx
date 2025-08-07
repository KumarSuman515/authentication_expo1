'use client'

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const generateToken = (username: string) => {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2);
    return btoa(`${username}-${timestamp}-${random}`);
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();

    if (!username || !password) {
      alert("All fields are required.");
      return;
    }

    const token = generateToken(username);
    const userData = { username, password, token };

    localStorage.setItem("user", JSON.stringify(userData));
    alert("Signup successful");
    router.push("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 shadow-xl bg-white rounded-lg">
        <h2 className="text-2xl font-bold text-center">Create Account</h2>
        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="block mb-1">Username</label>
            <input
              type="text"
              className="w-full border px-4 py-2 rounded"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block mb-1">Password</label>
            <input
              type="password"
              className="w-full border px-4 py-2 rounded"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="w-full  text-white py-2 rounded " style={{ background: "#663300" }}
          >
            Sign Up
          </button>
        </form>
        <p className="text-center text-sm">
          Already have an account?{" "}
          <a href="/login" className="text-blue-600 hover:underline">Login</a>
        </p>
      </div>
    </div>
  );
}
