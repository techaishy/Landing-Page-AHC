"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";
import { ShieldCheck, Clock, FileCheck2, Globe } from "lucide-react";

export default function TrustSection() {
  const items = [
  {
    icon: ShieldCheck,
    title: "ISO 17025 Terakreditasi",
     desc: "Sistem operasional kami disusun mengacu pada prinsip ISO/IEC 17025 untuk memastikan proses kalibrasi terdokumentasi, terkendali, dan dapat ditelusuri dengan baik.",
},
  {
    icon: Clock,
    title: "Fast Response & On-Time Service",
    desc: "Tim teknis kami siap merespon dalam waktu kurang dari 24 jam dengan sistem penjadwalan terstruktur untuk memastikan layanan cepat, tepat, dan minim downtime.",
  },
  {
    icon: FileCheck2,
    title: "Sertifikat Resmi & Sah",
   desc: "Setiap hasil kalibrasi dilengkapi sertifikat resmi yang terdokumentasi lengkap dan mendukung proses pelaporan data melalui sistem ASPAK sesuai regulasi yang berlaku."
  },
  {
    icon: Globe,
    title: "Coverage Nasional",
    desc: "Melayani rumah sakit, klinik, dan fasilitas kesehatan di seluruh Indonesia dengan dukungan teknisi berpengalaman dan sistem koordinasi yang efisien.",
  },
];

  const stats = [
    { value: 500, suffix: "+", label: "Alat Terkalibrasi" },
    { value: 55, suffix: "+", label: "Instansi & Fasilitas Dilayani" },
    { value:6, suffix: "+", label: "Bulan Operasional Aktif" },
    { value: 100, suffix: "%", label: "Dokumen Terverifikasi" },
  ];

  // Counter Component (smooth spring animation)
function Counter({ value, suffix }: { value: number; suffix: string }) {
  const count = useMotionValue(0);
  const spring = useSpring(count, {
    stiffness: 80,
    damping: 20,
  });

  const rounded = useTransform(spring, (latest) =>
    Math.floor(latest)
  );

  useEffect(() => {
    count.set(value);
  }, [value, count]);

  return (
    <motion.span>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </motion.span>
  );
}

  return (
    <section
      id="tentangkami"
      className="relative py-24 md:py-32 bg-[#070b16] overflow-hidden"
    >
      {/* background glow */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-indigo-900/10 to-transparent pointer-events-none" />
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-150 h-150 bg-blue-600/10 blur-[180px] rounded-full -z-10" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto"
        >
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-gray-100"
          >
            <span className="text-transparent bg-clip-text bg-linear-to-r from-white via-[#93c5fd] to-white bg-size-[300%_300%] animate-[gradient_8s_ease_infinite]">
              Mengapa Memilih Kami
            </span>
          </motion.h2>

          <p className="text-gray-400 mt-4 text-sm sm:text-base">
            Komitmen kami adalah memberikan layanan kalibrasi yang akurat,
            terpercaya, dan sesuai standar internasional.
          </p>
        </motion.div>

        {/* TRUST GRID */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.15 } },
          }}
          className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 60 },
                  show: { opacity: 1, y: 0 },
                }}
                whileHover={{ y: -10 }}
                className="relative group"
              >
                <div className="absolute -inset-px rounded-3xl bg-linear-to-r from-blue-500/40 via-indigo-500/40 to-blue-500/40 opacity-0 group-hover:opacity-100 transition duration-500 blur-sm" />

                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-500 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.25),transparent_70%)]" />

                <div className="relative h-full p-8 rounded-3xl bg-linear-to-b from-white/5 to-white/2 border border-white/10 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.4)]">
                  <div className="relative w-14 h-14 flex items-center justify-center rounded-2xl bg-blue-500/10 border border-blue-400/20 mb-6">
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
        </motion.div>

        {/* ===== STATS SECTION ===== */}
      
<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
  className="mt-10 md:mt-18"
>
  <div className="relative rounded-3xl border border-white/10 
                  bg-linear-to-r from-[#0f172a]/80 to-[#111827]/80 
                  backdrop-blur-xl px-6 py-5 md:px-12">

    {/* Subtle Glow */}
    <div className="absolute inset-0 bg-blue-500/5 blur-3xl rounded-3xl pointer-events-none" />

    <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">

      {stats.map((stat, index) => (
        <div
          key={index}
          className={`
            flex flex-col items-center justify-center
            py-10 px-6 text-center
            border-b border-white/10
            sm:border-b-0
            sm:border-r
            sm:border-white/10
            last:border-r-0
            lg:border-b-0
          `}
        >
          <h3 className="text-4xl sm:text-5xl font-bold text-blue-400 tracking-tight 
                         drop-shadow-[0_0_12px_rgba(59,130,246,0.5)]">
            <Counter value={stat.value} suffix={stat.suffix} />
          </h3>

          <p className="text-gray-400 text-sm mt-4">
            {stat.label}
          </p>
        </div>
      ))}

    </div>
  </div>
</motion.div>
      </div>
    </section>
  );
}