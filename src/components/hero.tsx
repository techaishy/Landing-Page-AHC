"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center bg-gray-50 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Layanan Kalibrasi Bersertifikasi ISO 17025 
          </h1>
          <p className="text-gray-600 mt-4 text-lg">
          Solusi kalibrasi alat kesehatan yang presisi untuk mendukung operasional fasilitas kesehatan Anda.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="mt-8 w-fit bg-blue-600 text-white py-3 px-6 rounded-lg shadow-md"
          >
            Konsultasi Sekarang
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img 
            src="https://images.unsplash.com/photo-1521791055366-0d553872125f" 
            className="rounded-xl shadow-xl"
            alt="Corporate"
          />
        </motion.div>
      </div>
    </section>
  );
}
