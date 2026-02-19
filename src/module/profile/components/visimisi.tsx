"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

export default function VisiMisi() {
  return (
    <section className="relative py-10 md:py-12 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* HEADER */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight 
                         bg-linear-to-r from-white to-gray-400 
                         bg-clip-text text-transparent">
           VISI & MISI
          </h2>

          <p className="text-gray-400 mt-5 text-base md:text-lg leading-relaxed">
            Komitmen kami dalam menghadirkan layanan kalibrasi alat kesehatan
            yang profesional dan terpercaya.
          </p>
        </motion.div>

        {/* CONTENT */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">

          {/* VISI */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="bg-white/4 backdrop-blur-2xl border border-white/10 
                       rounded-3xl p-8 md:p-10 
                       shadow-[0_20px_60px_rgba(0,0,0,0.35)] "
          >
            <h3 className="text-2xl font-semibold text-white mb-6">
              Visi
            </h3>

            <p className="text-gray-300 leading-relaxed">
              Menjadi perusahaan jasa kalibrasi alat kesehatan yang unggul,
              terpercaya, dan berstandar nasional maupun internasional
              dalam mendukung peningkatan kualitas layanan kesehatan.
            </p>
          </motion.div>

          {/* MISI */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="bg-white/4 backdrop-blur-2xl border border-white/10 
                       rounded-3xl p-8 md:p-10 
                       shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
          >
            <h3 className="text-2xl font-semibold text-white mb-6">
              Misi
            </h3>

            <ul className="space-y-4 list-disc   text-gray-300 leading-relaxed">
              <li>
                Memberikan layanan kalibrasi yang akurat dan sesuai standar regulasi.
              </li>
              <li>
                Menjaga konsistensi kualitas melalui sistem kerja terstruktur.
              </li>
              <li>
                Meningkatkan kompetensi tenaga ahli secara berkelanjutan.
              </li>
              <li>
                Membangun kemitraan jangka panjang dengan fasilitas kesehatan.
              </li>
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
