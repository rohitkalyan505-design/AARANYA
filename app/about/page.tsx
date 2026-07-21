"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import Navbar from "../components/navbar";
export default function AboutPage() {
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
      <Navbar />

      {/* Hero Section */}
      <section className="py-24 text-center bg-transparent">
        <p className="text-yellow-300 uppercase tracking-[8px]">
          AARANYA
        </p>

        <h1 className="text-6xl md:text-7xl font-serif mt-4">
          About Us
        </h1>

        <p className="text-white-900 mt-6 text-lg">
          Where Luxury Meets Exceptional Taste
        </p>
      </section>

      {/* Our Story */}
      <motion.section
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
  className="max-w-6xl mx-auto px-8 py-20 grid md:grid-cols-2 gap-12 items-center"
>

       <Image
  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800"
  alt="Restaurant"
  width={800}
  height={600}
  className="rounded-2xl w-full h-auto"
/>

        <div>
          <h2 className="text-5xl font-serif text-yellow-500 mb-6">
            Our Story
          </h2>

          <p className="text-white-900 leading-8">
            AARANYA was created to provide an unforgettable luxury dining
            experience. Every dish is crafted with premium ingredients,
            passion, and creativity to make every visit special.
          </p>
        </div>

      </motion.section>

      {/* Why Choose Us */}
      <section className="bg-transparent py-20">

        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-5xl font-serif text-yellow-500 mb-14">
            Why Choose AARANYA
          </h2>

          <div className="grid md:grid-cols-3 gap-10">

            <motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
  viewport={{ once: true }}
  className="bg-[#111111] rounded-2xl p-8 hover:scale-105 transition-all duration-300"
>
              <h3 className="text-2xl mb-4">🍽 Premium Food</h3>
              <p className="text-white-900">
                Fresh ingredients and unforgettable flavours.
              </p>
            </motion.div>

            <motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
  viewport={{ once: true }}
  className="bg-[#111111] rounded-2xl p-8 hover:scale-105 transition-all duration-300"
>
              <h3 className="text-2xl mb-4">👨‍🍳 Expert Chefs</h3>
              <p className="text-white-900">
                World-class chefs creating signature dishes.
              </p>
            </motion.div>

           <motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
  viewport={{ once: true }}
  className="bg-[#111111] rounded-2xl p-8 hover:scale-105 transition-all duration-300"
>
              <h3 className="text-2xl mb-4">⭐ Luxury Experience</h3>
              <p className="text-white-900">
                Elegant ambience with exceptional service.
              </p>
            </motion.div>

          </div>

        </div>

      </section>
      {/* Awards Section */}
<section className="py-20 bg-transparent">
  <div className="max-w-6xl mx-auto px-8 text-center">
    <h2 className="text-5xl font-serif text-yellow-500 mb-12">
      Our Achievements
    </h2>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
      <div>
        <h3 className="text-4xl font-bold text-yellow-500">20+</h3>
        <p className="text-white-900 mt-2">Years of Excellence</p>
      </div>

      <div>
        <h3 className="text-4xl font-bold text-yellow-500">50K+</h3>
        <p className="text-white-900 mt-2">Happy Guests</p>
      </div>

      <div>
        <h3 className="text-4xl font-bold text-yellow-500">25</h3>
        <p className="text-white-900 mt-2">Awards Won</p>
      </div>

      <div>
        <h3 className="text-4xl font-bold text-yellow-500">150+</h3>
        <p className="text-white-900 mt-2">Signature Dishes</p>
      </div>
    </div>
  </div>
</section>

    </main>
  );
}