"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props {
  icon: any;
  title: string;
  description: string;
  isActive: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
}

export default function EquipmentCard({
  icon: Icon,
  title,
  description,
  isActive,
  onActivate,
  onDeactivate,
}: Props) {
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const hasHover = window.matchMedia("(hover: hover)").matches;
    setIsTouchDevice(!hasHover);
  }, []);

  const handleClick = () => {
    if (isTouchDevice) {
      isActive ? onDeactivate() : onActivate();
    }
  };

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 40 },
        show: { opacity: 1, y: 0 },
      }}
      whileHover={!isTouchDevice ? { y: -6 } : {}}
      onHoverStart={!isTouchDevice ? onActivate : undefined}
      onHoverEnd={!isTouchDevice ? onDeactivate : undefined}
      onClick={handleClick}
      className="relative cursor-pointer"
    >
      {/* Glow */}
      <div
        className={`absolute -inset-px rounded-2xl bg-linear-to-r 
        from-blue-500/40 via-indigo-500/40 to-blue-500/40 
        transition duration-500 blur-sm
        ${isActive ? "opacity-100" : "opacity-0"}`}
      />

      <div className="relative p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl text-center transition-all duration-300">

        {/* Icon */}
        <div className="mx-auto w-12 h-12 flex items-center justify-center rounded-xl bg-blue-500/10 border border-blue-400/20 mb-4">
          <Icon className="w-5 h-5 text-blue-400" />
        </div>

        {/* Title */}
        <h3 className="text-white text-sm font-medium">
          {title}
        </h3>

        {/* Description Expand */}
        <AnimatePresence>
          {isActive && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <p className="text-xs text-left text-gray-300 leading-relaxed mt-3">
                {description}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.div>
  );
}