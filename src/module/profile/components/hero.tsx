"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const images = [
  "/assets/1.jpeg",
  "/assets/2.jpeg",
  "/assets/3.jpeg",
  "/assets/4.jpeg",
  "/assets/5.jpeg",
  "/assets/6.jpeg",
  "/assets/7.jpeg",
  "/assets/8.jpeg",
  "/assets/9.jpeg",
];

export default function HeroProfile() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () =>
    setActiveIndex((prev) => (prev + 1) % images.length);

  const prevSlide = () =>
    setActiveIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#070b16] px-6 py-20 overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/10 via-slate-900 to-black z-0" />
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-600/20 blur-[160px] rounded-full z-0" />

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-5xl w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-10 shadow-2xl"
      >
        {/* FOTO UTAMA */}
        <div className="relative w-full h-[400px] md:h-[520px] rounded-2xl overflow-hidden group">

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              <Image
                src={images[activeIndex]}
                alt="Company Image"
                fill
                className="object-cover"
                priority
              />
            </motion.div>
          </AnimatePresence>

          {/* Arrow Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 p-3 rounded-full backdrop-blur-md transition"
          >
            <ChevronLeft className="text-white" size={22} />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 p-3 rounded-full backdrop-blur-md transition"
          >
            <ChevronRight className="text-white" size={22} />
          </button>
        </div>

        {/* THUMBNAILS */}
        <div className="flex gap-4 mt-8 overflow-x-auto scrollbar-hide pb-2">
          {images.map((img, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.08 }}
              onClick={() => setActiveIndex(index)}
              className={`relative min-w-[110px] h-[80px] rounded-xl overflow-hidden cursor-pointer border-2 transition-all
                ${
                  activeIndex === index
                    ? "border-yellow-500 shadow-lg shadow-yellow-500/30"
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
            >
              <Image
                src={img}
                alt="Thumbnail"
                fill
                className="object-cover"
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
