"use client";

import { motion, Variants } from "framer-motion";
import { useState } from "react";
import Image from "next/image";

type TeamMember = {
  id: number;
  name: string;
  role: string;
  image: string;
  bio: string;
};

const team: TeamMember[] = [
  {
    id: 1,
    name: "Afriandi",
    role: "Manager Mutu",
    image: "/assets/afriandi.webp",
    bio: "Bertanggung jawab dalam memastikan sistem manajemen mutu berjalan sesuai standar dan prosedur yang berlaku. Mengawasi proses kalibrasi serta menjaga konsistensi kualitas layanan agar memenuhi standar ISO 17025.",
  },
  {
    id: 2,
    name: "Khairul Fahmi",
    role: "Manager Teknis",
    image: "/assets/fahmi.webp",
    bio: "Bertanggung jawab dalam pengelolaan aspek teknis kalibrasi serta memastikan setiap proses pengujian dan pengukuran berjalan sesuai prosedur. Memiliki keahlian dalam kalibrasi alat medis seperti tensimeter, timbangan, inkubator dan alat medis lainnya.",
  },
  {
    id: 3,
    name: "Syarifah Fayza Sabina",
    role: "Administrator",
    image: "/assets/fayza.webp",
     bio: "Bertanggung jawab dalam pengelolaan administrasi dan dokumentasi sertifikat kalibrasi serta memastikan setiap laporan tersusun rapi dan sesuai dengan prosedur yang berlaku.",
  },
  {
    id: 4,
    name: "Firman Saputra",
    role: "Finance",
    image: "/assets/firman.webp",
    bio: "Mengelola administrasi keuangan dan pencatatan transaksi operasional perusahaan. Berperan dalam menjaga ketertiban laporan keuangan serta mendukung kelancaran operasional layanan kalibrasi.",
  },
  {
    id: 5,
    name: "Putri Aifa Azifah",
    role: "Admin Teknis",
    image: "/assets/aifa.webp",
    bio: "Menangani dokumentasi teknis kegiatan kalibrasi serta membantu memastikan kesiapan alat kalibrator melalui proses pengecekan dan persiapan sebelum digunakan.",
  },
  {
    id: 6,
    name: "M. Khairil Firdaus",
    role: "Teknisi Lapangan",
    image: "/assets/firdaus.webp",
     bio: "Menangani pelaksanaan kalibrasi alat medis secara langsung di lokasi klien serta membantu memastikan setiap proses pengukuran berjalan sesuai prosedur yang ditetapkan.",
  },
  {
    id: 7,
    name: "M. Andrean",
    role: "Teknisi Lapangan",
    image: "/assets/andre.webp",
     bio: "Menangani pelaksanaan kalibrasi alat medis secara langsung di lokasi klien serta membantu memastikan setiap proses pengukuran berjalan sesuai prosedur yang ditetapkan.",
  },
];

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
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
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

function FlipCard({ member }: { member: TeamMember }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -6, scale: 1.02 }}
      className="cursor-pointer w-full"
      style={{ perspective: 1000 }}
      onClick={() => setFlipped((f) => !f)}
    >
      <div className="relative w-full" style={{ paddingBottom: "110%" }}>
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="absolute inset-0"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* DEPAN */}
          <div
            className="absolute inset-0 rounded-2xl overflow-hidden border border-white/10 bg-[#0d1526] hover:shadow-[0_0_25px_rgba(59,130,246,0.25)] transition-all duration-300"
            style={{ backfaceVisibility: "hidden" }}
          >
            <Image
              src={member.image}
              alt={member.name}
              fill
              className="object-cover "
              style={{ filter: "brightness(0.75)" }}
            />

            <div className="absolute inset-0 bg-linear-to-t from-[#070b16] via-transparent to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-4">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-white font-semibold text-sm"
              >
                {member.name}
              </motion.p>

              <p className="text-blue-300 text-xs mt-1">{member.role}</p>

              <div className="mt-2 flex items-center gap-1 text-gray-400 text-[10px]">
                <motion.span
                  animate={{ scale: [1, 1.4, 1] }}
                  transition={{ repeat: Infinity, duration: 1.2 }}
                  className="w-1.5 h-1.5 rounded-full bg-blue-400"
                />
                Ketuk untuk info
              </div>
            </div>
          </div>

          {/* BELAKANG */}
          <div
            className="absolute inset-0 rounded-2xl border border-blue-500/30 bg-[#0d1526] flex flex-col items-center justify-center gap-4 px-5"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          >
            <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-blue-500/40">
              <Image src={member.image} alt={member.name} fill className="object-cover" />
            </div>

            <div className="text-center">
              <p className="text-white font-bold text-sm">{member.name}</p>
              <p className="text-blue-300 text-xs">{member.role}</p>
            </div>

            <div className="w-full h-px bg-white/[0.07]" />

            <p className="text-gray-400 text-xs text-center line-clamp-5">
              {member.bio}
            </p>

            <p className="text-gray-600 text-[10px]">Ketuk untuk kembali</p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function TeamSection() {
  return (
    <section className="relative bg-[#070b16] py-16 sm:py-20 overflow-hidden">
  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.05),transparent_70%)]" />

  <div className="max-w-6xl mx-auto px-3 sm:px-4">
    {/* HEADER */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="text-center mb-10 sm:mb-12"
    >
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
        className="text-xl sm:text-2xl md:text-3xl lg:text-4xl pt-4 md:pt-12 font-bold mt-3"
      >
        <motion.span
          className="
            text-transparent bg-clip-text
            bg-linear-to-r
            from-white via-blue-300 to-white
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
          Tim Ahli Kalibrasi
        </motion.span>
      </motion.h2>

      <p className="text-gray-400 mt-3 sm:mt-4 max-w-xl mx-auto text-[11px] sm:text-xs md:text-sm leading-relaxed px-2">
        Didukung oleh tim yang berkompeten di bidang kalibrasi alat medis,
        kami berkomitmen memberikan layanan pengukuran yang akurat dan
        sesuai dengan prosedur yang berlaku.
      </p>
    </motion.div>

    {/* GRID */}
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="
  grid 
  grid-cols-1 
  sm:grid-cols-2 
  md:grid-cols-3 
  lg:grid-cols-4 
  gap-4
"
    >
      {team.map((member) => (
        <FlipCard key={member.id} member={member} />
      ))}
    </motion.div>
  </div>
</section>
  );
}