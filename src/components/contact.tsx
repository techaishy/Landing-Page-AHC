"use client";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section className="py-20 bg-white px-6">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-gray-900"
        >
          Hubungi Kami
        </motion.h2>

        <p className="text-gray-600 mt-4">
          Siap membantu Anda mengembangkan solusi digital terbaik.
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          className="mt-8 bg-blue-600 text-white py-3 px-6 rounded-lg shadow-md"
        >
          Hubungi Sekarang
        </motion.button>
      </div>
    </section>
  );
}
