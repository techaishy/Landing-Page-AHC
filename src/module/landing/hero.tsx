"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function Hero() {
  const router = useRouter();

  const handleConsultationClick = () => {
    router.push("/konsultasi");
  };

  return (
    <section
      id="#"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#070b16]"
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 z-0 bg-linear-to-br from-indigo-900/10 via-slate-900 to-black" />

      <motion.div
        className="
          absolute top-[-30%] left-1/2 -translate-x-1/2
          w-[120vw] h-[120vw]
          sm:w-[90vw] sm:h-[90vw]
          md:w-200 md:h-200
          bg-indigo-600/20 blur-[120px] sm:blur-[140px]
          rounded-full z-0
        "
        animate={{ x: [-60, 60, -60], y: [0, 40, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.18),transparent_45%)]" />
      <div className="absolute inset-0 z-0 opacity-[0.04] bg-[url('/noise.png')]" />

      {/* CONTENT */}
      <div className="relative z-10 max-w-6xl mx-auto min-h-screen grid md:grid-cols-2 gap-12 px-6 items-center">

        {/* TEXT COLUMN */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="flex flex-col justify-center"
        >
          {/* TITLE */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="
              mt-12 sm:mt-0
              text-3xl sm:text-4xl md:text-5xl
              font-bold leading-tight tracking-tight
              text-left
            "
          >
            <motion.span
              className="
                block text-transparent bg-clip-text
                bg-linear-to-r from-white via-[#93c5fd] to-white
                bg-size-[300%_300%]
              "
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              Layanan Kalibrasi
            </motion.span>

            <motion.span
              className="
                block mt-2 text-transparent bg-clip-text
                bg-linear-to-r from-white via-[#60a5fa] to-white
                bg-size-[300%_300%]
              "
              animate={{ backgroundPosition: ["100% 50%", "0% 50%", "100% 50%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              Bersertifikasi ISO 17025
            </motion.span>
          </motion.h1>

          {/* IMAGE — MOBILE ONLY */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative my-6 md:hidden"
          >
            <motion.div
              className="absolute -inset-1 rounded-2xl bg-linear-to-r from-indigo-500/40 to-blue-500/30 blur-xl"
              animate={{ opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 4, repeat: Infinity }}
            />

            <motion.img
              src="https://images.unsplash.com/photo-1521791055366-0d553872125f"
              alt="Corporate"
              className="relative rounded-2xl shadow-2xl w-full max-h-72 object-cover"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>

          {/* DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="
              text-gray-300 mt-4 text-base sm:text-lg
              max-w-xl text-left
              mx-auto md:mx-0
            "
          >
            Solusi kalibrasi alat kesehatan yang presisi untuk mendukung
            operasional fasilitas kesehatan Anda.
          </motion.p>

          {/* CTA */}
          <motion.button
            whileHover={{ scale: 1.06 }}
            animate={{
              boxShadow: [
                "0 0 0 rgba(59,130,246,0)",
                "0 0 35px rgba(59,130,246,0.45)",
                "0 0 0 rgba(59,130,246,0)",
              ],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="
              mt-8 w-fit
              bg-blue-600 hover:bg-blue-500
              text-white py-3 px-7 rounded-xl
              mx-auto md:mx-0
            "
            onClick={handleConsultationClick}
          >
            Konsultasi Sekarang →
          </motion.button>
        </motion.div>

        {/* IMAGE — DESKTOP ONLY */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative hidden md:block"
        >
          <motion.div
            className="absolute -inset-1 rounded-2xl bg-linear-to-r from-indigo-500/40 to-blue-500/30 blur-xl"
            animate={{ opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 4, repeat: Infinity }}
          />

          <motion.img
            src="https://images.unsplash.com/photo-1521791055366-0d553872125f"
            alt="Corporate"
            className="relative rounded-2xl shadow-2xl w-full object-cover"
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

      </div>
    </section>
  );
}
