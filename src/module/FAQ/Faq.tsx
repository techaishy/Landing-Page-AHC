"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, MessageCircle, HelpCircle } from "lucide-react";

const faqs = [
  {
    category: "Umum",
    q: "Apa itu kalibrasi alat kesehatan?",
    a: "Kalibrasi adalah proses verifikasi dan penyesuaian akurasi alat ukur agar sesuai dengan standar yang ditetapkan. Untuk alat kesehatan, kalibrasi memastikan perangkat bekerja dengan tepat sehingga hasil diagnosis dan pengobatan dapat dipercaya sepenuhnya.",
  },
  {
    category: "Regulasi",
    q: "Mengapa kalibrasi alat kesehatan itu wajib?",
    a: "Berdasarkan Permenkes dan regulasi Kemenkes RI, seluruh alat kesehatan yang digunakan di fasilitas pelayanan kesehatan wajib dikalibrasi secara berkala. Kalibrasi menjamin keselamatan pasien, akurasi data medis, dan kepatuhan terhadap standar akreditasi seperti JCI dan KARS.",
  },
  {
    category: "Umum",
    q: "Seberapa sering alat kesehatan perlu dikalibrasi?",
    a: "Frekuensi kalibrasi bergantung pada jenis alat, intensitas penggunaan, dan regulasi yang berlaku. Umumnya kalibrasi dilakukan setiap 6 bulan hingga 1 tahun sekali. Tim kami akan merekomendasikan jadwal yang tepat sesuai jenis perangkat Anda.",
  },
  {
    category: "Layanan",
    q: "Alat kesehatan apa saja yang dapat dikalibrasi?",
    a: "Kami melayani kalibrasi berbagai alat seperti tensimeter, thermometer, timbangan medis, ECG, infusion pump, syringe pump, autoclave, centrifuge, spektrofotometer, dan masih banyak lagi. Hubungi kami untuk konsultasi mengenai alat spesifik Anda.",
  },
  {
    category: "Sertifikasi",
    q: "Apakah PT. Aishy Health Calibration sudah bersertifikat?",
    a: "Ya. PT. Aishy Health Calibration beroperasi sesuai standar ISO 17025 dengan teknisi bersertifikat dan terlatih. Setiap hasil kalibrasi dilengkapi sertifikat resmi yang dapat digunakan untuk keperluan akreditasi fasilitas kesehatan.",
  },
  {
    category: "Layanan",
    q: "Apakah layanan tersedia di luar kota Aceh?",
    a: "Saat ini layanan utama kami melayani wilayah Aceh dan sekitarnya. Untuk kebutuhan di luar wilayah tersebut, silakan hubungi kami terlebih dahulu agar kami dapat mendiskusikan kemungkinan dan biaya layanan lapangan.",
  },
  {
    category: "Proses",
    q: "Berapa lama proses kalibrasi berlangsung?",
    a: "Durasi kalibrasi tergantung jenis dan jumlah alat. Untuk satu unit alat sederhana biasanya 30–60 menit. Untuk kalibrasi massal atau alat kompleks, proses dapat memakan waktu beberapa jam hingga hari kerja berikutnya.",
  },
  {
    category: "Harga",
    q: "Bagaimana cara mendapatkan penawaran harga?",
    a: "Anda dapat mengisi formulir konsultasi di halaman ini, menghubungi kami via WhatsApp, atau mengirim email. Tim kami akan merespons dalam waktu kurang dari 24 jam dengan informasi harga yang transparan dan kompetitif.",
  },
];

const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
  Umum:        { bg: "rgba(37,99,235,0.12)",  text: "rgba(147,197,253,0.9)",  border: "rgba(59,130,246,0.25)"  },
  Regulasi:    { bg: "rgba(124,58,237,0.12)", text: "rgba(196,181,253,0.9)",  border: "rgba(139,92,246,0.25)"  },
  Layanan:     { bg: "rgba(5,150,105,0.12)",  text: "rgba(110,231,183,0.9)",  border: "rgba(16,185,129,0.25)"  },
  Sertifikasi: { bg: "rgba(217,119,6,0.12)",  text: "rgba(253,211,77,0.9)",   border: "rgba(245,158,11,0.25)"  },
  Proses:      { bg: "rgba(14,116,144,0.12)", text: "rgba(103,232,249,0.9)",  border: "rgba(6,182,212,0.25)"   },
  Harga:       { bg: "rgba(190,24,93,0.12)",  text: "rgba(249,168,212,0.9)",  border: "rgba(236,72,153,0.25)"  },
};

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      className="relative py-20 sm:py-28 md:py-32 px-4 sm:px-6 overflow-hidden text-white"
      style={{ background: "linear-gradient(160deg, #020810 0%, #060f1e 50%, #040c18 100%)" }}
    >
      {/* ── Background glows ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-200 h-125 rounded-full"
          style={{ background: "radial-gradient(ellipse, rgba(37,99,235,0.1) 0%, transparent 65%)", filter: "blur(80px)" }} />
        <div className="absolute bottom-0 left-0 w-125 h-100 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(59,130,246,0.05) 0%, transparent 70%)", filter: "blur(100px)" }} />
        <div className="absolute top-1/3 right-0 w-100 h-100 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(99,102,241,0.05) 0%, transparent 70%)", filter: "blur(80px)" }} />
      </div>

      <div className="relative max-w-2xl lg:max-w-3xl mx-auto">

        {/* ── HEADER ── */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
            style={{ background: "rgba(37,99,235,0.08)", border: "1px solid rgba(59,130,246,0.18)" }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: "#3B82F6", boxShadow: "0 0 8px #3B82F6" }} />
            <HelpCircle size={11} style={{ color: "rgba(147,197,253,0.8)" }} />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em]"
              style={{ color: "rgba(147,197,253,0.75)" }}>
              Pertanyaan Umum
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">
            <motion.span
              className="text-transparent bg-clip-text inline-block"
              style={{
                backgroundImage: "linear-gradient(135deg, #ffffff 0%, #93c5fd 50%, #ffffff 100%)",
                backgroundSize: "300% 300%",
              }}
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            >
              Ada yang ingin ditanyakan?
            </motion.span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
            Temukan jawaban atas pertanyaan yang sering ditanyakan seputar layanan kalibrasi kami.
          </p>
        </motion.div>

        {/* ── FAQ LIST ── */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
          className="space-y-3 sm:space-y-4"
        >
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            const cat = categoryColors[faq.category] ?? categoryColors["Umum"];

            return (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
                }}
              >
                <motion.div
                  animate={{
                    backgroundColor: isOpen ? "#0a1525" : "rgba(255,255,255,0.02)",
                    borderColor: isOpen ? "rgba(59,130,246,0.25)" : "rgba(255,255,255,0.06)",
                  }}
                  transition={{ duration: 0.3 }}
                  className="relative rounded-2xl overflow-hidden"
                  style={{
                    border: "1px solid",
                    boxShadow: isOpen
                      ? "0 12px 40px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.04)"
                      : "0 2px 12px rgba(0,0,0,0.2)",
                  }}
                >
                  {/* Top accent line when open */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ scaleX: 0, opacity: 0 }}
                        animate={{ scaleX: 1, opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="absolute top-0 left-0 right-0 h-[1.5px] origin-left pointer-events-none"
                        style={{ background: "linear-gradient(to right, transparent, rgba(99,152,255,0.5), transparent)" }}
                      />
                    )}
                  </AnimatePresence>

                  {/* ── QUESTION ROW ── */}
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-7 py-5 sm:py-6 text-left"
                  >
                    {/* Left: badge + question */}
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      {/* Category badge inline with question — desktop */}
                      <span
                        className="hidden sm:inline-flex shrink-0 px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wider uppercase whitespace-nowrap"
                        style={{ background: cat.bg, color: cat.text, border: `1px solid ${cat.border}` }}
                      >
                        {faq.category}
                      </span>

                      <span
                        className="text-sm sm:text-[15px] font-medium leading-relaxed"
                        style={{ color: isOpen ? "#ffffff" : "rgba(210,225,255,0.7)" }}
                      >
                        {faq.q}
                      </span>
                    </div>

                    {/* Right: toggle icon */}
                    <motion.div
                      animate={{
                        rotate: isOpen ? 45 : 0,
                        backgroundColor: isOpen ? "rgba(37,99,235,0.2)" : "rgba(255,255,255,0.04)",
                        borderColor: isOpen ? "rgba(59,130,246,0.4)" : "rgba(255,255,255,0.08)",
                      }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="shrink-0 w-8 h-8 rounded-xl flex items-center justify-center"
                      style={{
                        border: "1px solid",
                        color: isOpen ? "rgba(147,197,253,0.9)" : "rgba(148,163,184,0.4)",
                      }}
                    >
                      <Plus size={14} strokeWidth={2.5} />
                    </motion.div>
                  </button>

                  {/* ── ANSWER ── */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <motion.div
                          initial={{ y: -8, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -8, opacity: 0 }}
                          transition={{ duration: 0.3, delay: 0.06 }}
                        >
                          {/* Divider */}
                          <div className="mx-5 sm:mx-7"
                            style={{ height: "1px", background: "rgba(255,255,255,0.05)" }} />

                          <div className="px-5 sm:px-7 py-5 sm:py-6">
                            {/* Mobile badge */}
                            <span
                              className="sm:hidden inline-flex mb-4 px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wider uppercase"
                              style={{ background: cat.bg, color: cat.text, border: `1px solid ${cat.border}` }}
                            >
                              {faq.category}
                            </span>

                            <p
                              className="text-sm sm:text-[15px] leading-7 sm:leading-relaxed"
                              style={{ color: "rgba(148,163,184,0.85)" }}
                            >
                              {faq.a}
                            </p>
                          </div>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── BOTTOM CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="mt-10 sm:mt-16"
        >
          <div
            className="relative rounded-2xl sm:rounded-3xl p-7 sm:p-10 text-center overflow-hidden"
            style={{
              background: "linear-gradient(160deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.015) 100%)",
              border: "1px solid rgba(255,255,255,0.06)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.04)",
            }}
          >
            <div className="absolute top-0 left-1/4 right-1/4 h-px pointer-events-none"
              style={{ background: "linear-gradient(to right, transparent, rgba(99,152,255,0.25), transparent)" }} />

            <p className="text-base font-semibold mb-2" style={{ color: "rgba(220,235,255,0.75)" }}>
              Masih ada pertanyaan lain?
            </p>
            <p className="text-sm mb-7" style={{ color: "rgba(148,163,184,0.4)" }}>
              Tim kami siap menjawab kapan saja melalui WhatsApp
            </p>

            <motion.a
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              href="https://wa.me/6282267016423?text=Halo%20PT.%20Aishy%20Health%20Calibration,%20saya%20ingin%20bertanya%20mengenai%20layanan%20kalibrasi."
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center gap-2.5 px-8 py-3.5 rounded-2xl font-semibold text-sm text-white overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #15803d 0%, #16a34a 50%, #15803d 100%)",
                boxShadow: "0 8px 24px rgba(22,163,74,0.3), 0 0 0 1px rgba(34,197,94,0.2)",
              }}
            >
              <motion.div className="absolute inset-0 pointer-events-none"
                style={{ background: "linear-gradient(105deg, transparent 25%, rgba(255,255,255,0.15) 50%, transparent 75%)" }}
                animate={{ x: ["-120%", "220%"] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 2, ease: "easeInOut" }} />
              <motion.div className="absolute inset-0 rounded-2xl pointer-events-none"
                animate={{ boxShadow: ["0 0 0 0px rgba(34,197,94,0.4)", "0 0 0 9px rgba(34,197,94,0)"] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }} />
              <motion.span className="relative z-10"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
                <MessageCircle size={15} />
              </motion.span>
              <span className="relative z-10">Tanya via WhatsApp</span>
            </motion.a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}