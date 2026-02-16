"use client";

import { useState } from "react";
import { motion, AnimatePresence, Variants, Easing } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const images = [
  "/assets/1.webp",
  "/assets/2.webp",
  "/assets/3.webp",
  "/assets/4.webp",
  "/assets/5.webp",
  "/assets/6.webp",
  "/assets/7.webp",
  "/assets/8.webp",
  "/assets/9.webp",
];

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () =>
    setActiveIndex((prev) => (prev + 1) % images.length);

  const prevSlide = () =>
    setActiveIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );

 const ease: Easing = [0.16, 1, 0.3, 1];

  const titleVariants: Variants = {
    hidden: { opacity: 0, y: -20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: ease } },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { 
      opacity: 1, 
      transition: { staggerChildren: 0.1, delayChildren: 0.2 } 
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: ease } },
  };

  return (
    <section className="relative w-full py-16 md:py-24 overflow-hidden ">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* TITLE */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={titleVariants}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight 
                           bg-linear-to-r from-white to-gray-400 
                           bg-clip-text text-transparent">
            Galeri Perjalanan Kami
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Menampilkan momen-momen terbaik PT. Aishy Health Calibration, dari layanan kalibrasi hingga kegiatan perusahaan.
          </p>
        </motion.div>

        {/* IMAGE CONTAINER */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="relative w-full aspect-video rounded-xl md:rounded-2xl overflow-hidden group"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              variants={itemVariants}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, scale: 1.05, transition: { duration: 0.3 } }}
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
            className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 p-2 md:p-3 rounded-full backdrop-blur-md transition"
          >
            <ChevronLeft className="text-white" size={18} />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 p-2 md:p-3 rounded-full backdrop-blur-md transition"
          >
            <ChevronRight className="text-white" size={18} />
          </button>
        </motion.div>

        {/* THUMBNAILS */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex gap-3 md:gap-4 mt-6 md:mt-8 overflow-x-auto minimal-scrollbar pb-2"
        >
          {images.map((img, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.08 }}
              onClick={() => setActiveIndex(index)}
              className={`relative min-w-20 sm:min-w-25 md:min-w-30 
                h-16 sm:h-20 md:h-24 rounded-lg md:rounded-xl 
                overflow-hidden cursor-pointer border-2 transition-all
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
        </motion.div>

      </div>
    </section>
  );
}
