"use client";

import { motion } from "framer-motion";
import TargetCard from "@/components/ui/TargetCard";
import { Hospital, Building2, Microscope, Stethoscope, HeartPulse, Landmark } from "lucide-react";

export default function TargetMarketSection() {
  const markets = [
    {
      icon: Hospital,
      title: "Rumah Sakit",
      desc: "Mendukung kalibrasi alat medis untuk memastikan akurasi, keselamatan pasien, dan kepatuhan terhadap regulasi.",
    },
    {
      icon: Building2,
      title: "Klinik",
      desc: "Layanan kalibrasi yang efisien dan terdokumentasi untuk menunjang operasional klinik secara optimal.",
    },
    {
      icon: HeartPulse,
      title: "Puskesmas",
      desc: "Membantu fasilitas kesehatan tingkat pertama menjaga kualitas dan keandalan peralatan medis.",
    },
    {
      icon: Microscope,
      title: "Laboratorium",
      desc: "Kalibrasi alat laboratorium untuk memastikan hasil pengujian tetap presisi dan terpercaya.",
    },
    {
      icon: Stethoscope,
      title: "Praktik Mandiri",
      desc: "Solusi kalibrasi fleksibel untuk dokter dan tenaga medis praktik mandiri.",
    },
    {
      icon: Landmark,
      title: "Institusi Pemerintah",
      desc: "Mendukung program kalibrasi alat kesehatan untuk Dinas Kesehatan dan fasilitas layanan di bawah naungannya.",
    }
  ];

  return (
    <section id="mitralayanan" className="relative py-24 md:py-32 px-6 overflow-hidden bg-[#060a14]">

      {/* subtle glow background */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.08),transparent_60%)]" />

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto"
        >
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-gray-100"
          >
            <motion.span
              className="text-transparent bg-clip-text bg-linear-to-r from-white via-[#93c5fd] to-white bg-size-[300%_300%]"
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            >
              Kami Melayani
            </motion.span>
          </motion.h2>

          <p className="text-gray-400 mt-4 text-sm sm:text-base">
            Layanan kalibrasi kami dirancang untuk berbagai fasilitas kesehatan 
            dan institusi medis dengan kebutuhan standar mutu yang tinggi.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.15 } },
          }}
          className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {markets.map((item, index) => (
            <TargetCard key={index} {...item} />
          ))}
        </motion.div>

      </div>
    </section>
  );
}