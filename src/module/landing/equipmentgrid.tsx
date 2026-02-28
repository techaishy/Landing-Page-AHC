"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import EquipmentCard from "@/components/ui/EquipmentCard";
import { equipments, categories } from "@/lib/data/equipment";

export default function EquipmentGrid() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [activeEquipment, setActiveEquipment] = useState<number | null>(null);

  const filteredEquipments =
    activeCategory === "Semua"
      ? equipments
      : equipments.filter((item) => item.category === activeCategory);

  return (
    <section className="relative py-20 md:py-28 lg:py-32 px-4 sm:px-6 bg-[#060a14] overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-b from-[#070b16] to-[#050814]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.15),transparent_60%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_bottom,rgba(99,102,241,0.1),transparent_60%)]" />

      <div className="max-w-7xl mx-auto">

        {/* Heading tetap animasi lu */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.h2 className="text-4xl md:text-5xl font-bold text-gray-100">
            <motion.span
              className="text-transparent bg-clip-text bg-linear-to-r 
              from-white via-[#93c5fd] to-white bg-size-[300%_300%]"
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            >
              Jenis Alat yang Dikalibrasi
            </motion.span>
          </motion.h2>

          <p className="mt-6 text-gray-400 text-sm sm:text-base md:text-lg">
            Kami melayani kalibrasi berbagai alat kesehatan dengan standar akurasi tinggi.
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm transition border
                ${
                  activeCategory === cat
                    ? "bg-blue-500 text-white border-blue-400"
                    : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div
          key={activeCategory}
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08 } },
          }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
        >
         {filteredEquipments.map((item, index) => (
  <EquipmentCard
    key={index}
    icon={item.icon}
    title={item.title}
    description={item.description}
    isActive={activeEquipment === index}
    onActivate={() => setActiveEquipment(index)}
    onDeactivate={() => setActiveEquipment(null)}
  />
))}
        </motion.div>

      </div>
    </section>
  );
}