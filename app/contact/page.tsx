"use client";

import { motion } from "framer-motion";
import Navbar from "../components/navbar";
export default function ContactPage() {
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

<div className="fixed inset-0 bg-black/60 -z-10"></div>
      <Navbar/>
      {/* Hero Section */}
      <section className="pt-24 pb-12 text-center bg-transparent">
        <p className="text-yellow-500 uppercase tracking-[8px]">
          AARANYA
        </p>

        <h1 className="text-6xl md:text-7xl font-serif mt-4">
          Contact Us
        </h1>

        <p className="text-white-900 mt-6 text-lg">
          We'd Love to Hear From You
        </p>
      </section>

      {/* Contact Section */}
     <motion.section
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
  className="max-w-6xl mx-auto px-8 py-20 grid md:grid-cols-2 gap-12"
>

        {/* Contact Details */}
        <div>
          <h2 className="text-4xl font-serif text-yellow-500 mb-8">
            Visit AARANYA
          </h2>

          <div className="space-y-6 text-lg text-gray-300">
            <p>📍 Road No. 36, Jubilee Hills, Hyderabad, Telangana – 500033</p>

            <p>📞 +91 9032516505</p>

            <p>📧 contact@aaranya.com</p>

            <p>🕒 Monday – Sunday</p>

            <p>11:00 AM – 11:00 PM</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-8 rounded-2xl shadow-2xl">
          <h2 className="text-3xl font-serif text-yellow-500 mb-6">
            Send Us a Message
          </h2>

          <form className="space-y-5">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded-lg bg-white border border-gray-300 text-black"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 rounded-lg bg-white border border-gray-300 text-black"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full p-3 rounded-lg bg-white border border-gray-300 text-black"
            />

            <textarea
              rows={5}
              placeholder="Your Message"
              className="w-full p-3 rounded-lg bg-white border border-gray-300 text-black"
            ></textarea>

            <button
              type="submit"
             className="w-full bg-yellow-500 text-black py-4 rounded-lg font-bold hover:bg-yellow-400 hover:scale-105 transition-all duration-300"
            >
              Send Message
            </button>

          </form>
        </div>

      </motion.section>
     {/* Location */}
<section className="py-20 bg-transparent">
  <div className="max-w-6xl mx-auto px-8 text-center">
    <h2 className="text-5xl font-serif text-yellow-500 mb-8">
      Find Us
    </h2>

    <iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.460323124841!2d78.39775617462811!3d17.43766830135577!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91463b7ebb4b%3A0x16a4ba4ed2262687!2sRoad%20No.%2036%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1784450975201!5m2!1sen!2sin"
      width="100%"
      height="450"
      style={{ border: 0 }}
      allowFullScreen
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
      className="rounded-2xl"
    />
  </div>
</section>
    </main>
  );
}