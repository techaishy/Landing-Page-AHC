"use client";

import { motion } from "framer-motion";

interface Props {
  icon: any;
  title: string;
  desc: string;
}

export default function TargetCard({ icon: Icon, title, desc }: Props) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 60 },
        show: { opacity: 1, y: 0 },
      }}
      whileHover={{ y: -8 }}
      className="relative group"
    >
      {/* gradient border */}
      <div className="absolute -inset-px rounded-3xl bg-linear-to-r from-blue-500/40 via-indigo-500/40 to-blue-500/40 opacity-0 group-hover:opacity-100 transition duration-500 blur-sm" />

      {/* card */}
      <div className="relative h-full p-8 rounded-3xl bg-linear-to-b from-white/5 to-white/2 border border-white/10 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.4)]">

        {/* icon */}
        <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-blue-500/10 border border-blue-400/20 mb-6">
          <Icon className="w-6 h-6 text-blue-400" />
        </div>

        <h3 className="text-white font-semibold text-lg">
          {title}
        </h3>

        <p className="text-gray-400 text-sm mt-3 leading-relaxed">
          {desc}
        </p>
      </div>
    </motion.div>
  );
}