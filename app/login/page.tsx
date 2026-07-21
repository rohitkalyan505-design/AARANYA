"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      username === "Rohit" &&
      password === "Rohit@90325"
    ) {
      localStorage.setItem("admin", "true");
      router.push("/admin");
    } else {
      setError("Invalid Username or Password");
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden">

      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Login Card */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-5">

        <div className="w-full max-w-md rounded-3xl border border-yellow-500/30 bg-white/10 backdrop-blur-xl shadow-2xl p-8">

          <h1 className="text-4xl font-bold text-center text-yellow-400">
            AARANYA
          </h1>

          <p className="text-center text-gray-200 mt-2 mb-8">
            Admin Login
          </p>

          <form onSubmit={handleLogin} className="space-y-5">

            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e)=>setUsername(e.target.value)}
              className="w-full p-4 rounded-xl bg-white/20 text-white placeholder-gray-300 outline-none border border-white/20"
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              className="w-full p-4 rounded-xl bg-white/20 text-white placeholder-gray-300 outline-none border border-white/20"
              required
            />
                        {error && (
              <p className="text-center text-red-400 text-sm">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-4 rounded-xl transition duration-300"
            >
              Login
            </button>

          </form>

          <p className="text-center text-gray-400 text-sm mt-8">
            © 2026 AARANYA Restaurant. All Rights Reserved.
          </p>

        </div>

      </div>

    </main>
  );
}