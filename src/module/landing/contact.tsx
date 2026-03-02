"use client";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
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
      onMouseMove={typeof window !== "undefined" && window.innerWidth > 768 ? handleMouseMove : undefined}
     className="relative py-20 md:py-32 px-5 sm:px-6 overflow-hidden "

    >

 

      {/* CONTENT */}
      <div className="relative z-10 max-w-5xl mx-auto text-center">
      <motion.h2
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, ease: "easeOut" }}
  viewport={{ once: true }}
  className="text-3xl sm:text-4xl font-bold"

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
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.97 }}
      className="relative mt-12 inline-flex items-center gap-3 px-10 py-4 rounded-xl font-semibold text-black overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #c9a227 0%, #f0cc60 40%, #d4af37 60%, #b8860b 100%)",
        backgroundSize: "300% 300%",
        boxShadow: "0 4px 24px rgba(212,175,55,0.3), 0 0 0 1px rgba(212,175,55,0.2)",
      }}
    >
      {/* Animated gradient shift */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, #c9a227 0%, #f5d060 40%, #d4af37 60%, #b8860b 100%)",
          backgroundSize: "300% 300%",
        }}
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Shine sweep — loops forever */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.35) 50%, transparent 80%)",
        }}
        animate={{ x: ["-120%", "220%"] }}
        transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 1.2, ease: "easeInOut" }}
      />

      {/* Pulse ring */}
      <motion.div
        className="absolute inset-0 rounded-xl pointer-events-none"
        animate={{
          boxShadow: [
            "0 0 0 0px rgba(212,175,55,0.5)",
            "0 0 0 8px rgba(212,175,55,0)",
          ],
        }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
      />

      {/* Label */}
      <span className="relative z-10 tracking-wide">Konsultasi Sekarang</span>

      {/* Animated arrow */}
      <motion.span
        className="relative z-10"
        animate={{ x: [0, 4, 0] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ArrowRight size={16} strokeWidth={2.5} />
      </motion.span>
    </motion.button>
        </Link>
      </div>
    </section>
  );
}
