"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function About() {
  return (
    <section id="tentangkami" className="relative py-20 md:py-32 px-5 sm:px-6 overflow-hidden ">

      <div className="
  absolute top-1/3 left-[-10%] -z-10
  w-[70vw] h-[70vw]
  md:w-95 md:h-95
  blur-[120px] md:blur-[180px]
  bg-yellow-500/15 rounded-full
"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: true }}
        className="absolute top-1/3 left-[-10%] -z-10 
          w-95 h-95 
          bg-yellow-500/15 blur-[180px] rounded-full"
      />

      <div className="absolute inset-0 -z-10 
        bg-[radial-gradient(circle_at_top,rgba(255,215,120,0.08),transparent_45%)]" 
      />


      <div className="absolute inset-0 -z-10 opacity-[0.04] 
        bg-[url('/noise.png')]" 
      />

      <div className="max-w-6xl mx-auto">
        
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
          
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-2 rounded-2xl 
              bg-linear-to-br from-yellow-500/20 to-transparent blur-xl -z-10" />
            
            <Image
              src="/assets/2.webp"
              alt="Tentang Perusahaan"
                width={500}
                height={300}

             className="
  rounded-2xl shadow-2xl w-full object-cover
  max-h-70 sm:max-h-90 md:max-h-none
"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true }}
           className="text-center md:text-left"

          >
            <p className="text-gray-300 text-lg leading-relaxed">
  Kami adalah perusahaan penyedia layanan kalibrasi alat kesehatan yang berfokus pada akurasi, kepatuhan regulasi, dan keandalan hasil pengujian sesuai standar nasional dan internasional.
</p>

<p className="text-gray-300 text-lg leading-relaxed mt-4">
  Setiap proses dilakukan secara sistematis dan terdokumentasi untuk memastikan perangkat medis berfungsi optimal, aman digunakan, serta siap mendukung pelayanan kesehatan yang berkualitas.
</p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = "/profile"}
              className="group mt-10 inline-flex items-center gap-2
                rounded-xl bg-linear-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500  shadow-blue-500/20
                px-6 py-3 text-sm font-semibold text-gray-100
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
