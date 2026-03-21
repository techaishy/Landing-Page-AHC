"use client";

import { motion } from "framer-motion";
import { ElementType } from "react";


interface Props {
  icon: ElementType;
  title: string;
  desc: string;
}

export default function CoverageCard({ icon: Icon, title, desc }: Props) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0 },
      }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4 }}
      className="group relative flex flex-col justify-between 
                 rounded-2xl p-6 
                 bg-white/3 
                 border border-white/10 
                 backdrop-blur-xl
                 hover:border-blue-500/40
                 hover:bg-white/5
                 transition-all duration-500"
    >
      {/* Subtle Glow */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 bg-linear-to-br from-blue-500/10 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10">
        {/* Icon */}
        <div className="w-12 h-12 flex items-center justify-center 
                        rounded-xl 
                        bg-blue-500/10 
                        border border-blue-400/20 
                        mb-4
                        group-hover:scale-110
                        transition duration-500">
          <Icon className="w-5 h-5 text-blue-400" />
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-white mb-2">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-400 leading-relaxed">
          {desc}
        </p>
      </div>
    </motion.div>
  );
}