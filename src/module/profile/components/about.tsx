"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

export default function AboutProfile() {
  return (
    <section className="relative pt-30 pb-24 md:pt-28 md:pb-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* CARD */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="relative bg-white/4 backdrop-blur-2xl border border-white/10 
                     rounded-3xl p-6 md:p-14 shadow-[0_20px_80px_rgba(0,0,0,0.4)] overflow-hidden"
        >
          {/* Subtle Glow */}
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-indigo-500/10 blur-[160px] rounded-full" />

          {/* HEADER */}
          <motion.div
            variants={fadeUp}
            className="text-center max-w-3xl mx-auto"
          >
            <h2
              className="text-3xl md:text-4xl font-bold tracking-tight 
                           bg-linear-to-r from-white to-gray-400 
                           bg-clip-text text-transparent"
            >
              PT. AISHY HEALTH CALIBRATION
            </h2>

            <p className="text-gray-400 mt-5 text-base md:text-lg leading-relaxed">
              Perusahaan profesional yang berfokus pada layanan kalibrasi alat
              kesehatan dengan standar mutu nasional dan internasional.
            </p>
          </motion.div>

          {/* CONTENT */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-[1.25fr_0.9fr] gap-12 md:gap-16 items-start">
            {/* IMAGE */}
            <motion.div variants={fadeUp} className="relative">
              <div
                className="relative w-full aspect-4/3 md:aspect-16/12
 rounded-2xl overflow-hidden 
                              shadow-2xl border border-white/10"
              >
                <Image
                  src="/assets/2.webp"
                  alt="PT Aishy Health Calibration"
                  fill
                  className="object-cover transition-transform duration-700 ease-out hover:scale-105"
                />
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="text-gray-300
           space-y-4
           text-base md:text-lg
           leading-loose
           "
            >
              <p>
                PT. Aishy Health Calibration berdiri sejak juni 2024 dan bergerak
                dalam bidang jasa kalibrasi alat kesehatan, berkomitmen
                memberikan layanan profesional, akurat, dan terpercaya.
              </p>

              <p>
                Fokus kami memastikan setiap alat bekerja optimal, memenuhi
                regulasi yang berlaku, serta mendukung pelayanan medis yang aman
                dan berkualitas.
              </p>

              <p>
                Setiap layanan dilakukan dengan standar prosedur yang jelas
                serta pengendalian mutu yang konsisten untuk menjamin hasil
                kalibrasi yang presisi dan dapat dipertanggungjawabkan.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
