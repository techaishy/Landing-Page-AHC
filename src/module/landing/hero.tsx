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
      className="relative min-h-svh md:min-h-screen flex items-center justify-center overflow-hidden bg-[#070b16] py-24 md:py-0"
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 z-0 bg-linear-to-br from-indigo-900/10 via-slate-900 to-black" />

      <motion.div
        className="absolute top-[-30%] left-1/2 -translate-x-1/2
        w-[120vw] h-[120vw]
        sm:w-[90vw] sm:h-[90vw]
        md:w-200 md:h-200
        bg-indigo-600/20 blur-[120px] sm:blur-[140px]
        rounded-full z-0"
        animate={{ x: [-60, 60, -60], y: [0, 40, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.18),transparent_45%)]" />
      <div className="absolute inset-0 z-0 opacity-[0.04] bg-[url('/noise.png')]" />

      {/* CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 px-6 items-center">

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
            className="mt-6 md:mt-0 text-2xl sm:text-3xl md:text-5xl font-bold leading-snug md:leading-tight tracking-tight text-left"
          >
            <motion.span
              className="block text-transparent bg-clip-text
              bg-linear-to-r from-white via-[#93c5fd] to-white
              bg-size-[300%_300%]"
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              Layanan Kalibrasi
            </motion.span>

            <motion.span
              className="block mt-2 text-transparent bg-clip-text
              bg-linear-to-r from-white via-[#60a5fa] to-white
              bg-size-[300%_300%]"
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
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-300 mt-6 text-base sm:text-lg max-w-xl"
          >
            Melayani rumah sakit, klinik, puskesmas, dan laboratorium
            dengan standar mutu ISO 17025, teknisi berpengalaman,
            serta laporan sertifikat resmi yang terverifikasi.
          </motion.p>

          {/* IMAGE — MOBILE */}
<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.9 }}
  className="relative my-10 md:hidden"
>
  <motion.div
    className="absolute -inset-1 rounded-3xl bg-linear-to-r from-indigo-500/40 to-blue-500/30 blur-xl"
    animate={{ opacity: [0.4, 0.7, 0.4] }}
    transition={{ duration: 4, repeat: Infinity }}
  />

  <motion.img
    src="https://images.unsplash.com/photo-1521791055366-0d553872125f"
    alt="Corporate"
    className="relative rounded-3xl shadow-2xl w-full max-h-72 object-cover"
    animate={{ y: [0, -8, 0] }}
    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
  />
</motion.div>

          {/* CTA */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
           <motion.a
      href="https://wa.me/6282267016423?text=Halo%20PT.%20Aishy%20Health%20Calibration,%20saya%20ingin%20konsultasi%20kalibrasi%20alat%20kesehatan."
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.97 }}
      className="relative w-full sm:w-auto inline-flex items-center justify-center gap-3 py-3.5 px-8 rounded-xl font-semibold text-white overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #1d4ed8 0%, #2563eb 50%, #1e40af 100%)",
        backgroundSize: "300% 300%",
        boxShadow: "0 4px 20px rgba(37,99,235,0.35), 0 0 0 1px rgba(59,130,246,0.2)",
      }}
    >
      {/* Animated gradient shift */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, #1e40af 0%, #3b82f6 45%, #2563eb 100%)",
          backgroundSize: "300% 300%",
        }}
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Shine sweep */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.2) 50%, transparent 80%)",
        }}
        animate={{ x: ["-120%", "220%"] }}
        transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 1.5, ease: "easeInOut" }}
      />

      {/* Pulse ring */}
      <motion.div
        className="absolute inset-0 rounded-xl pointer-events-none"
        animate={{
          boxShadow: [
            "0 0 0 0px rgba(59,130,246,0.5)",
            "0 0 0 9px rgba(59,130,246,0)",
          ],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
      />

      {/* Icon bounce */}
      <motion.span
        className="relative z-10"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <MessageCircle size={16} strokeWidth={2} />
      </motion.span>

      <span className="relative z-10 tracking-wide text-base">Konsultasi Gratis</span>

      {/* Arrow */}
      <motion.span
        className="relative z-10"
        animate={{ x: [0, 4, 0] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <ArrowRight size={15} strokeWidth={2.5} />
      </motion.span>
    </motion.a>

           <motion.button
      onClick={handleConsultationClick}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.97 }}
      className="relative w-full sm:w-auto inline-flex items-center justify-center gap-3 py-3.5 px-8 rounded-xl font-semibold text-base overflow-hidden"
      style={{
        background: "rgba(59,130,246,0.06)",
        border: "1px solid rgba(59,130,246,0.35)",
        color: "rgba(147,197,253,0.9)",
      }}
    >
      {/* Hover fill layer */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        style={{ background: "rgba(59,130,246,0.1)" }}
        transition={{ duration: 0.2 }}
      />

      {/* Animated border glow */}
      <motion.div
        className="absolute inset-0 rounded-xl pointer-events-none"
        animate={{
          boxShadow: [
            "0 0 0px rgba(59,130,246,0)",
            "0 0 14px rgba(59,130,246,0.25)",
            "0 0 0px rgba(59,130,246,0)",
          ],
        }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Subtle shine sweep */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(105deg, transparent 25%, rgba(147,197,253,0.1) 50%, transparent 75%)",
        }}
        animate={{ x: ["-120%", "220%"] }}
        transition={{ duration: 2, repeat: Infinity, repeatDelay: 2, ease: "easeInOut" }}
      />

      {/* Icon */}
      <motion.span
        className="relative z-10"
        animate={{ rotate: [0, -8, 8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
      >
        <FileText size={16} strokeWidth={2} />
      </motion.span>

      <span className="relative z-10 tracking-wide">Minta Penawaran</span>
    </motion.button>
          </div>

  
        </motion.div>

        {/* IMAGE — DESKTOP */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative hidden md:block scale-105"
        >
          <motion.div
            className="absolute -inset-1 rounded-3xl bg-linear-to-r from-indigo-500/40 to-blue-500/30 blur-xl"
            animate={{ opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 4, repeat: Infinity }}
          />

          <motion.img
            src="https://images.unsplash.com/photo-1521791055366-0d553872125f"
            alt="Corporate"
            className="relative rounded-3xl shadow-2xl w-full object-cover"
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </section>
  );
}