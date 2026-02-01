"use client";
import { motion } from "framer-motion";
import {ArrowRight} from 'lucide-react';

export default function About() {
  return (
    <section className="py-20 bg-white px-6">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-gray-900"
        >
          Tentang Perusahaan
        </motion.h2>
<div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
  
  <motion.div
    initial={{ opacity: 0, x: -40 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true }}
  >
    <img
      src="https://images.unsplash.com/photo-1521791055366-0d553872125f"
      alt="Tentang Perusahaan"
      className="rounded-xl shadow-xl w-full"
    />
  </motion.div>

  <motion.div
    initial={{ opacity: 0, x: 40 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true }}
  >
    <p className="text-gray-700 text-lg text-justify leading-relaxed">
      Kami adalah perusahaan yang bergerak dalam layanan kalibrasi alat kesehatan,
      berkomitmen memberikan hasil yang akurat, terpercaya, dan sesuai standar
      nasional maupun internasional. Dengan dukungan tenaga ahli dan peralatan
      modern, kami memastikan setiap perangkat medis bekerja optimal dan aman
      digunakan.
    </p>

    <div className="mt-6 items-start">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="mt-8 w-fit bg-blue-600 text-white py-3 px-6 rounded-lg shadow-md"
          >
            Baca Selengkapnya <ArrowRight className="inline-block ml-2" />
          </motion.button>
          </div>
  </motion.div>
</div>

      </div>
    </section>
  );
}
