"use client";

import { motion, Variants } from "framer-motion";

interface Client {
  id: number;
  name: string;
  logo: string;
}

const clients: Client[] = [
  { id: 1, name: "PT. Maju Jaya", logo: "/klien/1.webp" },
  { id: 2, name: "PT. Sehat Abadi", logo: "/klien/2.webp" },
  { id: 3, name: "PT. Global Mandiri", logo: "/klien/3.webp" },
  { id: 4, name: "PT. Teknologi Nusantara", logo: "/klien/4.jpg" },
  { id: 5, name: "PT. Sinar Abadi", logo: "/klien/5.webp" },
  { id: 6, name: "PT. Mitra Karya", logo: "/klien/6.webp" },
  { id: 7, name: "PT. Citra Sejahtera", logo: "/klien/7.webp" },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 60, scale: 0.9 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1], // smooth cinematic easing
    },
  },
};

export default function Client() {
  return (
    <section className="relative py-32 px-6 overflow-hidden bg-[#070b16]">
      
      {/* Background */}
      <div className="absolute inset-0 -z-10 
        bg-linear-to-b from-[#0c1020] via-[#090c17] to-black" 
      />

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 2 }}
        viewport={{ once: true }}
        className="absolute bottom-1/3 right-[-10%] -z-10 
          w-96 h-96 
          bg-yellow-500/10 blur-[200px] rounded-full"
      />

      <div className="absolute inset-0 -z-10 opacity-[0.04] 
        bg-[url('/noise.png')]" 
      />

      <div className="max-w-6xl mx-auto text-center">
        
        {/* Heading */}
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
          
          Daftar Klien Kami
            
            </motion.span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-gray-400 mt-4 max-w-2xl mx-auto"
        >
          Kami telah dipercaya oleh berbagai institusi dan perusahaan dalam
          layanan kalibrasi alat kesehatan profesional.
        </motion.p>

<div className="mt-14 md:mt-20 overflow-hidden relative">
  <motion.div
    animate={{ x: ["0%", "-50%"] }}
    transition={{
      repeat: Infinity,
      duration: 25, 
      ease: "linear",
    }}
    className="flex gap-6 md:gap-10 w-max"
  >
    {[...clients, ...clients].map((client, index) => (
      <div
        key={index}
        className="
          group
          relative
          min-w-40
          sm:min-w-50
          md:min-w-60
          lg:min-w-65
          rounded-xl md:rounded-2xl
          p-6 sm:p-8 md:p-10
          bg-white
          border border-gray-200
          transition-all
          duration-300
          hover:shadow-2xl
        "
      >
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-xl md:rounded-2xl opacity-0 
          group-hover:opacity-100 
          transition duration-300
          bg-linear-to-br from-yellow-400/10 to-transparent"
        />

        <img
          src={client.logo}
          alt={client.name}
          className="
            relative
            h-16
            sm:h-20
            md:h-24
            lg:h-28
            w-auto
            mx-auto
            object-contain
            grayscale
            opacity-80
            transition-all
            duration-300
            group-hover:grayscale-0
            group-hover:opacity-100
            group-hover:scale-105
          "
        />
      </div>
    ))}
  </motion.div>
</div>


      </div>
    </section>
  );
}
