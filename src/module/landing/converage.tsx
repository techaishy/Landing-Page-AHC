"use client";

import { motion } from "framer-motion";
import MapComponent from "@/components/ui/Map";
import CoverageCard from "@/components/ui/coveragecard";
import { MapPin, Truck, Globe } from "lucide-react";

export default function CoverageSection() {
  const coverage = [
    {
      icon: Globe,
      title: "Cakupan Nasional",
      desc: "Melayani fasilitas kesehatan di berbagai wilayah Indonesia dengan sistem kerja terjadwal dan terdokumentasi.",
    },
    {
      icon: MapPin,
      title: "Area Layanan Utama",
      desc: "Fokus layanan aktif di Pulau Sumatra dan sekitarnya dengan dukungan teknisi lapangan.",
    },
    {
      icon: Truck,
      title: "Mobile Service",
      desc: "Tim teknisi siap melakukan kalibrasi langsung di lokasi fasilitas kesehatan (on-site service).",
    },
  ];

  return (
    <section id="wilayahlayanan" className="relative py-24 md:py-32 px-6 bg-[#060a14] overflow-hidden">

      {/* Background glow */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.07),transparent_60%)]" />

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <motion.h2 className="text-3xl md:text-4xl font-bold text-gray-100">
            <motion.span
              className="text-transparent bg-clip-text bg-linear-to-r from-white via-[#93c5fd] to-white bg-size-[300%_300%]"
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            >
              Cakupan Layanan
            </motion.span>
          </motion.h2>

          <p className="text-gray-400 mt-4 text-sm sm:text-base">
            Layanan kalibrasi alat kesehatan dengan sistem mobile service 
            untuk menjangkau berbagai fasilitas medis di Indonesia.
          </p>
        </motion.div>

        {/* Content */}
      <div className="mt-20 grid lg:grid-cols-2 gap-20 items-center">

  {/* MAP */}
  <motion.div
    initial={{ opacity: 0, x: -60 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true }}
    className="w-full"
  >
    <div className="w-full aspect-video lg:aspect-4/3">
      <MapComponent />
    </div>
  </motion.div>

  {/* CARDS */}
  <motion.div
    initial="hidden"
    whileInView="show"
    viewport={{ once: true }}
    variants={{
      hidden: {},
      show: { transition: { staggerChildren: 0.2 } },
    }}
    className="grid sm:grid-cols-2 lg:grid-cols-1 gap-8"
  >
    {coverage.map((item, index) => (
      <CoverageCard key={index} {...item} />
    ))}
  </motion.div>

</div>
      </div>
    </section>
  );
}