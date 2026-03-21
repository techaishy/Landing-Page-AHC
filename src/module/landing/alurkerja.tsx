"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  MessageSquare,
  CalendarCheck,
  Wrench,
  ClipboardCheck,
  HandshakeIcon,
  FileCheck,
  Users,
  ShieldCheck,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: <MessageSquare size={22} />,
    title: "Konsultasi & Identifikasi Kebutuhan",
    desc: "Tim kami menerima permintaan dari rumah sakit atau fasyankes dan mengidentifikasi jenis alat medis yang akan dikalibrasi.",
    color: "#3B82F6",
    glow: "rgba(59,130,246,0.2)",
    border: "rgba(59,130,246,0.25)",
  },
  {
    number: "02",
    icon: <CalendarCheck size={22} />,
    title: "Penjadwalan & Persiapan",
    desc: "Kami menjadwalkan kunjungan teknisi dan memastikan seluruh peralatan kalibrasi siap digunakan sesuai standar.",
    color: "#6366F1",
    glow: "rgba(99,102,241,0.2)",
    border: "rgba(99,102,241,0.25)",
  },
  {
    number: "03",
    icon: <Wrench size={22} />,
    title: "Pelaksanaan Kalibrasi",
    desc: "Proses kalibrasi dilakukan langsung di lokasi dengan prosedur yang sesuai regulasi dan standar teknis.",
    color: "#06B6D4",
    glow: "rgba(6,182,212,0.2)",
    border: "rgba(6,182,212,0.25)",
  },
  {
    number: "04",
    icon: <ClipboardCheck size={22} />,
    title: "Verifikasi & Dokumentasi",
    desc: "Setiap alat diverifikasi hasilnya dan dibuatkan laporan resmi sebagai bukti kalibrasi yang sah.",
    color: "#10B981",
    glow: "rgba(16,185,129,0.2)",
    border: "rgba(16,185,129,0.25)",
  },
  {
    number: "05",
    icon: <HandshakeIcon size={22} />,
    title: "Serah Terima & Rekomendasi",
    desc: "Laporan diserahkan kepada pihak rumah sakit beserta rekomendasi tindak lanjut jika diperlukan.",
    color: "#F59E0B",
    glow: "rgba(245,158,11,0.2)",
    border: "rgba(245,158,11,0.25)",
  },
];

export default function AlurKerja() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const items = [
  { icon: <ShieldCheck size={16} />, label: "Bersertifikat ISO 17025", color: "#10B981", glow: "rgba(16,185,129,0.15)", border: "rgba(16,185,129,0.25)" },
  { icon: <Users size={16} />, label: "Teknisi Berpengalaman", color: "#3B82F6", glow: "rgba(59,130,246,0.15)", border: "rgba(59,130,246,0.25)" },
  { icon: <FileCheck size={16} />, label: "Laporan Resmi & Terverifikasi", color: "#F59E0B", glow: "rgba(245,158,11,0.15)", border: "rgba(245,158,11,0.25)" },
];

  return (
    <section id="alurlayanan"
      className="relative py-20 sm:py-28 md:py-32 px-4 sm:px-6 overflow-hidden text-white"
      
    >
  

      <div className="relative max-w-5xl mx-auto">

        {/* ── HEADER ── */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="text-center mb-20 sm:mb-28"
        >
        
           <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-gray-100"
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
    Proses Kerja Kalibrasi  
  </motion.span>
          </motion.h2>
          

          <p className="text-slate-400 text-sm sm:text-base max-w-md mx-auto leading-relaxed mt-3">
            Proses terstruktur dan transparan untuk memastikan setiap alat kesehatan Anda terkalibrasi dengan akurat.
          </p>
        </motion.div>

        {/* ── STEPS ── */}
        <div ref={ref} className="relative">

          {/* Vertical connector line — desktop only */}
          <div className="hidden lg:block absolute left-[calc(50%-1px)] top-8 bottom-8 w-px"
            style={{ background: "linear-gradient(to bottom, transparent, rgba(99,152,255,0.15) 10%, rgba(99,152,255,0.15) 90%, transparent)" }} />

          <div className="space-y-4 sm:space-y-5">
            {steps.map((step, i) => {
              const isEven = i % 2 === 0;

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: isEven ? -40 : 40, y: 20 }}
                  animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className={`flex items-stretch gap-4 sm:gap-6 lg:gap-0 ${
                    isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* ── Card ── */}
                  <div className={`flex-1 lg:max-w-[calc(50%-48px)] ${isEven ? "lg:pr-8" : "lg:pl-8"}`}>
                    <motion.div
                      whileHover={{ y: -3, scale: 1.01 }}
                      transition={{ duration: 0.25 }}
                      className="relative rounded-2xl sm:rounded-3xl p-5 sm:p-7 h-full overflow-hidden group"
                      style={{
                        background: "linear-gradient(160deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.02) 100%)",
                        border: `1px solid ${step.border}`,
                        boxShadow: `0 4px 24px rgba(0,0,0,0.25), 0 0 0 1px rgba(0,0,0,0.1)`,
                      }}
                    >
                      {/* Inner top glow */}
                      <div className="absolute top-0 left-0 right-0 h-px pointer-events-none"
                        style={{ background: `linear-gradient(to right, transparent, ${step.color}55, transparent)` }} />

                      {/* Hover glow */}
                      <motion.div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl sm:rounded-3xl"
                        style={{ background: `radial-gradient(ellipse at 30% 0%, ${step.glow} 0%, transparent 70%)` }}
                      />

                      {/* Shine sweep on hover */}
                      <div className="absolute inset-0 overflow-hidden rounded-2xl sm:rounded-3xl pointer-events-none">
                        <div className="absolute top-0 -left-full w-full h-full group-hover:left-full transition-all duration-1000 ease-in-out"
                          style={{ background: "linear-gradient(to right, transparent, rgba(255,255,255,0.04), transparent)" }} />
                      </div>

                      <div className="relative flex items-start gap-4">
                        {/* Icon box */}
                        <div
                          className="shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center"
                          style={{
                            background: `${step.glow}`,
                            border: `1px solid ${step.border}`,
                            color: step.color,
                            boxShadow: `0 4px 16px ${step.glow}`,
                          }}
                        >
                          {step.icon}
                        </div>

                        <div className="flex-1 min-w-0">
                          {/* Step number */}
                          <span
                            className="text-[10px] font-bold uppercase tracking-[0.2em] mb-1 block"
                            style={{ color: step.color, opacity: 0.7 }}
                          >
                            Langkah {step.number}
                          </span>

                          <h3 className="text-sm sm:text-base font-semibold text-white mb-2 leading-snug">
                            {step.title}
                          </h3>

                          <p className="text-xs sm:text-sm leading-relaxed"
                            style={{ color: "rgba(148,163,184,0.75)" }}>
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* ── Center node — desktop ── */}
                  <div className="hidden lg:flex w-24 flex-col items-center justify-center shrink-0">
                    <motion.div
                      animate={inView ? {
                        boxShadow: [
                          `0 0 0 0px ${step.color}44`,
                          `0 0 0 10px ${step.color}00`,
                        ],
                      } : {}}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: i * 0.3 }}
                      className="w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm"
                      style={{
                        background: `linear-gradient(135deg, ${step.glow}, rgba(255,255,255,0.04))`,
                        border: `2px solid ${step.border}`,
                        color: step.color,
                        boxShadow: `0 0 20px ${step.glow}`,
                      }}
                    >
                      {step.number}
                    </motion.div>
                  </div>

                  {/* ── Empty space for alternating layout ── */}
                  <div className="hidden lg:block flex-1 lg:max-w-[calc(50%-48px)]" />

                  {/* ── Mobile step number indicator ── */}
                  <div className="lg:hidden flex flex-col items-center shrink-0 pt-1">
                    <motion.div
                      animate={inView ? {
                        boxShadow: [
                          `0 0 0 0px ${step.color}44`,
                          `0 0 0 8px ${step.color}00`,
                        ],
                      } : {}}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: i * 0.3 }}
                      className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0"
                      style={{
                        background: step.glow,
                        border: `1.5px solid ${step.border}`,
                        color: step.color,
                      }}
                    >
                      {step.number}
                    </motion.div>
                    {/* Connector line mobile */}
                    {i < steps.length - 1 && (
                      <div className="w-px flex-1 mt-2 min-h-4"
                        style={{ background: `linear-gradient(to bottom, ${step.color}33, transparent)` }} />
                    )}
                  </div>

                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ── BOTTOM NOTE ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="mt-14 sm:mt-20 text-center"
        >
        <div
      className="relative rounded-2xl overflow-hidden"
      style={{
        background: "linear-gradient(160deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.015) 100%)",
        border: "1px solid rgba(255,255,255,0.07)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.05)",
      }}
    >
      {/* Top shimmer line */}
      <div
        className="absolute top-0 left-1/4 right-1/4 h-px pointer-events-none"
        style={{ background: "linear-gradient(to right, transparent, rgba(99,152,255,0.3), transparent)" }}
      />

      <div className="flex flex-col sm:flex-row divide-y sm:divide-y-0 sm:divide-x divide-white/5">
        {items.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            whileHover={{ backgroundColor: "rgba(255,255,255,0.02)" }}
            className="relative flex items-center justify-center gap-3 px-8 py-5 flex-1 group transition-colors duration-300 cursor-default"
          >
            {/* Hover glow */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{ background: `radial-gradient(ellipse at 50% 120%, ${item.glow} 0%, transparent 70%)` }}
            />

            {/* Icon box */}
            <motion.div
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.2 }}
              className="relative shrink-0 w-8 h-8 rounded-xl flex items-center justify-center"
              style={{
                background: item.glow,
                border: `1px solid ${item.border}`,
                color: item.color,
                boxShadow: `0 4px 12px ${item.glow}`,
              }}
            >
              {item.icon}
            </motion.div>

            {/* Label */}
            <span
              className="relative text-xs sm:text-sm font-medium tracking-wide"
              style={{ color: "rgba(200,215,240,0.7)" }}
            >
              {item.label}
            </span>

            {/* Dot accent */}
            <motion.span
              className="absolute top-3 right-3 w-1 h-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: item.color, boxShadow: `0 0 6px ${item.color}` }}
            />
          </motion.div>
        ))}
      </div>
    </div>
        </motion.div>

      </div>
    </section>
  );
}