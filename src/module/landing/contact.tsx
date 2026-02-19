"use client";
import { motion, useMotionValue, useTransform } from "framer-motion";
import Link from "next/link";

export default function Contact() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const x = useTransform(mouseX, [0, 1], [-40, 40]);
  const y = useTransform(mouseY, [0, 1], [-30, 30]);

  function handleMouseMove(e: React.MouseEvent) {
    mouseX.set(e.clientX / window.innerWidth);
    mouseY.set(e.clientY / window.innerHeight);
  }

  return (
    <section
    id="kontak"
      onMouseMove={handleMouseMove}
      className="relative py-32 px-6 overflow-hidden bg-[#070b16]"
    >
      {/* MAIN INDIGO GLOW (NYAMBUNG HERO) */}
      <motion.div
        style={{ x, y }}
        className="absolute inset-0
        bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.16),transparent_60%)]
        blur-[140px]"
      />

      {/* SECONDARY GOLD ACCENT (HALUS BANGET) */}
      <motion.div
        animate={{ opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
        w-105 h-105
        bg-[#d4af37]/10 blur-[160px] rounded-full"
      />

      {/* SOFT GRADIENT FLOW */}
      <motion.div
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 12, repeat: Infinity }}
        className="absolute inset-0
        bg-[linear-gradient(120deg,rgba(255,255,255,0.03),transparent)]"
      />

      {/* CONTENT */}
      <div className="relative z-10 max-w-5xl mx-auto text-center">
      <motion.h2
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, ease: "easeOut" }}
  viewport={{ once: true }}
  className="text-4xl font-bold"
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
    Hubungi Kami
  </motion.span>
</motion.h2>


        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-slate-400 max-w-xl mx-auto"
        >
          Siap membantu Anda dengan layanan profesional yang presisi,
          terpercaya, dan sesuai standar internasional.
        </motion.p>

    <Link href="/konsultasi">
        <motion.button
          whileHover={{
            scale: 1.06,
            boxShadow: "0 0 45px rgba(212,175,55,0.45)",
          }}
          whileTap={{ scale: 0.97 }}
          className="mt-12 inline-flex items-center gap-3
          px-10 py-4 rounded-xl font-semibold
          bg-[#d4af37] text-black"
        >
          Konsultasi Sekarang →
        </motion.button>
        </Link>
      </div>
    </section>
  );
}
