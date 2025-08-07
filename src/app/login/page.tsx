'use client'

import { useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from 'js-cookie';

const generateToken = (username: string): string => {
  const timestamp = Date.now();
  const randomString = Math.random().toString(36).substring(2);
  return btoa(`${username}-${timestamp}-${randomString}`);
};

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const storedUser = JSON.parse(localStorage.getItem("user") || "{}");

    if (storedUser.username === username && storedUser.password === password) {
      const token = generateToken(username);

      Cookies.set('authToken', token, {
        expires: 7,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
      });

      Cookies.set('username', username, {
        expires: 7,
        secure: process.env.NODE_ENV === 'production',
        // production"
        
        sameSite: 'strict',
      });

      localStorage.setItem("isloggIn", "true");

      alert("Login successful!");
      router.push("/layoutpage");
    } else {
      alert("Invalid credentials.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 shadow-xl bg-white rounded-lg">
        <h2 className="text-2xl font-bold text-center">Login</h2>
        <form onSubmit={handleLogin} className="space-y-4">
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
            Login
          </button>
        </form>
        <p className="text-center text-sm">
          Don't have an account?{" "}
          <a href="/signup" className="text-Blue-600 hover:underline">Sign up</a>
        </p>
      </div>
    </div>
  );
}
