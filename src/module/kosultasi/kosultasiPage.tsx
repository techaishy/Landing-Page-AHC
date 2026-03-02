"use client";

import { motion, Variants, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useState, useRef, useCallback } from "react";
import { Send, MessageCircle, CheckCircle, Clock, Award, ShieldCheck, ArrowRight } from "lucide-react";

/* ── Animation variants ── */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

/* ── 3D Tilt Card ── */
function TiltCard({ children, className = "", style = {} }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 150, damping: 22 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 150, damping: 22 });

  const onMove = useCallback((e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }, [mx, my]);

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d", ...style }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Input field ── */
function Field({ label, name, type = "text", half = false }: { label: string; name: string; type?: string; half?: boolean }) {
  const [focused, setFocused] = useState(false);
  return (
    <div className={half ? "md:col-span-1" : "md:col-span-2 sm:col-span-1"}>
      <motion.label
        animate={{ color: focused ? "rgba(147,197,253,0.9)" : "rgba(148,163,184,0.6)" }}
        transition={{ duration: 0.2 }}
        className="block text-xs font-semibold uppercase tracking-widest mb-2"
      >
        {label}
      </motion.label>
      <div className="relative">
        <input
          name={name}
          type={type}
          required
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full bg-transparent rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all duration-300"
          style={{
            background: focused ? "rgba(37,99,235,0.06)" : "rgba(255,255,255,0.03)",
            border: focused ? "1px solid rgba(59,130,246,0.5)" : "1px solid rgba(255,255,255,0.07)",
            boxShadow: focused ? "0 0 0 3px rgba(37,99,235,0.1)" : "none",
          }}
        />
      </div>
    </div>
  );
}

function TextareaField({ label, name }: { label: string; name: string }) {
  const [focused, setFocused] = useState(false);
  return (
    <div className="md:col-span-2">
      <motion.label
        animate={{ color: focused ? "rgba(147,197,253,0.9)" : "rgba(148,163,184,0.6)" }}
        transition={{ duration: 0.2 }}
        className="block text-xs font-semibold uppercase tracking-widest mb-2"
      >
        {label}
      </motion.label>
      <textarea
        name={name}
        required
        rows={4}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full bg-transparent rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all duration-300 resize-none"
        style={{
          background: focused ? "rgba(37,99,235,0.06)" : "rgba(255,255,255,0.03)",
          border: focused ? "1px solid rgba(59,130,246,0.5)" : "1px solid rgba(255,255,255,0.07)",
          boxShadow: focused ? "0 0 0 3px rgba(37,99,235,0.1)" : "none",
        }}
      />
    </div>
  );
}

/* ── Trust badge ── */
const trusts = [
  { icon: <Clock size={20} />, title: "Respon < 24 Jam", desc: "Tim kami siap merespons dengan cepat" },
  { icon: <Award size={20} />, title: "Teknisi Bersertifikat", desc: "Tenaga ahli terlatih & kompeten" },
  { icon: <ShieldCheck size={20} />, title: "Standar ISO 17025", desc: "Sesuai regulasi & standar nasional" },
];

/* ── Main page ── */
export default function KonsultasiPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = {
      nama: formData.get("nama"),
      perusahaan: formData.get("perusahaan"),
      whatsapp: formData.get("whatsapp"),
      email: formData.get("email"),
      alat: formData.get("alat"),
      jumlah: formData.get("jumlah"),
      pesan: formData.get("pesan"),
    };
    try {
      const res = await fetch("/api/konsultasi", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const result = await res.json();
      if (result.success) { setSuccess(true); form.reset(); }
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  return (
    <section className="relative min-h-screen overflow-hidden text-white py-20 sm:py-28 px-4 sm:px-6"
      style={{ background: "linear-gradient(160deg, #020810 0%, #060f1e 50%, #040c18 100%)" }}>

      {/* ── Background glows ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-200 h-125 rounded-full"
          style={{ background: "radial-gradient(ellipse, rgba(37,99,235,0.1) 0%, transparent 65%)", filter: "blur(80px)" }} />
        <div className="absolute bottom-0 left-0 w-125 h-100 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(59,130,246,0.05) 0%, transparent 70%)", filter: "blur(100px)" }} />
        <div className="absolute top-1/3 right-0 w-100 h-100 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(99,102,241,0.05) 0%, transparent 70%)", filter: "blur(80px)" }} />
      </div>

      <div className="relative max-w-5xl mx-auto" style={{ perspective: "1200px" }}>

        {/* ── HEADER ── */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="text-center mb-10 sm:mb-20"
        >
          {/* Eyebrow */}
          <motion.div variants={fadeUp} custom={0}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
            style={{ background: "rgba(37,99,235,0.08)", border: "1px solid rgba(59,130,246,0.18)" }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#3B82F6", boxShadow: "0 0 8px #3B82F6" }} />
           
          </motion.div>

          <motion.h1 variants={fadeUp} custom={1}
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 leading-tight mt-2">
            <motion.span
              className="text-transparent bg-clip-text inline-block"
              style={{ backgroundImage: "linear-gradient(135deg, #ffffff 0%, #93c5fd 50%, #ffffff 100%)", backgroundSize: "300% 300%" }}
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            >
              Konsultasi Kalibrasi
            </motion.span>
            <br />
            <span className="text-white">Alat Kesehatan</span>
          </motion.h1>

          <motion.p variants={fadeUp} custom={2} className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Tim profesional kami siap membantu kebutuhan kalibrasi Anda sesuai standar mutu dan regulasi yang berlaku.
          </motion.p>
        </motion.div>

        {/* ── TRUST BADGES ── */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-10 sm:mb-14"
        >
          {trusts.map((t, i) => (
            <motion.div key={i} variants={fadeUp} custom={i}>
              <TiltCard
                className="relative rounded-2xl p-5 sm:p-6 overflow-hidden group cursor-default h-full"
                style={{
                  background: "linear-gradient(160deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.02) 100%)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
                }}
              >
                {/* Top highlight */}
                <div className="absolute top-0 left-1/4 right-1/4 h-px"
                  style={{ background: "linear-gradient(to right, transparent, rgba(99,152,255,0.3), transparent)" }} />

                {/* Hover glow */}
                <motion.div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                  style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(59,130,246,0.08) 0%, transparent 70%)" }} />

                {/* Shine sweep */}
                <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
                  <div className="absolute top-0 -left-full w-full h-full group-hover:left-full transition-all duration-1000 ease-in-out"
                    style={{ background: "linear-gradient(to right, transparent, rgba(255,255,255,0.05), transparent)" }} />
                </div>

                <div className="relative flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: "rgba(37,99,235,0.12)", border: "1px solid rgba(59,130,246,0.2)", color: "rgba(147,197,253,0.8)" }}>
                    {t.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm mb-1">{t.title}</p>
                    <p className="text-xs leading-relaxed" style={{ color: "rgba(148,163,184,0.6)" }}>{t.desc}</p>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>

        {/* ── FORM CARD ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden"
          style={{
            background: "linear-gradient(160deg, #0e1929 0%, #09121e 100%)",
            border: "1px solid rgba(255,255,255,0.07)",
            boxShadow: "0 40px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)",
          }}
        >
          {/* Top glow */}
          <div className="absolute top-0 left-0 right-0 h-px"
            style={{ background: "linear-gradient(to right, transparent, rgba(99,152,255,0.35), transparent)" }} />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-40 pointer-events-none"
            style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(37,99,235,0.08) 0%, transparent 70%)" }} />

          <div className="relative p-6 sm:p-8 md:p-10">
            {/* Form header */}
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] mb-2" style={{ color: "rgba(99,152,255,0.65)" }}>
                Formulir Konsultasi
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Isi detail kebutuhan Anda</h2>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4 sm:gap-5">
              <Field label="Nama Lengkap" name="nama" half />
              <Field label="Nama Perusahaan / Instansi" name="perusahaan" half />
              <Field label="Nomor WhatsApp" name="whatsapp" half />
              <Field label="Alamat Email" type="email" name="email" half />
              <Field label="Jenis Alat Kesehatan" name="alat" half />
              <Field label="Jumlah Unit" name="jumlah" half />
              <TextareaField label="Pesan / Kebutuhan Khusus" name="pesan" />

              {/* Divider */}
              <div className="md:col-span-2 h-px" style={{ background: "rgba(255,255,255,0.05)" }} />

              {/* Submit */}
              <div className="md:col-span-2 flex flex-col sm:flex-row items-center gap-4">
                <motion.button
                  disabled={loading || success}
                  type="submit"
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="relative w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-2xl font-semibold text-sm text-white overflow-hidden"
                  style={{
                    background: success
                      ? "linear-gradient(135deg, #166534, #15803d)"
                      : "linear-gradient(135deg, #1d4ed8 0%, #2563eb 50%, #1e40af 100%)",
                    boxShadow: success
                      ? "0 8px 20px rgba(22,101,52,0.4)"
                      : "0 8px 20px rgba(37,99,235,0.4), inset 0 1px 0 rgba(255,255,255,0.1)",
                  }}
                >
                  {/* Shine */}
                  {!success && (
                    <motion.div
                      className="absolute inset-0 pointer-events-none"
                      style={{ background: "linear-gradient(105deg, transparent 25%, rgba(255,255,255,0.12) 50%, transparent 75%)" }}
                      animate={{ x: ["-120%", "220%"] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 2, ease: "easeInOut" }}
                    />
                  )}
                  {/* Pulse ring */}
                  {!loading && !success && (
                    <motion.div className="absolute inset-0 rounded-2xl pointer-events-none"
                      animate={{ boxShadow: ["0 0 0 0px rgba(59,130,246,0.4)", "0 0 0 8px rgba(59,130,246,0)"] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }} />
                  )}

                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Mengirim...
                    </>
                  ) : success ? (
                    <>
                      <CheckCircle size={15} />
                      Berhasil Dikirim!
                    </>
                  ) : (
                    <>
                      <Send size={14} />
                      Kirim Permintaan
                      <motion.span
                        animate={{ x: [0, 3, 0] }}
                        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <ArrowRight size={13} />
                      </motion.span>
                    </>
                  )}
                </motion.button>

                <p className="text-xs text-center sm:text-left" style={{ color: "rgba(148,163,184,0.4)" }}>
                  Data Anda aman dan hanya digunakan untuk keperluan konsultasi.
                </p>
              </div>
            </form>
          </div>
        </motion.div>

        {/* ── WHATSAPP ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="inline-flex items-center gap-3 mb-5">
            <div className="h-px w-12" style={{ background: "linear-gradient(to right, transparent, rgba(255,255,255,0.1))" }} />
            <p className="text-xs uppercase tracking-widest" style={{ color: "rgba(148,163,184,0.4)" }}>Atau langsung via</p>
            <div className="h-px w-12" style={{ background: "linear-gradient(to left, transparent, rgba(255,255,255,0.1))" }} />
          </div>

          <motion.a
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.96 }}
            href="https://wa.me/6282267016423?text=Halo%20PT.%20Aishy%20Health%20Calibration,%20saya%20ingin%20konsultasi%20kalibrasi%20alat%20kesehatan."
            target="_blank"
            rel="noopener noreferrer"
            className="relative inline-flex items-center gap-3 px-8 py-3.5 rounded-2xl font-semibold text-sm text-white overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #15803d 0%, #16a34a 50%, #15803d 100%)",
              boxShadow: "0 8px 24px rgba(22,163,74,0.35), 0 0 0 1px rgba(34,197,94,0.2)",
            }}
          >
            {/* Shine */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{ background: "linear-gradient(105deg, transparent 25%, rgba(255,255,255,0.15) 50%, transparent 75%)" }}
              animate={{ x: ["-120%", "220%"] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1.8, ease: "easeInOut" }}
            />
            {/* Pulse */}
            <motion.div className="absolute inset-0 rounded-2xl pointer-events-none"
              animate={{ boxShadow: ["0 0 0 0px rgba(34,197,94,0.4)", "0 0 0 9px rgba(34,197,94,0)"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }} />

            <motion.span
              className="relative z-10"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <MessageCircle size={16} />
            </motion.span>
            <span className="relative z-10">Chat via WhatsApp</span>
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
}