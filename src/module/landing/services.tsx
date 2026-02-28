"use client";
import { motion,useMotionValue, useTransform } from "framer-motion";
import { Activity, FileCheck2, Wrench } from "lucide-react";

const services = [
  {
    title: "Kalibrasi Alat Kesehatan",
    desc: "Kalibrasi alat medis seperti tensimeter, thermometer, timbangan medis, dan perangkat kesehatan lainnya sesuai standar yang berlaku.",
    icon: Activity,
  },
  {
    title: "Pemeliharaan Alat Kesehatan",
    desc: "Layanan pengecekan dan perawatan alat kesehatan untuk menjaga performa, keandalan, dan usia pakai alat.",
    icon: Wrench,
  },
  {
    title: "Sertifikat & Laporan Kalibrasi",
    desc: "Penerbitan sertifikat kalibrasi dan laporan hasil pengujian yang tertelusur untuk kebutuhan audit, akreditasi, dan legalitas.",
    icon: FileCheck2,
  },
];



export default function Services() {
   const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const x = useTransform(mouseX, [0, 1], [-60, 60]);
  const y = useTransform(mouseY, [0, 1], [-40, 40]);

  function handleMouseMove(e: React.MouseEvent) {
    mouseX.set(e.clientX / window.innerWidth);
    mouseY.set(e.clientY / window.innerHeight);
  }
  return (
    <section id="layanankami"  onMouseMove={typeof window !== "undefined" && window.innerWidth > 768 ? handleMouseMove : undefined} className="relative py-20 md:py-32 px-5 sm:px-6 overflow-hidden"
>

      <div className="
  absolute top-[30%] right-[-10%] -z-10
  w-[70vw] h-[70vw]
  md:w-105 md:h-105
  blur-[120px] md:blur-[180px]
  bg-yellow-500/15 rounded-full
" />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: true }}
        className="absolute top-[30%] right-[-10%] -z-10 
          w-105 h-105 
          bg-yellow-500/15 blur-[180px] rounded-full"
      />

      {/* radial depth */}
      <div className="absolute inset-0 -z-10 
        bg-[radial-gradient(circle_at_center,rgba(255,215,120,0.06),transparent_50%)]" />

      {/* noise */}
      <div className="absolute inset-0 -z-10 opacity-[0.04] 
        bg-[url('/noise.png')]" />

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center text-3xl md:text-4xl font-bold text-white"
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
  > Layanan Kami</motion.span>
         
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: true }}
          className="mt-4 text-center text-gray-400 max-w-2xl mx-auto"
        >
          Layanan kalibrasi alat kesehatan yang presisi dan sesuai standar regulasi untuk menjamin akurasi, keselamatan, dan kualitas layanan medis Anda.
        </motion.p>

        {/* Cards */}
        <div className="grid gap-8 sm:gap-10 md:grid-cols-3 mt-16 md:mt-20"
>
          {services.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.15, ease: "easeOut" }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="group relative rounded-2xl 
                  bg-white/5 backdrop-blur-xl border border-white/10
                  p-8 shadow-[0_20px_60px_rgba(0,0,0,0.35)]
                  transition-all md:hover:-translate-y-2"
              >
                {/* hover glow */}
                <div className="absolute inset-0 rounded-2xl opacity-0 
                  group-hover:opacity-100 transition
                  bg-linear-to-br from-yellow-500/20 to-transparent blur-xl -z-10" />

                <div className="flex items-center justify-center w-14 h-14 
                  rounded-xl bg-yellow-500/15 text-yellow-400 mb-6">
                  <Icon className="w-7 h-7" />
                </div>

                <h3 className="text-xl font-semibold text-white">
                  {item.title}
                </h3>

                <p className="text-gray-400 mt-3 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
