"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Navbar from "../components/navbar";
export default function MenuPage() {
  const menu = [
    {
      category: "Starters",
      items: [
        { name: "Crispy Spring Rolls", price: "₹299" },
        { name: "Paneer Tikka", price: "₹349" },
        { name: "Chicken Wings", price: "₹399" },
      ],
    },
    {
      category: "Soups",
      items: [
        { name: "Tomato Soup", price: "₹199" },
        { name: "Sweet Corn Soup", price: "₹229" },
        { name: "Hot & Sour Soup", price: "₹249" },
      ],
    },
    {
      category: "Main Course",
      items: [
        { name: "Truffle Pasta", price: "₹699" },
        { name: "Grilled Salmon", price: "₹899" },
        { name: "Butter Chicken", price: "₹649" },
        { name: "Veg Biryani", price: "₹499" },
      ],
    },
    {
      category: "Desserts",
      items: [
        { name: "Chocolate Lava Cake", price: "₹299" },
        { name: "Tiramisu", price: "₹349" },
        { name: "Ice Cream Delight", price: "₹249" },
      ],
    },
    {
      category: "Drinks",
      items: [
        { name: "Fresh Lime Soda", price: "₹149" },
        { name: "Cold Coffee", price: "₹229" },
        { name: "Mojito", price: "₹249" },
      ],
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

      {/* Hero */}
      <section className="pt-24 pb-12 text-center bg-transparent">
        <p className="text-yellow-500 uppercase tracking-[8px]">
          AARANYA
        </p>

        <h1 className="text-6xl md:text-7xl font-serif mt-4">
          Our Menu
        </h1>

        <p className="text-white-900 mt-6 text-lg">
          Crafted with Passion • Served with Elegance
        </p>
      </section>

      {/* Menu */}
      <section className="max-w-5xl mx-auto px-8 py-20">
        {menu.map((section) => (
          <div key={section.category} className="mb-16">
           <motion.h2
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
  className="text-4xl font-serif text-yellow-500 mb-8"
>
  {section.category}
</motion.h2>

            <div className="space-y-6">
              {section.items.map((item) => (
    <motion.div
  key={item.name}
  initial={{ opacity: 0, x: -50 }}
  whileInView={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.5 }}
  viewport={{ once: true }}
 className="group flex justify-between items-center border border-yellow-500/20 rounded-xl p-5 hover:bg-yellow-500/10 hover:border-yellow-500 hover:scale-[1.02] transition-all duration-300"
>
 <h3 className="text-2xl transition-all duration-300 group-hover:text-yellow-500">
  {item.name}
</h3>

  <span className="text-yellow-500 text-xl font-semibold">
    {item.price}
  </span>
</motion.div>
              ))}
            </div>
              </div>
        ))}
      </section>
      {/* Chef's Special */}
<section className="py-20 bg-transparent text-center">
  <h2 className="text-5xl font-serif text-yellow-500 mb-6">
    Chef's Special
  </h2>

  <p className="text-white-900 max-w-2xl mx-auto mb-10">
    Experience our signature Truffle Butter Chicken, prepared with premium spices,
    fresh herbs, and served with handcrafted naan.
  </p>

  <Link
  href="/contact"
  className="inline-block bg-yellow-500 text-black px-8 py-3 rounded-full font-semibold hover:bg-yellow-400 transition"
>
  Reserve a Table
</Link>
</section>
    </main>
  );
}