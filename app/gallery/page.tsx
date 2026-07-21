"use client";

import Navbar from "../components/navbar";
export default function GalleryPage() {
  const images = [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
    "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800",
    "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800",
    "https://images.unsplash.com/photo-1515669097368-22e68427d265?w=800",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800",
    "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800",
    "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=800",
    "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800",
    "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800",
    "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=800",
    "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800",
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

<div className="fixed inset-0 bg-black/60 -z-10"></div>
      <Navbar/>
      <section className="py-24 text-center bg-transparent">
        <p className="text-yellow-500 uppercase tracking-[8px]">
          AARANYA
        </p>

        <h1 className="text-6xl md:text-7xl font-serif mt-4">
          Gallery
        </h1>

        <p className="text-white-900 mt-6">
          Explore Our Restaurant
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`Gallery ${index + 1}`}
              className="rounded-2xl h-72 w-full object-cover hover:scale-105 transition duration-300"
            />
          ))}
        </div>
      </section>
    </main>
  );
}