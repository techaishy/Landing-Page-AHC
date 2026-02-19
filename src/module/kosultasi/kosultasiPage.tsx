"use client";

import { motion, Variants } from "framer-motion";
import { useState } from "react";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 18,
    },
  },
};


const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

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
      const res = await fetch("/api/konsultasi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (result.success) {
        setSuccess(true);
        form.reset();
      }
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-linear-to-b from-gray-950 via-gray-900 to-gray-950 text-white py-24 px-6">

      {/* Glow Background */}
      <div className="absolute -top-50 left-1/2 -translate-x-1/2 w-175 h-175 bg-blue-500/10 blur-[120px] rounded-full" />

      <div className="relative max-w-5xl mx-auto">

        {/* ===== HEADER ===== */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="text-center mb-20"
        >
          <motion.h1
            variants={itemVariants}
            className="text-4xl mt-5 md:text-5xl font-bold mb-6 tracking-tight bg-linear-to-r from-white to-gray-400 bg-clip-text text-transparent"
          >
            Konsultasi Kalibrasi Alat Kesehatan
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Tim profesional kami siap membantu kebutuhan kalibrasi Anda sesuai
            standar mutu dan regulasi yang berlaku.
          </motion.p>
        </motion.div>

        {/* ===== TRUST POINT ===== */}
      <div className="grid md:grid-cols-3 gap-8 mb-15 text-center perspective-distant">
  {[
    "Respon cepat < 24 jam",
    "Teknisi bersertifikat",
    "Standar ISO & regulasi resmi",
  ].map((item, i) => (
    <motion.div
      key={i}
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.8,
        delay: i * 0.15,
        ease: [0.22, 1, 0.36, 1], // cubic-bezier premium feel
      }}
      whileHover={{
        rotateX: 6,
        rotateY: -6,
        scale: 1.05,
      }}
      style={{ transformStyle: "preserve-3d" }}
      className="relative group bg-white/5 border border-white/10
      rounded-2xl p-8 backdrop-blur-2xl
      transition-all duration-500 overflow-hidden
      shadow-xl"
    >
      {/* Animated gradient border glow */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 bg-linear-to-r from-blue-500/20 via-purple-500/20 to-blue-500/20 blur-xl" />

      {/* Light sweep animation */}
      <div className="absolute inset-0 overflow-hidden rounded-2xl">
        <div className="absolute top-0 -left-full w-full h-full bg-linear-to-r from-transparent via-white/10 to-transparent 
        group-hover:left-full transition-all duration-1000 ease-in-out" />
      </div>

      <motion.p
        className="relative text-gray-300 text-lg font-medium"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        {item}
      </motion.p>
    </motion.div>
  ))}
</div>


        {/* ===== FORM CARD ===== */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white/4 border border-white/10 backdrop-blur-2xl rounded-3xl p-10 shadow-2xl"
        >
          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">

            <Input label="Nama Lengkap" name="nama" />
            <Input label="Nama Perusahaan" name="perusahaan" />
            <Input label="Nomor WhatsApp" name="whatsapp" />
            <Input label="Email" type="email" name="email" />
            <Input label="Jenis Alat Kesehatan" name="alat" />
            <Input label="Jumlah Unit" name="jumlah" />

            <div className="md:col-span-2">
              <label className="block text-sm text-gray-400 mb-2">
                Pesan / Kebutuhan
              </label>
              <textarea
                name="pesan"
                required
                rows={4}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 
                focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30
                transition-all duration-300"
              />
            </div>

            <div className="md:col-span-2 text-center mt-6">
              <motion.button
                disabled={loading}
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="relative px-8 py-4 rounded-xl bg-linear-to-r from-blue-500 to-blue-600 
                hover:from-blue-400 hover:to-blue-500 
                transition shadow-lg shadow-blue-500/20 font-semibold disabled:opacity-70"
              >
                {loading ? (
                  <span className="flex items-center gap-2 justify-center">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Mengirim...
                  </span>
                ) : (
                  "Kirim Permintaan Konsultasi"
                )}
              </motion.button>

              {success && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-green-400 mt-4"
                >
                  Permintaan berhasil dikirim ✅
                </motion.p>
              )}
            </div>

          </form>
        </motion.div>

        {/* ===== WHATSAPP ===== */}
        <div className="text-center mt-14">
          <p className="text-gray-400 mb-4">
            Atau hubungi kami langsung melalui WhatsApp
          </p>

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://wa.me/6282267016423?text=Halo%20PT.%20Aishy%20Health%20Calibration,%20saya%20ingin%20konsultasi%20kalibrasi%20alat%20kesehatan."
            target="_blank"
            className="inline-block px-8 py-4 rounded-xl bg-green-600 hover:bg-green-500 transition font-semibold shadow-lg shadow-green-600/20"
          >
            Chat via WhatsApp
          </motion.a>
        </div>

      </div>
    </section>
  );
}

/* ===== INPUT COMPONENT ===== */
function Input({
  label,
  name,
  type = "text",
}: {
  label: string;
  name: string;
  type?: string;
}) {
  return (
    <div>
      <label className="block text-sm text-gray-400 mb-2">{label}</label>
      <input
        name={name}
        type={type}
        required
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 
        focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30
        transition-all duration-300"
      />
    </div>
  );
}
