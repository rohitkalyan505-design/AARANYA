"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-xl border-b border-yellow-500/20 shadow-[0_10px_40px_rgba(0,0,0,0.5)] transition-all duration-500">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 py-5">

        {/* Logo */}
        <Link
          href="/"
          className="text-3xl md:text-4xl font-serif tracking-widest text-white hover:text-yellow-400 transition duration-500"
        >
          AARANYA
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8 text-gray-300">

          <Link href="/" className="hover:text-yellow-400 transition duration-300">
            Home
          </Link>

          <Link href="/menu" className="hover:text-yellow-400 transition duration-300">
            Menu
          </Link>

          <Link href="/about" className="hover:text-yellow-400 transition duration-300">
            About
          </Link>

          <Link href="/gallery" className="hover:text-yellow-400 transition duration-300">
            Gallery
          </Link>

          <Link href="/contact" className="hover:text-yellow-400 transition duration-300">
            Contact
          </Link>

        </nav>

        {/* Reserve Button */}
        <Link
          href="/#reservation"
          className="hidden md:block border border-yellow-500 text-yellow-400 px-6 py-2 rounded-full hover:bg-yellow-500 hover:text-black transition duration-300"
        >
          Reserve
        </Link>

        {/* Mobile Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-3xl text-white"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-xl px-6 py-6 flex flex-col gap-5 text-center">

          <Link href="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>

          <Link href="/menu" onClick={() => setMenuOpen(false)}>
            Menu
          </Link>

          <Link href="/about" onClick={() => setMenuOpen(false)}>
            About
          </Link>

          <Link href="/gallery" onClick={() => setMenuOpen(false)}>
            Gallery
          </Link>

          <Link href="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </Link>

          <Link
            href="/#reservation"
            onClick={() => setMenuOpen(false)}
            className="border border-yellow-500 rounded-full py-3 text-yellow-400"
          >
            Reserve
          </Link>

        </div>
      )}
    </header>
  );
}