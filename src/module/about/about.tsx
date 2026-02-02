"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="relative py-32 px-6 overflow-hidden bg-[#070b16]">
      
      {/* base gradient */}
      <div className="absolute inset-0 -z-10 
        bg-linear-to-b from-[#0c1020] via-[#090c17] to-black" 
      />

      {/* floating gold blur */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: true }}
        className="absolute top-1/3 left-[-10%] -z-10 
          w-95 h-95 
          bg-yellow-500/15 blur-[180px] rounded-full"
      />

      {/* subtle radial light */}
      <div className="absolute inset-0 -z-10 
        bg-[radial-gradient(circle_at_top,rgba(255,215,120,0.08),transparent_45%)]" 
      />

      {/* grain */}
      <div className="absolute inset-0 -z-10 opacity-[0.04] 
        bg-[url('/noise.png')]" 
      />

      <div className="max-w-6xl mx-auto">
        
        {/* Title */}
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
    Tentang Perusahaan
  </motion.span>
        </motion.h2>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-2 rounded-2xl 
              bg-linear-to-br from-yellow-500/20 to-transparent blur-xl -z-10" />
            
            <img
              src="https://images.unsplash.com/photo-1521791055366-0d553872125f"
              alt="Tentang Perusahaan"
              className="rounded-2xl shadow-2xl w-full object-cover"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-left"
          >
            <p className="text-gray-300 text-lg leading-relaxed">
              Kami adalah perusahaan yang bergerak dalam layanan kalibrasi alat
              kesehatan, berkomitmen memberikan hasil yang akurat, terpercaya,
              dan sesuai standar nasional maupun internasional.
            </p>

            <p className="text-gray-300 text-lg leading-relaxed mt-4">
              Dengan dukungan tenaga ahli dan peralatan modern, kami memastikan
              setiap perangkat medis bekerja optimal dan aman digunakan.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group mt-10 inline-flex items-center gap-2
                rounded-xl bg-linear-to-r from-yellow-500 to-yellow-400
                px-6 py-3 text-sm font-semibold text-black
                shadow-[0_10px_30px_rgba(234,179,8,0.35)]
                transition-all"
            >
              Baca Selengkapnya
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
