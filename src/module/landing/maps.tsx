"use client";

import { motion } from "framer-motion";

export default function Maps() {
  return (
    <section id="/" className="py-20 bg-gray-950 text-white">
      <div className="max-w-6xl mx-auto px-4">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
         <motion.h2 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center text-3xl md:text-4xl font-bold text-gray-100"
          
        >
          
  <motion.span
    className="
      text-transparent bg-clip-text
      bg-linear-to-r
      from-white via-[#93c5fd] to-white
      bg-size-[300%_300%]
    "
    animate={{
      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
    }}
    transition={{
      duration: 8,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  >
    Lokasi Kantor
  </motion.span>
        </motion.h2>
          <p className="text-gray-400 mt-2">
            Kunjungi kantor PT. Aishy Health Calibration
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 items-center">

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="w-full h-100 overflow-hidden rounded-2xl shadow-lg"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d50778.12826751704!2d95.32183756882554!3d5.63070049535152!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x304037003db1b839%3A0xe15db5985d9486d7!2sPT.%20AISHY%20HEALTH%20CALIBRATION!5e1!3m2!1sid!2sid!4v1770110798883!5m2!1sid!2sid"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold mb-4">
              PT. Aishy Health Calibration
            </h3>

            <p className="text-gray-400 mb-4">
              Penyedia layanan kalibrasi alat kesehatan profesional dan terpercaya.
            </p>

            <p className="text-gray-300 mb-2">
              📍 Kajhu, Kec. Baitussalam, Kabupaten Aceh Besar, Aceh
            </p>

            <p className="text-gray-300 mb-6">
              🕒 Senin - Sabtu : 08.00 - 17.00
            </p>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://maps.google.com/?q=PT.%20AISHY%20HEALTH%20CALIBRATION"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-blue-500 hover:bg-blue-600 transition px-6 py-3 rounded-xl font-semibold"
            >
              Buka di Google Maps
            </motion.a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
