"use client";

import { motion } from "framer-motion";

export default function Maps() {
  return (
    <section className="relative py-24 bg-linear-to-b from-gray-950 via-gray-900 to-gray-950 text-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">

        {/* ===== HEADER ===== */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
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

          <p className="text-gray-400 text-lg">
            Kunjungi kantor PT. Aishy Health Calibration
          </p>
        </motion.div>

        {/* ===== CONTENT GRID ===== */}
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* ===== MAP CARD ===== */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl backdrop-blur-sm group"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d50778.12826751704!2d95.32183756882554!3d5.63070049535152!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x304037003db1b839%3A0xe15db5985d9486d7!2sPT.%20AISHY%20HEALTH%20CALIBRATION!5e1!3m2!1sid!2sid!4v1770110798883!5m2!1sid!2sid"
              className="w-full h-100 border-0 group-hover:scale-105 transition duration-700 ease-out"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          {/* ===== INFO CARD ===== */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-xl"
          >
            <h3 className="text-2xl md:text-3xl font-semibold mb-4">
              PT. Aishy Health Calibration
            </h3>

            <p className="text-gray-400 leading-relaxed mb-6">
              Penyedia layanan kalibrasi alat kesehatan profesional dan terpercaya 
              dengan standar mutu tinggi dan tenaga ahli berpengalaman.
            </p>

            <div className="space-y-4 text-gray-300">
              <div>
                <p className="text-sm text-gray-500">Alamat</p>
                <p>Kajhu, Kec. Baitussalam, Kabupaten Aceh Besar, Aceh</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Jam Operasional</p>
                <p>Senin - Sabtu • 08.00 - 17.00</p>
              </div>
            </div>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              href="https://maps.google.com/?q=PT.%20AISHY%20HEALTH%20CALIBRATION"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center px-6 py-3 rounded-xl font-medium bg-linear-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 transition shadow-lg shadow-blue-500/20"
            >
              Buka di Google Maps
            </motion.a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
