"use client";

import { motion } from "framer-motion";
import { ArrowRight, FileText, MessageCircle } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Hero() {
  const router = useRouter();

  const handleConsultationClick = () => {
    router.push("/konsultasi");
  };

  return (
    <section
      id="#"
      className="relative min-h-svh flex items-center justify-center overflow-hidden bg-[#070b16]"
    >
      {/* BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/assets/teknisi.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 z-1 bg-black/20" />
      <div className="absolute inset-0 z-2gbg-linear-to-brrom-indigo-950/30 via-slate-950/45 to-black/40" />

      {/* Glow blob */}
      <motion.div
        className="absolute top-[-10%] left-1/2 -translate-x-1/2
          w-[200vw] h-[200vw]
          sm:w-[150vw] sm:h-[150vw]
          md:w-screen md:h-[100vw]
          lg:w-[70vw] lg:h-[70vw]
          bg-indigo-600/10 blur-[80px] sm:blur-[120px] md:blur-[140px]
          rounded-full z-2 pointer-events-none"
        animate={{ x: [-40, 40, -40], y: [0, 30, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="absolute inset-0 z-2 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.12),transparent_50%)] pointer-events-none" />
   

      {/* CONTENT */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 py-20 sm:py-28 lg:py-0 lg:min-h-screen flex items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="flex flex-col justify-center w-full max-w-85 min-[400px]:max-w-sm sm:max-w-lg md:max-w-xl lg:max-w-2xl"
        >
       

          {/* TITLE */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-[2rem] min-[400px]:text-[2.25rem] pt-15 sm:text-5xl md:text-5xl lg:text-6xl font-bold leading-[1.15] tracking-tight text-left"
          >
            <motion.span
              className="block text-transparent bg-clip-text"
              style={{
                backgroundImage: "linear-gradient(90deg, #ffffff, #93c5fd, #ffffff)",
                backgroundSize: "300% 100%",
              }}
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              Layanan Kalibrasi
            </motion.span>

            <motion.span
              className="block mt-1 sm:mt-2 text-transparent bg-clip-text"
              style={{
                backgroundImage: "linear-gradient(90deg, #ffffff, #60a5fa, #ffffff)",
                backgroundSize: "300% 100%",
              }}
              animate={{ backgroundPosition: ["100% 50%", "0% 50%", "100% 50%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              Bersertifikasi ISO 17025
            </motion.span>
          </motion.h1>

          {/* DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="text-gray-200/90 mt-4 sm:mt-5 md:mt-6 text-sm sm:text-base md:text-lg max-w-75 min-[400px]:max-w-xs sm:max-w-md md:max-w-xl leading-relaxed drop-shadow-md"
          >
            Melayani rumah sakit, klinik, puskesmas, dan laboratorium
            dengan standar mutu ISO 17025, teknisi berpengalaman,
            serta laporan sertifikat resmi yang terverifikasi.
          </motion.p>

          {/* CTA BUTTONS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-7 sm:mt-9 md:mt-10 flex flex-col min-[400px]:flex-row gap-3 sm:gap-4 w-full"
          >
            {/* Tombol WhatsApp */}
            <motion.a
              href="https://wa.me/6282267016423?text=Halo%20PT.%20Aishy%20Health%20Calibration,%20saya%20ingin%20konsultasi%20kalibrasi%20alat%20kesehatan."
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="relative inline-flex items-center justify-center gap-2 py-3 sm:py-3.5 px-5 sm:px-7 rounded-xl font-semibold text-white text-sm sm:text-base overflow-hidden w-full min-[400px]:w-auto min-[400px]:flex-1"
              style={{
                background: "linear-gradient(135deg, #1d4ed8 0%, #2563eb 50%, #1e40af 100%)",
                boxShadow: "0 4px 20px rgba(37,99,235,0.45), 0 0 0 1px rgba(59,130,246,0.2)",
              }}
            >
              <motion.div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(135deg, #1e40af 0%, #3b82f6 45%, #2563eb 100%)",
                  backgroundSize: "300% 300%",
                }}
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: "linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.2) 50%, transparent 80%)",
                }}
                animate={{ x: ["-120%", "220%"] }}
                transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 1.5, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute inset-0 rounded-xl pointer-events-none"
                animate={{
                  boxShadow: ["0 0 0 0px rgba(59,130,246,0.5)", "0 0 0 9px rgba(59,130,246,0)"],
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
              />
              <motion.span
                className="relative z-10 shrink-0"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <MessageCircle size={15} strokeWidth={2} />
              </motion.span>
              <span className="relative z-10 tracking-wide whitespace-nowrap">Konsultasi Gratis</span>
              <motion.span
                className="relative z-10 shrink-0"
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowRight size={14} strokeWidth={2.5} />
              </motion.span>
            </motion.a>

            {/* Tombol Penawaran */}
            <motion.button
              onClick={handleConsultationClick}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="relative inline-flex items-center justify-center gap-2 py-3 sm:py-3.5 px-5 sm:px-7 rounded-xl font-semibold text-sm sm:text-base overflow-hidden w-full min-[400px]:w-auto min-[400px]:flex-1"
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(147,197,253,0.4)",
                color: "rgba(219,234,254,0.95)",
                backdropFilter: "blur(8px)",
              }}
            >
              <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{ background: "rgba(59,130,246,0.12)", opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
              />
              <motion.div
                className="absolute inset-0 rounded-xl pointer-events-none"
                animate={{
                  boxShadow: [
                    "0 0 0px rgba(59,130,246,0)",
                    "0 0 16px rgba(59,130,246,0.3)",
                    "0 0 0px rgba(59,130,246,0)",
                  ],
                }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: "linear-gradient(105deg, transparent 25%, rgba(147,197,253,0.1) 50%, transparent 75%)",
                }}
                animate={{ x: ["-120%", "220%"] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 2, ease: "easeInOut" }}
              />
              <motion.span
                className="relative z-10 shrink-0"
                animate={{ rotate: [0, -8, 8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
              >
                <FileText size={15} strokeWidth={2} />
              </motion.span>
              <span className="relative z-10 tracking-wide whitespace-nowrap">Minta Penawaran</span>
            </motion.button>
          </motion.div>

          {/* TRUST BADGES */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-7 sm:mt-9 md:mt-10 flex flex-wrap gap-x-4 gap-y-2.5 text-[11px] sm:text-xs text-gray-400"
          >
            {["Teknisi Bersertifikat", "Laporan Resmi Terverifikasi", "Respons Cepat 24 Jam"].map((item) => (
              <span key={item} className="flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5 text-blue-400 shrink-0" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M13.78 4.22a.75.75 0 010 1.06l-7.25 7.25a.75.75 0 01-1.06 0L2.22 9.28a.75.75 0 011.06-1.06L6 10.94l6.72-6.72a.75.75 0 011.06 0z" />
                </svg>
                {item}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}