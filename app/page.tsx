"use client";
import {useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "./components/navbar";
import { motion } from "framer-motion";
export default function Home() {
  const [showSuccess, setShowSuccess] =useState(false);
  const reviews = [

  {
    name: "Vishnu",
    review: "Excellent food and amazing service. I will definitely visit again!",
    location: "Hyderabad, India",
    stars: 5,
  },
  {
    name: "Dhanush",
    review: "Beautiful ambience and delicious food. Highly recommended!",
    location: "Hyderabad, India",
    stars: 5,
  },
  {
    name: "Gangadhar",
    review: "One of the best dining experiences. I'll definitely come back!",
    location: "Hyderabad, India",
    stars: 5,
  },
];
  return (
   <main className="relative min-h-screen text-white overflow-x-hidden">
    <video
  autoPlay
  muted
  loop
  playsInline
  className="fixed top-0 left-0 w-full h-full object-cover -z-20"
>
  <source src="/videos/hero.mp4" type="video/mp4" />
</video>

<div className="fixed inset-0 bg-black/70 -z-10"></div>
      <Navbar/>

      {/* Hero Section */}
      <section
  id="home"
  className="relative min-h-screen pt-24 flex flex-col items-center justify-center overflow-hidden"
  >
 
<div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/5"></div>
<div className="relative z-10 flex flex-col items-center animate-[fadeIn_1.5s_ease-out]">
  <motion.h1
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1.5 }}
  className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl xl:text-[10rem] font-serif font-bold text-center text-white tracking-[0.25em] uppercase drop-shadow-[0_0_40px_rgba(255,215,0,0.7)]"
>
  AARANYA
</motion.h1>

<p className="mt-8 text-lg sm:text-2xl md:text-3xl">
  Luxury Fine Dining Experience
  </p>

<a
  href="#reservation"
  className="mt-10 px-8 py-4 md:px-12 md:py-5 rounded-full border border-yellow-400/60 bg-white/10 backdrop-blur-md text-yellow-300 font-semibold tracking-[0.2em] uppercase transition-all duration-500 hover:bg-yellow-400 hover:text-black hover:scale-105 hover:shadow-[0_0_40px_rgba(250,204,21,0.8)]"
>
  BOOK A TABLE →
</a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-28 px-8 bg-transparent">
        <div className="max-w-5xl mx-auto text-center">

          <p className="text-yellow-500 uppercase tracking-[8px]">
            Welcome
          </p>

         <h2 className="text-5xl font-serif mt-4 drop-shadow-[0_0_20px_rgba(255,215,0,0.5)]">
           About AARANYA
          </h2>

          <p className="mt-8 text-white-900 text-lg leading-9">
            Experience handcrafted cuisine, elegant interiors, and unforgettable
            hospitality. Every dish is prepared with passion using the finest
            ingredients to create an extraordinary dining experience.
          </p>

        </div>
      </section>

{/* Signature Dishes */}
<section id="menu" className="py-24 px-8 bg-transparent">
  <div className="max-w-7xl mx-auto text-center">

    <p className="text-yellow-500 uppercase tracking-[8px]">
      Signature Menu
    </p>

 <h2 className="text-5xl font-serif mt-4 drop-shadow-[0_0_20px_rgba(255,215,0,0.5)]">
  Our Finest Dishes
</h2>
   <motion.div
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
  className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
  >

      <div  className="bg-neutral-900 rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,215,0,0.3)]">
        <Image
          src="https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800"
          alt="Dish"
          width={800}
          height={600}
          className="w-full h-72 object-cover rounded-t-xl"
        />
        <div className="p-6">
          <h3 className="text-2xl font-serif">Truffle Pasta</h3>
          <p className="text-gray-400 mt-3">
            Handmade pasta with black truffle and parmesan.
          </p>
        </div>
      </div>

      <div className="bg-neutral-900 rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,215,0,0.3)]">
        <Image
          src="https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800"
          alt="Dish"
          width={800}
          height={600}
          className="w-full h-72 object-cover rounded-t-xl"
        />
        <div className="p-6">
          <h3 className="text-2xl font-serif">Grilled Salmon</h3>
          <p className="text-gray-400 mt-3">
            Fresh Atlantic salmon with herbs and lemon butter.
          </p>
        </div>
      </div>

      <div className="bg-neutral-900 rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,215,0,0.3)]">
        <Image
          src="https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800"
          alt="Dish"
          width={800}
          height={600}
         className="w-full h-72 object-cover rounded-t-xl"
        />
        <div className="p-6">
          <h3 className="text-2xl font-serif">Chocolate Dessert</h3>
          <p className="text-gray-400 mt-3">
            Rich Belgian chocolate served with vanilla cream.
          </p>
        </div>
        </div>
        </motion.div>
        </div>
        </section>

{/* Chef Section */}
<section className="py-24 px-8 bg-transparent">
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

    <Image
      src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800"
      alt="Chef"
       width={800}
          height={600}

      className="rounded-xl w-full h-[500px] object-cover"
    />

    <div>
      <p className="text-yellow-500 uppercase tracking-[8px]">
        Master Chef
      </p>

      <h2 className="text-5xl font-serif mt-4">
        Crafted By Experience
      </h2>

      <p className="mt-8 text-gray-200 leading-8">
        Our chef has over 20 years of culinary experience, creating dishes
        that combine tradition with modern elegance. Every plate is prepared
        with passion and the finest ingredients.
      </p>
    </div>

  </div>
</section>
{/* Gallery Section */}
<section id="gallery" className="py-24 px-8 bg-transparent">
  <div className="max-w-7xl mx-auto text-center">
    <p className="text-yellow-500 uppercase tracking-[8px]">
      Gallery
    </p>

    <h2 className="text-5xl font-serif mt-4 mb-12">
      Our Restaurant
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

      <Image
        src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800"
        className="rounded-2xl h-72 w-full object-cover transition-all duration-500 hover:scale-110 hover:rotate-1 hover:shadow-[0_0_40px_rgba(255,215,0,0.35)] cursor-pointer"
        alt="Restaurant"
         width={800}
          height={600}
      />

      <Image
        src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800"
        className="rounded-2xl h-72 w-full object-cover transition-all duration-500 hover:scale-110 hover:rotate-1 hover:shadow-[0_0_40px_rgba(255,215,0,0.35)] cursor-pointer"
        alt="Food"
         width={800}
          height={600}
      />

      <Image
        src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200"
        className="rounded-2xl h-72 w-full object-cover transition-all duration-500 hover:scale-110 hover:rotate-1 hover:shadow-[0_0_40px_rgba(255,215,0,0.35)] cursor-pointer"
        alt="Dining"
         width={800}
          height={600}
      />

      <Image
        src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800"
        className="rounded-2xl h-72 w-full object-cover transition-all duration-500 hover:scale-110 hover:rotate-1 hover:shadow-[0_0_40px_rgba(255,215,0,0.35)] cursor-pointer"
        alt="Interior"
         width={800}
          height={600}
      />

      <Image
        src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800"
        className="rounded-2xl h-72 w-full object-cover transition-all duration-500 hover:scale-110 hover:rotate-1 hover:shadow-[0_0_40px_rgba(255,215,0,0.35)] cursor-pointer"
        alt="Chef"
         width={800}
          height={600}
      />

      <Image
        src="https://images.unsplash.com/photo-1515669097368-22e68427d265?w=800"
        className="rounded-2xl h-72 w-full object-cover transition-all duration-500 hover:scale-110 hover:rotate-1 hover:shadow-[0_0_40px_rgba(255,215,0,0.35)] cursor-pointer"
        alt="Restaurant"
         width={800}
          height={600}
      />

    </div>
  </div>
</section>
{/* Statistics Section */}
<section className="py-24 bg-transparent">
  <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

    <div>
      <h2 className="text-5xl font-bold text-yellow-500 hover:scale-110 transition duration-500">
  20+
</h2>
      <p className="mt-3 text-white-900">
        Years Experience
        </p>
    </div>

    <div>
      <h2 className="text-5xl font-bold text-yellow-500 hover:scale-110 transition duration-500">
  50K+
</h2>
      <p className="mt-3 text-white-900">
        Happy Guests
        </p>
    </div>

    <div>
      <h2 className="text-5xl font-bold text-yellow-500 hover:scale-110 transition duration-500">
  150+
</h2>
      <p className="mt-3 text-white-900">
        Luxury Dishes
        </p>
    </div>

    <div>
     <h2 className="text-5xl font-bold text-yellow-500 hover:scale-110 transition duration-500">
  25
</h2>
      <p className="mt-3 text-white-900">
        International Awards
        </p>
    </div>

  </div>
</section>

{/* Reviews Section */}
<section className="py-20 bg-transparent">
  <div className="max-w-7xl mx-auto px-6">
    <h2 className="text-4xl font-bold text-center text-yellow-500 mb-12">
      Customer Reviews
    </h2>

    <div className="grid md:grid-cols-3 gap-8">
      {reviews.map((review, index) => (
        <div
          key={index}
          className="bg-[#111111] rounded-2xl p-8 text-center shadow-lg hover:shadow-yellow-500/30 hover:-translate-y-2 transition-all duration-300"
        >
          <Image
  src={
    index === 0
      ? "https://randomuser.me/api/portraits/men/32.jpg"
      : index === 1
      ? "https://randomuser.me/api/portraits/men/45.jpg"
      : "https://randomuser.me/api/portraits/men/68.jpg"
  }
  alt={review.name}
   width={800}
          height={600}
  className="w-20 h-20 rounded-full mx-auto mb-4 border-2 border-yellow-500"
/>

          <h3 className="text-2xl font-semibold text-white">
            {review.name}
          </h3>

          <div className="text-yellow-500 text-xl my-3">
            ⭐⭐⭐⭐⭐
          </div>

          <p className="text-gray-300 italic">
            "{review.review}"
          </p>

          <p className="mt-4 text-yellow-500 font-medium">
            📍 {review.location}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>

{/* Contact Section */}
<section id="contact" className="py-20 bg-transparent text-center">
  <h2 className="text-4xl font-bold text-yellow-500 mb-10">
    Contact Us
  </h2>

  <div className="space-y-4 text-lg text-gray-300">
    <p>📍 CMR Engineering College, Hyderabad</p>
    <p>📞 +91 9032516505</p>
    <p>📧 aaranyarestaurant@gmail.com</p>
    <p>🕒 Mon - Sun : 10:00 AM - 11:00 PM</p>
  </div>

  <Link
  href="#reservation"
  className="inline-block mt-10 px-8 py-3 bg-yellow-500 text-black font-semibold rounded-full hover:bg-yellow-400 transition"
>
  Book a Table
</Link>
</section>

<section id="reservation" className="py-24 px-8 bg-transparent">
  <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-2xl">
    <h2 className="text-4xl font-bold text-yellow-500 text-center mb-8">
      Book a Table
    </h2>

   <form
  className="space-y-5"
 onSubmit={async (e) => {
  e.preventDefault();

  const form = e.currentTarget;
  const formData = new FormData(form);

  const data = {
    fullName: formData.get("fullName"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    date: formData.get("date"),
    time: formData.get("time"),
    guests: formData.get("guests"),
  };

  const response = await fetch("/api/reservations", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const text = await response.text();
console.log(text);

const result = JSON.parse(text);

  if (result.success) {
    setShowSuccess(true);
    form.reset();
  } else {
    alert("❌ Failed to save reservation.");
  }
}}
>

      <input
  type="text"
  name="fullName"
  placeholder="Full Name"
  className="w-full p-3 rounded-lg bg-white border border-gray-300 text-black"
  required
/>

     <input
  type="tel"
  name="phone"
  placeholder="Phone Number"
  className="w-full p-3 rounded-lg bg-white border border-gray-300 text-black"
  required
/>

      <input
  type="email"
  name="email"
  placeholder="Email Address"
  className="w-full p-3 rounded-lg bg-white border border-gray-300 text-black"
  required
/>

      <input
  type="date"
  name="date"
  className="w-full p-3 rounded-lg bg-white border border-gray-300 text-black"
  required
/>

      <input
  type="time"
  name="time"
  className="w-full p-3 rounded-lg bg-white border border-gray-300 text-black"
  required
/>
      <input
  type="number"
  name="guests"
  placeholder="Number of Guests"
  className="w-full p-3 rounded-lg bg-white border border-gray-300 text-black"
  required
/>
      <button
        type="submit"
        className="w-full bg-yellow-500 text-black py-3 rounded-lg font-bold hover:bg-yellow-400"
      >
        Confirm Reservation
      </button>

    </form>
  </div>
</section>

{/* Footer */}
<footer className="bg-transparent border-t border-yellow-500/20 py-10">
  <div className="max-w-7xl mx-auto px-8 text-center">

    <h2 className="text-4xl font-serif text-yellow-500 tracking-[6px]">
      AARANYA
    </h2>

    <p className="text-white-900 mt-4">
      Luxury Fine Dining Experience
    </p>

    <div className="flex justify-center gap-8 mt-8 text-gray-300">
      <a href="/" className="hover:text-yellow-500 transition">Home</a>
      <a href="/about" className="hover:text-yellow-500 transition">About</a>
      <a href="/menu" className="hover:text-yellow-500 transition">Menu</a>
      <a href="/gallery" className="hover:text-yellow-500 transition">Gallery</a>
      <a href="/contact" className="hover:text-yellow-500 transition">Contact</a>
    </div>

    <p className="mt-8 text-white-200 text-sm">
      © 2026 AARANYA Restaurant. All Rights Reserved.
    </p>

  </div>
</footer>
{/* Back To Top */}
<a
  href="#home"
  className="fixed bottom-6 right-6 bg-yellow-500 text-black w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold shadow-lg hover:scale-110 transition-all duration-300 z-50"
>
  ↑
</a> 
{showSuccess && (
  <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
   <motion.div
  initial={{ opacity: 0, scale: 0.8 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.4 }}
  className="bg-black border-2 border-yellow-500 rounded-2xl shadow-2xl p-8 max-w-md text-center"
>
      <div className="text-5xl mb-4">🎉</div>

      <h2 className="text-3xl font-bold text-yellow-400">
        Reservation Confirmed!
      </h2>

      <p className="text-gray-300 mt-4">
        Thank you for choosing <b>AARANYA</b>.
        <br />
        Your reservation has been received successfully.
      </p>

      <button
        onClick={() => setShowSuccess(false)}
       className="mt-6 bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-6 py-3 rounded-lg transition-all duration-300"
      >
        OK
      </button>
    </motion.div>
    </div>
)}

    </main>
  );
}
