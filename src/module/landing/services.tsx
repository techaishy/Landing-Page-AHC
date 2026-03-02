"use client";
import { motion, useMotionValue, useTransform } from "framer-motion";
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
    <section
      id="layanankami"
      onMouseMove={
        typeof window !== "undefined" && window.innerWidth > 768
          ? handleMouseMove
          : undefined
      }
      className="relative py-20 md:py-32 px-5 sm:px-6 overflow-hidden bg-[#070b16]"
    >
      {/* BLUE BACKGROUND GLOW */}
      <div className="absolute top-[30%] right-[-10%] -z-10
        w-[70vw] h-[70vw]
        md:w-105 md:h-105
        blur-[140px] md:blur-[200px]
        bg-blue-600/15 rounded-full"
      />

      {/* radial depth */}
      <div className="absolute inset-0 -z-10
        bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.08),transparent_60%)]"
      />

      {/* noise */}
      <div className="absolute inset-0 -z-10 opacity-[0.04] bg-[url('/noise.png')]" />

      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center text-3xl md:text-4xl font-bold text-white"
        >
          <motion.span
            className="text-transparent bg-clip-text
              bg-linear-to-r from-white via-[#93c5fd] to-white
              bg-size-[300%_300%]"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            Layanan Kami
          </motion.span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: true }}
          className="mt-4 text-center text-gray-400 max-w-2xl mx-auto"
        >
          Layanan kalibrasi alat kesehatan yang presisi dan sesuai standar
          regulasi untuk menjamin akurasi, keselamatan, dan kualitas layanan medis Anda.
        </motion.p>

        {/* Cards */}
        <div className="grid gap-8 sm:gap-10 md:grid-cols-3 mt-16 md:mt-20">
          {services.map((item, i) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="relative group"
              >
                {/* Hover Border Glow */}
                <div className="absolute -inset-px rounded-3xl
                  bg-linear-to-r from-blue-500/40 via-indigo-500/40 to-blue-500/40
                  opacity-0 group-hover:opacity-100
                  transition duration-500 blur-sm"
                />

                {/* Radial Hover Glow */}
                <div className="absolute inset-0 rounded-3xl opacity-0
                  group-hover:opacity-100 transition duration-500
                  bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.25),transparent_70%)]"
                />

                {/* Card */}
                <div className="relative h-full p-8 rounded-3xl
                  bg-linear-to-b from-white/5 to-white/2
                  border border-white/10
                  backdrop-blur-xl
                  shadow-[0_10px_40px_rgba(0,0,0,0.4)]"
                >
                  {/* Icon Box */}
                  <div className="relative w-14 h-14 flex items-center justify-center
                    rounded-2xl
                    bg-blue-500/10
                    border border-blue-400/20
                    mb-6"
                  >
                    <Icon className="w-6 h-6 text-blue-400 group-hover:text-blue-300 transition" />
                  </div>

                  <h3 className="text-white font-semibold text-lg">
                    {item.title}
                  </h3>

                  <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}