"use client";

import { motion, Variants, Easing } from "framer-motion";

export default function QualityCommitment() {
  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const ease: Easing = [0.16, 1, 0.3, 1];

  const item: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: ease ,
      },
    },
  };

  return (
    <section className="relative py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="max-w-3xl text-center md:text-left "
        >
          <h2 className="text-3xl md:text-4xl font-semibold text-white">
            Komitmen Mutu
          </h2>

          <p className="mt-6 text-gray-400 leading-relaxed">
            PT. Aishy Health Calibration berkomitmen untuk memberikan 
            layanan kalibrasi alat kesehatan yang akurat, profesional, 
            dan sesuai dengan standar nasional maupun internasional 
            melalui penerapan sistem manajemen mutu yang berkelanjutan.
          </p>
        </motion.div>

        {/* Points */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10"
        >

          {[
            {
              title: "Standar dan Regulasi",
              desc: "Seluruh proses kalibrasi dilakukan sesuai dengan standar dan regulasi yang berlaku untuk menjamin keakuratan dan validitas hasil pengukuran.",
            },
            {
              title: "Kompetensi SDM",
              desc: "Didukung oleh tenaga teknis yang kompeten dan berpengalaman serta mengikuti pengembangan kemampuan secara berkala.",
            },
            {
              title: "Evaluasi Berkelanjutan",
              desc: "Melakukan evaluasi dan peningkatan sistem kerja secara berkesinambungan guna menjaga konsistensi dan kualitas layanan.",
            },
            {
              title: "Kepuasan Pelanggan",
              desc: "Mengutamakan kepuasan pelanggan melalui pelayanan yang transparan, responsif, dan bertanggung jawab.",
            },
          ].map((itemData, index) => (
          <motion.div
  key={index}
  variants={item}
  className="
    group relative p-6
    rounded-2xl
    bg-white/5 backdrop-blur-xl
    border border-white/15
    shadow-[0_20px_60px_rgba(0,0,0,0.45)]
    transition-all duration-300
    hover:-translate-y-2 hover:shadow-[0_30px_80px_rgba(0,0,0,0.6)]
  "
>
  {/* glow accent */}
  <div
    className="
      pointer-events-none absolute inset-0 rounded-2xl
      opacity-0 group-hover:opacity-100
      transition
      bg-linear-to-br from-indigo-500/20 via-transparent to-transparent
      blur-xl
    "
  />

  <h3 className="relative text-lg font-semibold text-white">
    {itemData.title}
  </h3>

  <p className="relative mt-3 text-gray-300 text-sm leading-relaxed">
    {itemData.desc}
  </p>
</motion.div>

          ))}

        </motion.div>
      </div>
    </section>
  );
}
